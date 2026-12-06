// Longer explanations, keyed by teaching-page id. Kept apart from the chapter files so the
// short key points stay readable; each block cites its own sources.
import './sources';
import type { Explain } from '../../types';

export const EXPLAIN: Record<string, Explain[]> = {};

/** Chapter files call this to add their explanations. */
export function explain(entries: Record<string, Explain[]>) {
  for (const [id, e] of Object.entries(entries)) EXPLAIN[id] = [...(EXPLAIN[id] ?? []), ...e];
}
