import { useEffect, useMemo, useState } from 'react';
import { CHAPTERS, QUESTIONS, questionById } from '../data/course';
import { choiceOrder, pickQuestions, score, type Session } from '../lib/quiz';
import { getMissed, load, recordAttempt, remove, save } from '../lib/storage';
import { narrator, questionClips } from '../lib/narration';
import TopBar from './TopBar';
import QuestionCard from './QuestionCard';
import NarrationBar from './NarrationBar';
import { SourceList } from './SourceLink';

const KEY = 'qsession';
const LENGTHS = [5, 10, 20, 40];

export function poolFor(chapters: string[] | 'all', missedOnly: boolean) {
  const missed = getMissed();
  return QUESTIONS.filter((q) => (chapters === 'all' || chapters.includes(q.chapter)) && (!missedOnly || missed[q.id]));
}

export default function QuestionsOnly() {
  const [session, setSession] = useState<Session | null>(() => load<Session | null>(KEY, null));
  const [view, setView] = useState<'setup' | 'run'>(() => (session && !session.finished ? 'run' : 'setup'));
  useEffect(() => { if (session) save(KEY, session); }, [session]);

  if (view === 'run' && session && !session.finished) return <Runner session={session} setSession={setSession} onExit={() => setView('setup')} />;
  if (view === 'run' && session?.finished) return <Results session={session} onDone={() => { remove(KEY); setSession(null); setView('setup'); }} />;
  return (
    <Setup
      unfinished={session && !session.finished ? session : null}
      onResume={() => setView('run')}
      onStart={(s) => { setSession(s); setView('run'); }}
    />
  );
}

function Setup({ unfinished, onResume, onStart }: { unfinished: Session | null; onResume: () => void; onStart: (s: Session) => void }) {
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [all, setAll] = useState(true);
  const [chs, setChs] = useState<string[]>([]);
  const [missedOnly, setMissedOnly] = useState(false);
  const [len, setLen] = useState(10);
  const pool = poolFor(all ? 'all' : chs, missedOnly);
  const n = Math.min(len, pool.length);
  const missedCount = Object.keys(getMissed()).length;

  const start = () => {
    const seed = (Math.random() * 2 ** 31) | 0 || 3;
    onStart({
      id: String(Date.now()), mode, filter: { chapters: all ? 'all' : chs, missedOnly }, seed,
      qids: pickQuestions(pool, len, seed), answers: {}, submitted: {}, index: 0, finished: false, startedAt: Date.now(),
    });
  };

  return (
    <div className="screen">
      <TopBar title="Questions Only" sub="One question per page. Lessons and hints stay hidden." />
      <main className="qsetup">
        {unfinished && (
          <div className="resume-card">
            <div>
              <strong>Unfinished {unfinished.mode} session</strong>
              <div className="muted">{Object.keys(unfinished.answers).length} of {unfinished.qids.length} answered</div>
            </div>
            <button className="primary" onClick={onResume} data-testid="q-resume">Resume session</button>
          </div>
        )}
        <section>
          <h2>Mode</h2>
          <div className="seg big-seg" role="radiogroup">
            <button role="radio" aria-checked={mode === 'practice'} className={mode === 'practice' ? 'on' : ''} onClick={() => setMode('practice')} data-testid="mode-practice">
              Practice<small>Answer, explanation and source after each question</small>
            </button>
            <button role="radio" aria-checked={mode === 'exam'} className={mode === 'exam' ? 'on' : ''} onClick={() => setMode('exam')} data-testid="mode-exam">
              Exam<small>Results only when the session ends</small>
            </button>
          </div>
        </section>
        <section>
          <h2>Questions from</h2>
          <label className="chk"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} data-testid="all-chapters" /> All chapters</label>
          {!all && (
            <div className="chips">
              {CHAPTERS.map((c) => {
                const count = QUESTIONS.filter((q) => q.chapter === c.id).length;
                return (
                  <label key={c.id} className={`chip ${chs.includes(c.id) ? 'on' : ''}`}>
                    <input type="checkbox" checked={chs.includes(c.id)} onChange={(e) => setChs(e.target.checked ? [...chs, c.id] : chs.filter((x) => x !== c.id))} data-chapter={c.id} />
                    {c.title} <span className="muted">({count})</span>
                  </label>
                );
              })}
            </div>
          )}
          <label className="chk"><input type="checkbox" checked={missedOnly} onChange={(e) => setMissedOnly(e.target.checked)} data-testid="missed-only" /> Previously missed only <span className="muted">({missedCount})</span></label>
        </section>
        <section>
          <h2>Session length</h2>
          <div className="seg">
            {LENGTHS.map((l) => <button key={l} className={len === l ? 'on' : ''} onClick={() => setLen(l)} data-len={l}>{l}</button>)}
          </div>
          <p className="muted" data-testid="available">
            {pool.length} verified question{pool.length === 1 ? '' : 's'} match this filter.
            {pool.length < len && pool.length > 0 && ` The session will have ${pool.length}.`}
          </p>
        </section>
        <button className="big primary" disabled={n === 0} onClick={start} data-testid="start">
          <span className="big-t">Start {mode === 'exam' ? 'exam' : 'practice'}</span>
          <span className="big-s">{n} question{n === 1 ? '' : 's'}</span>
        </button>
      </main>
    </div>
  );
}

