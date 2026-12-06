import type { Question } from '../types';

/** Deterministic PRNG so a saved session re-renders the same order. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Display order of choice ids. Scoring always compares choice ids, never positions. */
export const choiceOrder = (q: Question, seed: number) => shuffle(q.choices.map((c) => c.id), rng(seed ^ hash(q.id)));

export const isCorrect = (q: Question, choiceId: string | undefined) => choiceId !== undefined && choiceId === q.answer;

export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export interface Session {
  id: string;
  mode: 'practice' | 'exam';
  filter: { chapters: string[] | 'all'; missedOnly: boolean };
  seed: number;
  qids: string[]; // unique
  answers: Record<string, string>; // qid -> choice id
  submitted: Record<string, true>; // practice: revealed after submit
  index: number;
  finished: boolean;
  startedAt: number;
}

/** Pick up to n unique questions from the pool. Returns fewer if the pool is smaller. */
export function pickQuestions(pool: Question[], n: number, seed: number): string[] {
  const unique = Array.from(new Map(pool.map((q) => [q.id, q])).keys());
  return shuffle(unique, rng(seed)).slice(0, Math.max(0, n));
}

export interface ScoreResult {
  total: number;
  correct: number;
  byChapter: Record<string, { total: number; correct: number }>;
  missed: string[];
}

export function score(session: Session, byId: (id: string) => Question | undefined): ScoreResult {
  const r: ScoreResult = { total: 0, correct: 0, byChapter: {}, missed: [] };
  for (const qid of session.qids) {
    const q = byId(qid);
    if (!q) continue;
    const ok = isCorrect(q, session.answers[qid]);
    r.total++;
    const c = (r.byChapter[q.chapter] ??= { total: 0, correct: 0 });
    c.total++;
    if (ok) { r.correct++; c.correct++; } else r.missed.push(qid);
  }
  return r;
}
