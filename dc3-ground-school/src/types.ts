// Content model for the ground school. All course content lives in src/data and
// follows these types; UI code never hard-codes aircraft facts.

/** A source document from the DC-3 Training Materials folder. */
export interface SourceDoc {
  id: string; // e.g. "GTM-05"
  title: string;
  file: string; // file name in Google Drive and in public/sources/
  driveId?: string; // Google Drive file id (filled in from data/driveIds.ts)
  revision: string; // date printed on the pages
  /** How printed page numbers map to PDF page indexes (1-based). */
  pageMap: { kind: 'chapter'; chapter: number } | { kind: 'identity' } | { kind: 'offset'; offset: number } | { kind: 'printed' }; // 'printed': page labels such as 2-12 that cannot be mapped to a PDF page
  notes?: string;
}

/** A pointer into a source: the printed page plus optional figure / heading. */
export interface SourceRef {
  doc: string; // SourceDoc.id
  page: string; // printed page number, e.g. "5.4"
  section?: string; // heading on that page
  figure?: string; // figure caption on that page
}

/** Which aircraft configuration a fact applies to. */
export type Variant = string; // id from data/variants.ts

export interface Hotspot {
  id: string;
  label: string;
  x: number; // 0..100 percent of the figure box
  y: number;
  info: string; // shown when the label is tapped
  source: SourceRef;
}

/** Static labeled schematic drawn from verified text (no photos available). */
export interface SchematicFigure {
  kind: 'schematic';
  id: string;
  title: string;
  /** Name of an SVG drawing in components/drawings. */
  drawing: string;
  hotspots: Hotspot[];
  caveat: string; // what the schematic does NOT show (physical routing, scale…)
}

/** Reference to a figure/photo that exists in a manual but is not yet extracted. */
export interface ManualFigure {
  kind: 'manual-figure';
  id: string;
  caption: string; // caption as printed
  source: SourceRef;
  /** 'extracted': the picture(s) are listed in data/figures.json and produced by `npm run figures`. */
  status: 'missing-extract' | 'extracted';
  /** Ids in data/figures.json, first one shown large. */
  images?: string[];
}

export type Figure = SchematicFigure | ManualFigure;

/** A longer explanation block shown under a page's key points. */
export interface Explain {
  title: string; // e.g. "How it works", "In the cockpit", "Why it matters", "Checkride tip"
  paras: string[];
  sources: SourceRef[];
  /** 'background': general aviation knowledge that explains a manual fact; not stated in the DC-3 sources. */
  basis?: 'background';
}

export interface FactRow {
  item: string;
  value: string;
  source: SourceRef;
  variant?: Variant;
}

export type Page =
  | {
      type: 'teach';
      id: string;
      title: string;
      body: string[]; // short paragraphs, one teaching point
      bullets?: string[];
      facts?: FactRow[];
      figure?: Figure;
      sim?: string; // id of an animated schematic (components/sims)
      caution?: string;
      sources: SourceRef[];
      narration?: string; // defaults to title + body + bullets
      variant?: Variant;
      review?: string; // open technical question for an instructor
      varies?: string; // value that differs between manuals or airplanes
    }
  | {
      type: 'check';
      id: string;
      title: string;
      questionIds: string[];
    };

export interface Lesson {
  id: string;
  title: string;
  pages: Page[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  summary: string;
  sourceDocs: string[];
  variant: Variant;
  lessons: Lesson[];
  status: 'complete' | 'partial' | 'pending';
}

export interface Choice {
  id: string; // stable, never shown; scoring uses it so shuffling is safe
  text: string;
}

export interface Question {
  id: string; // stable ID, e.g. "FUEL-001"
  chapter: string;
  objective: string;
  variant: Variant;
  type: 'mc' | 'identify' | 'flow' | 'indication' | 'scenario' | 'limit';
  stem: string;
  choices: Choice[];
  answer: string; // Choice.id
  rationale: string;
  source: SourceRef;
  figure?: Figure;
}

export interface CoverageItem {
  doc: string;
  page: string;
  topic: string;
  status: 'covered' | 'partial' | 'not-covered' | 'needs-review' | 'not-applicable';
  lessonIds?: string[];
  note?: string;
}

export interface MissingAsset {
  id: string;
  what: string;
  source?: SourceRef;
  reason: string;
  usedInstead: string;
}
