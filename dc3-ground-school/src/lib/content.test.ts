import { describe, expect, it } from 'vitest';
import { validateContent } from './validate';
import { CHAPTERS, QUESTIONS } from '../data/course';
import { choiceOrder, isCorrect, pickQuestions, score, type Session } from './quiz';
import { questionById } from '../data/course';
import { pdfIndex, sourceById } from '../data/sources';

describe('content', () => {
  it('passes integrity checks', () => {
    expect(validateContent()).toEqual([]);
  });
  it('every question appears in a chapter check', () => {
    const used = new Set(CHAPTERS.flatMap((c) => c.lessons.flatMap((l) => l.pages.flatMap((p) => (p.type === 'check' ? p.questionIds : [])))));
    expect(QUESTIONS.filter((q) => !used.has(q.id)).map((q) => q.id)).toEqual([]);
  });
  it('maps GTM printed pages to PDF pages', () => {
    expect(pdfIndex(sourceById('GTM-05')!, '5.4')).toBe(4);
    expect(pdfIndex(sourceById('GTM-05')!, '6.4')).toBeNull();
  });
});

describe('scoring with shuffled choices', () => {
  it('is correct for any display order', () => {
    for (const q of QUESTIONS) {
      for (let seed = 1; seed < 40; seed++) {
        const order = choiceOrder(q, seed);
        expect(new Set(order)).toEqual(new Set(q.choices.map((c) => c.id)));
        const pos = order.indexOf(q.answer);
        expect(isCorrect(q, order[pos])).toBe(true);
        expect(order.filter((c) => isCorrect(q, c)).length).toBe(1);
      }
    }
  });
  it('scores a session and groups by chapter', () => {
    const qids = pickQuestions(QUESTIONS, 6, 99);
    expect(new Set(qids).size).toBe(qids.length);
    const answers: Record<string, string> = {};
    qids.forEach((id, i) => { const q = questionById(id)!; answers[id] = i % 2 ? q.answer : q.choices.find((c) => c.id !== q.answer)!.id; });
    const s: Session = { id: 'x', mode: 'exam', filter: { chapters: 'all', missedOnly: false }, seed: 99, qids, answers, submitted: {}, index: 0, finished: true, startedAt: 0 };
    const r = score(s, questionById);
    expect(r.total).toBe(qids.length);
    expect(r.correct).toBe(Math.floor(qids.length / 2));
    expect(r.missed.length).toBe(qids.length - r.correct);
  });
  it('never returns duplicates and caps at pool size', () => {
    const pool = QUESTIONS.slice(0, 3);
    expect(pickQuestions([...pool, ...pool], 10, 5).length).toBe(3);
  });
});
