// The course: chapter order and the single question bank used by both the
// chapter knowledge checks and Questions Only.
import type { Chapter, Question } from '../types';
import { addCoverage } from './coverage';
import { fuelChapter, fuelQuestions, fuelCoverage } from './chapters/fuel';

export const CHAPTERS: Chapter[] = [fuelChapter].sort((a, b) => a.number - b.number);

export const QUESTIONS: Question[] = [...fuelQuestions];

addCoverage([...fuelCoverage]);

const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
export const questionById = (id: string) => byId.get(id);