function Runner({ session, setSession, onExit }: { session: Session; setSession: (s: Session) => void; onExit: () => void }) {
  const qid = session.qids[session.index];
  const q = questionById(qid)!;
  const order = useMemo(() => choiceOrder(q, session.seed), [qid, session.seed]);
  const revealed = session.mode === 'practice' && !!session.submitted[qid];
  const sel = session.answers[qid];
  const [transcript, setTranscript] = useState(false);
  const text = `${q.stem} ${order.map((id, i) => `${String.fromCharCode(65 + i)}: ${q.choices.find((c) => c.id === id)!.text}.`).join(' ')}` + (revealed ? ` ${q.rationale}` : '');

  useEffect(() => {
    if (narrator.enabled) narrator.play('q:' + qid, questionClips(qid, order, false));
    return () => narrator.stop();
  }, [qid]);

  const goto = (i: number) => setSession({ ...session, index: Math.max(0, Math.min(session.qids.length - 1, i)) });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goto(session.index + 1);
      if (e.key === 'ArrowLeft') goto(session.index - 1);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const select = (c: string) => {
    if (revealed) return;
    setSession({ ...session, answers: { ...session.answers, [qid]: c } });
  };
  const submitPractice = () => {
    if (!sel) return;
    recordAttempt({ qid, correct: sel === q.answer, at: Date.now(), where: 'practice' });
    setSession({ ...session, submitted: { ...session.submitted, [qid]: true } });
  };
  const finish = () => {
    const unanswered = session.qids.filter((id) => !session.answers[id]).length;
    if (session.mode === 'exam' && unanswered && !confirm(`${unanswered} question(s) unanswered. Finish the exam anyway?`)) return;
    if (session.mode === 'exam') {
      for (const id of session.qids) {
        const qq = questionById(id)!;
        recordAttempt({ qid: id, correct: session.answers[id] === qq.answer, at: Date.now(), where: 'exam' });
      }
    }
    setSession({ ...session, finished: true });
  };

  const last = session.index === session.qids.length - 1;
  return (
    <div className="screen">
      <TopBar
        title={<span data-testid="q-position">{session.mode === 'exam' ? 'Exam' : 'Practice'} · {session.index + 1} of {session.qids.length}</span>}
        sub={<span>{CHAPTERS.find((c) => c.id === q.chapter)?.title}</span>}
      >
        <button className="tb-btn" onClick={onExit}>Pause &amp; exit</button>
      </TopBar>
      <NarrationBar pageKey={'q:' + qid} text={text} clips={questionClips(qid, order, revealed)} transcriptOpen={transcript} onTranscript={() => setTranscript(!transcript)} />
      {transcript && <aside className="transcript"><strong>Transcript</strong><p>{text}</p></aside>}
      <main className="page" data-mode={session.mode}>
        <QuestionCard
          q={q}
          order={order}
          selected={sel}
          revealed={revealed}
          onSelect={select}
          onSubmit={session.mode === 'practice' ? submitPractice : undefined}
          hideSubmit={session.mode === 'exam'}
        />
        {session.mode === 'exam' && sel && <p className="muted small" data-testid="exam-saved">Answer saved. You can change it until you finish.</p>}
        <div className="qgrid" aria-label="Jump to question">
          {session.qids.map((id, i) => (
            <button
              key={id}
              className={`qdot ${i === session.index ? 'cur' : ''} ${session.answers[id] ? 'ans' : ''}`}
              onClick={() => goto(i)}
              aria-label={`Question ${i + 1}${session.answers[id] ? ', answered' : ''}`}
            >{i + 1}</button>
          ))}
        </div>
      </main>
      <nav className="pager">
        <button className="pager-btn" onClick={() => goto(session.index - 1)} disabled={session.index === 0} data-testid="prev">‹ Previous</button>
        <button className="pager-btn" onClick={finish} data-testid="finish">{session.mode === 'exam' ? 'Finish exam' : 'End session'}</button>
        <button className="pager-btn primary" onClick={() => (last ? finish() : goto(session.index + 1))} data-testid="next">{last ? 'Finish ›' : 'Next ›'}</button>
      </nav>
    </div>
  );
}

function Results({ session, onDone }: { session: Session; onDone: () => void }) {
  const r = score(session, questionById);
  const pct = r.total ? Math.round((r.correct / r.total) * 100) : 0;
  return (
    <div className="screen">
      <TopBar title={`${session.mode === 'exam' ? 'Exam' : 'Practice'} results`} />
      <main className="results">
        <div className="score" data-testid="score">{r.correct} / {r.total} <span>({pct}%)</span></div>
        <table className="facts">
          <thead><tr><th>Chapter</th><th>Correct</th></tr></thead>
          <tbody>
            {Object.entries(r.byChapter).map(([c, v]) => (
              <tr key={c}><td>{CHAPTERS.find((x) => x.id === c)?.title ?? c}</td><td data-chapter-score={c}>{v.correct} / {v.total}</td></tr>
            ))}
          </tbody>
        </table>
        <h2>Review of missed questions ({r.missed.length})</h2>
        {r.missed.map((id) => {
          const q = questionById(id)!;
          return (
            <div key={id} className="review-q" data-review-qid={id}>
              <QuestionCard q={q} order={choiceOrder(q, session.seed)} selected={session.answers[id]} revealed onSelect={() => {}} />
            </div>
          );
        })}
        {r.missed.length === 0 && <p>No missed questions.</p>}
        <button className="big primary" onClick={onDone} data-testid="new-session"><span className="big-t">New session</span></button>
      </main>
    </div>
  );
}
