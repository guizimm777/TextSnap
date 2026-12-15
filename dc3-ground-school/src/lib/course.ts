import { CHAPTERS } from '../data/course';
import { EXPLAIN } from '../data/explain/all';
import type { Chapter, Lesson, Page } from '../types';

/** One screen of the course. A knowledge-check page becomes one screen per question. */
export interface FlatPage {
  key: string; // stable: page id, or page id + question id
  page: Page;
  qid?: string; // for check screens
  qPos?: [number, number]; // question n of m within the check
  lesson: Lesson;
  lessonIndex: number;
  index: number; // within chapter
}

const cache = new Map<string, FlatPage[]>();

export function flatPages(ch: Chapter): FlatPage[] {
  let f = cache.get(ch.id);
  if (!f) {
    const out: FlatPage[] = [];
    ch.lessons.forEach((lesson, lessonIndex) =>
      lesson.pages.forEach((page) => {
        if (page.type === 'check')
          page.questionIds.forEach((qid, i) =>
            out.push({ key: `${page.id}:${qid}`, page, qid, qPos: [i + 1, page.questionIds.length], lesson, lessonIndex, index: out.length }),
          );
        else out.push({ key: page.id, page, lesson, lessonIndex, index: out.length });
      }),
    );
    f = out;
    cache.set(ch.id, f);
  }
  return f;
}

export const chapterById = (id: string) => CHAPTERS.find((c) => c.id === id);

export function narrationText(p: Page): string {
  if (p.type !== 'teach') return '';
  if (p.narration) return p.narration;
  const parts = [p.title + '.', ...p.body];
  if (p.bullets) parts.push(...p.bullets.map((b) => (/[.!?:]$/.test(b) ? b : b + '.')));
  if (p.facts) parts.push(...p.facts.map((f) => `${f.item}: ${f.value}.`));
  for (const e of EXPLAIN[p.id] ?? []) parts.push(e.title + '.', ...e.paras);
  if (p.caution) parts.push('Caution. ' + p.caution);
  return parts.join(' ');
}
