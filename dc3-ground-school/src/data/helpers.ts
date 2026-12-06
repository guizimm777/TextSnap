import type { CoverageItem, Question, SourceRef } from '../types';

/** Source reference factory for one document. */
export const ref = (doc: string) => (page: string, section?: string, figure?: string): SourceRef => ({ doc, page, section, figure });

/** Question factory: choices are given in authoring order; ids a, b, c… are stable. */
export const makeQ = (chapter: string, variant: string) => (
  id: string,
  objective: string,
  type: Question['type'],
  stem: string,
  choices: string[],
  correctIndex: number,
  rationale: string,
  source: SourceRef,
): Question => ({
  id,
  chapter,
  objective,
  variant,
  type,
  stem,
  choices: choices.map((text, i) => ({ id: String.fromCharCode(97 + i), text })),
  answer: String.fromCharCode(97 + correctIndex),
  rationale,
  source,
});

export const cov = (doc: string) => (page: string, topic: string, status: CoverageItem['status'], lessonIds: string[] = [], note?: string): CoverageItem => ({
  doc, page, topic, status, lessonIds, note,
});
