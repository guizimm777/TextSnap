// The course: chapter order and the single question bank used by both the
// chapter knowledge checks and Questions Only. Chapters are numbered in the
// order listed here.
import type { Chapter, CoverageItem, Question } from '../types';
import { addCoverage } from './coverage';
import { generalChapter, generalQuestions, generalCoverage } from './chapters/general';
import { fuelChapter, fuelQuestions, fuelCoverage } from './chapters/fuel';
import { enginesChapter, oilChapter, enginesQuestions, oilQuestions, enginesCoverage } from './chapters/engines';
import { propellerChapter, propellerQuestions, propellerCoverage } from './chapters/propeller';
import { electricalChapter, electricalQuestions, electricalCoverage } from './chapters/electrical';
import { hydraulicsChapter, hydraulicsQuestions, hydraulicsCoverage } from './chapters/hydraulics';
import { gearChapter, gearQuestions, gearCoverage } from './chapters/gear';
import { controlsChapter, controlsQuestions, controlsCoverage } from './chapters/controls';
import { warningChapter, fireChapter, warningQuestions, fireQuestions, warningCoverage, fireCoverage } from './chapters/warning';
import { iceChapter, iceQuestions, iceCoverage } from './chapters/ice';
import { environmentalChapter, environmentalQuestions, environmentalCoverage } from './chapters/environmental';
import { instrumentsChapter, instrumentsQuestions, instrumentsCoverage } from './chapters/instruments';
import { lightingChapter, lightingQuestions, lightingCoverage, miscCoverage } from './chapters/lighting';
import { weightChapter, weightQuestions, weightCoverage } from './chapters/weight';
import { performanceChapter, performanceQuestions, performanceCoverage } from './chapters/performance';
import { referencesChapter, referencesQuestions, referencesCoverage } from './chapters/references';
import { normalChapter, emergencyChapter, procedureQuestions, procedureCoverage } from './chapters/procedures';

const parts: { chapters: Chapter[]; questions: Question[]; coverage: CoverageItem[] }[] = [
  { chapters: [generalChapter], questions: generalQuestions, coverage: generalCoverage },
  { chapters: [enginesChapter, oilChapter], questions: [...enginesQuestions, ...oilQuestions], coverage: enginesCoverage },
  { chapters: [propellerChapter], questions: propellerQuestions, coverage: propellerCoverage },
  { chapters: [fuelChapter], questions: fuelQuestions, coverage: fuelCoverage },
  { chapters: [electricalChapter], questions: electricalQuestions, coverage: electricalCoverage },
  { chapters: [lightingChapter], questions: lightingQuestions, coverage: [...lightingCoverage, ...miscCoverage] },
  { chapters: [hydraulicsChapter], questions: hydraulicsQuestions, coverage: hydraulicsCoverage },
  { chapters: [gearChapter], questions: gearQuestions, coverage: gearCoverage },
  { chapters: [controlsChapter], questions: controlsQuestions, coverage: controlsCoverage },
  { chapters: [instrumentsChapter], questions: instrumentsQuestions, coverage: instrumentsCoverage },
  { chapters: [warningChapter], questions: warningQuestions, coverage: warningCoverage },
  { chapters: [fireChapter], questions: fireQuestions, coverage: fireCoverage },
  { chapters: [iceChapter], questions: iceQuestions, coverage: iceCoverage },
  { chapters: [environmentalChapter], questions: environmentalQuestions, coverage: environmentalCoverage },
  { chapters: [weightChapter], questions: weightQuestions, coverage: weightCoverage },
  { chapters: [performanceChapter], questions: performanceQuestions, coverage: performanceCoverage },
  { chapters: [normalChapter, emergencyChapter], questions: procedureQuestions, coverage: procedureCoverage },
  { chapters: [referencesChapter], questions: referencesQuestions, coverage: referencesCoverage },
];

export const CHAPTERS: Chapter[] = parts.flatMap((p) => p.chapters);
CHAPTERS.forEach((c, i) => (c.number = i + 1));

export const QUESTIONS: Question[] = parts.flatMap((p) => p.questions);

addCoverage(parts.flatMap((p) => p.coverage));

const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
export const questionById = (id: string) => byId.get(id);
