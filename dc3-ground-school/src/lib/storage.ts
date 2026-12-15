// Local persistence (localStorage). Everything the learner does stays on the device.
const PREFIX = 'dc3gs.';

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the course still works, it just won't remember */
  }
}

export function remove(key: string) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

export interface Place {
  chapterId: string;
  pageIndex: number; // index into the chapter's flattened page list
}

export interface Progress {
  last?: Place;
  seen: Record<string, true>; // page ids
}

export const getProgress = () => load<Progress>('progress', { seen: {} });
export const setProgress = (p: Progress) => save('progress', p);

export interface Attempt {
  qid: string;
  correct: boolean;
  at: number;
  where: 'chapter' | 'practice' | 'exam';
}

export const getAttempts = () => load<Attempt[]>('attempts', []);
export function recordAttempt(a: Attempt) {
  const all = getAttempts();
  all.push(a);
  save('attempts', all.slice(-2000));
  const missed = getMissed();
  if (a.correct) delete missed[a.qid];
  else missed[a.qid] = a.at;
  save('missed', missed);
}
/** Questions whose most recent attempt was wrong. */
export const getMissed = () => load<Record<string, number>>('missed', {});
