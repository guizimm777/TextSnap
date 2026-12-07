import { useEffect, useMemo, useState } from 'react';
import { CHAPTERS, questionById } from '../data/course';
import { chapterById, flatPages, narrationText } from '../lib/course';
import { narrator, questionClips } from '../lib/narration';
import { go, href, parse } from '../lib/route';
import { getProgress, load, save, setProgress } from '../lib/storage';
import { choiceOrder } from '../lib/quiz';
import TopBar from './TopBar';
import TeachPage from './TeachPage';
import QuestionCard from './QuestionCard';
import NarrationBar from './NarrationBar';
import { recordAttempt } from '../lib/storage';

export function courseSeed(): number {
  let s = load<number>('seed', 0);
  if (!s) {
    s = (Math.random() * 2 ** 31) | 0 || 7;
    save('seed', s);
  }
  return s;
}

export default function Course({ chapterId, pageIndex }: { chapterId: string; pageIndex: number }) {
  const ch = chapterById(chapterId) ?? CHAPTERS[0];
  const pages = flatPages(ch);
  const idx = Math.min(Math.max(0, pageIndex), pages.length - 1);
  const fp = pages[idx];
  const [menu, setMenu] = useState(false);
  const [transcript, setTranscript] = useState(false);
  const chIdx = CHAPTERS.indexOf(ch);
  const nextCh = CHAPTERS[chIdx + 1];
  const prevCh = CHAPTERS[chIdx - 1];

  // Remember the place and mark the page seen.
  useEffect(() => {
    const p = getProgress();
    p.last = { chapterId: ch.id, pageIndex: idx };
    if (fp.page.type === 'teach') p.seen[fp.key] = true;
    setProgress(p);
  }, [ch.id, idx]);

  const question = fp.qid ? questionById(fp.qid) : undefined;
  const seed = useMemo(courseSeed, []);
  const order = question ? choiceOrder(question, seed) : [];
  const [answers, setAnswers] = useState<Record<string, { choice?: string; submitted?: boolean }>>({});
  const qa = fp.qid ? answers[fp.qid] ?? {} : {};

  // Narration text for this screen: teaching script, or for a question only the
  // stem and the choices (never the answer before submission).
  const text = fp.page.type === 'teach'
    ? narrationText(fp.page)
    : question
      ? `${question.stem} ${order.map((id, i) => `${String.fromCharCode(65 + i)}: ${question.choices.find((c) => c.id === id)!.text}.`).join(' ')}`
      : '';

  const clips = fp.page.type === 'teach' ? [fp.key] : question ? questionClips(question.id, order, false) : [];
  useEffect(() => {
    if (narrator.enabled) narrator.play(fp.key, clips);
    return () => narrator.stop(); // changing pages always stops the previous audio
  }, [fp.key]);

  const goto = (i: number) => go({ name: 'learn', chapterId: ch.id, pageIndex: i });
  // Read the position from the URL, not from this render: two quick key presses
  // can arrive before React has re-rendered for the first one.
  const cur = () => {
    const r = parse(location.hash);
    return r.name === 'learn' && r.chapterId === ch.id ? Math.min(r.pageIndex, pages.length - 1) : idx;
  };
  const next = () => {
    const idx = cur();
    if (idx < pages.length - 1) goto(idx + 1);
    else if (nextCh) go({ name: 'learn', chapterId: nextCh.id, pageIndex: 0 });
    else go({ name: 'browse' });
  };
  const prev = () => {
    const idx = cur();
    if (idx > 0) goto(idx - 1);
    else if (prevCh) go({ name: 'learn', chapterId: prevCh.id, pageIndex: flatPages(prevCh).length - 1 });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && /INPUT|SELECT|TEXTAREA/.test(t.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
      else if (e.key === 'Escape') setMenu(false);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const submit = () => {
    if (!question || !qa.choice) return;
    setAnswers({ ...answers, [question.id]: { ...qa, submitted: true } });
    recordAttempt({ qid: question.id, correct: qa.choice === question.answer, at: Date.now(), where: 'chapter' });
    const p = getProgress();
    p.seen[fp.key] = true;
    setProgress(p);
  };

  const lessonPages = pages.filter((p) => p.lesson === fp.lesson);
  const title = fp.page.type === 'teach' ? fp.page.title : fp.page.title;

  return (
    <div className="screen course">
      <TopBar
        title={<span data-testid="position">{ch.title} · {idx + 1} of {pages.length}</span>}
        sub={<span>{fp.lesson.title} · page {lessonPages.indexOf(fp) + 1} of {lessonPages.length}</span>}
      >
        <button className="tb-btn" onClick={() => setMenu(true)} aria-haspopup="dialog" data-testid="menu-btn">☰ Chapter menu</button>
      </TopBar>

      <NarrationBar pageKey={fp.key} text={text} clips={clips} transcriptOpen={transcript} onTranscript={() => setTranscript(!transcript)} />
      {transcript && text && (
        <aside className="transcript" aria-label="Transcript" data-testid="transcript">
          <strong>Transcript</strong>
          <p>{text}</p>
        </aside>
      )}

      <main className="page" key={fp.key} data-page-key={fp.key}>
        {fp.page.type === 'teach' ? (
          <TeachPage page={fp.page} />
        ) : question ? (
          <>
            <div className="kicker">{title} · question {fp.qPos![0]} of {fp.qPos![1]}</div>
            <QuestionCard
              q={question}
              order={order}
              selected={qa.choice}
              revealed={!!qa.submitted}
              onSelect={(c) => !qa.submitted && setAnswers({ ...answers, [question.id]: { choice: c } })}
              onSubmit={submit}
            />
          </>
        ) : (
          <p>Missing question.</p>
        )}
      </main>

      {idx === 0 && fp.page.type === 'teach' && (
        <section className="chapter-intro" data-testid="chapter-intro" aria-label="Chapter overview">
          <strong>Chapter {ch.number} of {CHAPTERS.length}: {ch.title}</strong>
          <span>In this chapter: {ch.lessons.map((l) => l.title).join(' → ')}.</span>
          {prevCh && <span className="muted">Builds on: {prevCh.title}.</span>}
        </section>
      )}
      {idx === pages.length - 1 && (
        <section className="chapter-end" data-testid="chapter-end" aria-label="Chapter wrap-up">
          <strong>End of chapter {ch.number}: {ch.title}</strong>
          <span>You covered: {ch.lessons.map((l) => l.title).join(', ')}.</span>
          {nextCh ? (
            <button className="pager-btn primary" onClick={() => go({ name: 'learn', chapterId: nextCh.id, pageIndex: 0 })} data-testid="next-chapter-card">
              Next: chapter {nextCh.number}, {nextCh.title} ›
            </button>
          ) : (
            <span>That was the last chapter. Use Browse to review, or take a Questions Only exam.</span>
          )}
        </section>
      )}

      <nav className="pager">
        <button className="pager-btn" onClick={prev} disabled={idx === 0 && !prevCh} data-testid="prev">‹ Previous</button>
        <div className="pager-dots" aria-hidden>
          <div className="bar"><div style={{ width: `${((idx + 1) / pages.length) * 100}%` }} /></div>
        </div>
        <button className="pager-btn primary" onClick={next} data-testid="next">
          {idx < pages.length - 1 ? 'Next ›' : nextCh ? `Next chapter ›` : 'Finish ›'}
        </button>
      </nav>

      {menu && (
        <div className="drawer-bg" onClick={() => setMenu(false)}>
          <aside className="drawer" role="dialog" aria-label="Chapter menu" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <select
                value={ch.id}
                onChange={(e) => { setMenu(false); go({ name: 'learn', chapterId: e.target.value, pageIndex: 0 }); }}
                aria-label="Chapter"
              >
                {CHAPTERS.map((c) => <option key={c.id} value={c.id}>{c.number}. {c.title}</option>)}
              </select>
              <button className="tb-btn" onClick={() => setMenu(false)}>Close</button>
            </div>
            {ch.lessons.map((l) => (
              <div key={l.id} className="drawer-lesson">
                <div className="drawer-lt">{l.title}</div>
                {pages.filter((p) => p.lesson === l).map((p) => (
                  <a
                    key={p.key}
                    className={`drawer-item ${p.index === idx ? 'cur' : ''} ${getProgress().seen[p.key] ? 'seen' : ''}`}
                    href={href({ name: 'learn', chapterId: ch.id, pageIndex: p.index })}
                    onClick={() => setMenu(false)}
                  >
                    <span className="di-n">{p.index + 1}</span>
                    {p.page.type === 'teach' ? p.page.title : `${p.page.title} (${p.qPos![0]}/${p.qPos![1]})`}
                  </a>
                ))}
              </div>
            ))}
          </aside>
        </div>
      )}
    </div>
  );
}
