import type { SourceDoc } from '../types';
import { DRIVE_IDS } from './driveIds';

// GTM chapters print page numbers as "<chapter>.<n>"; page <chapter>.1 is PDF page 1,
// so the PDF index is n. Verified from the extracted text of each chapter.
const gtm = (id: string, n: number, file: string, title: string, rev: string): SourceDoc => ({
  id,
  title: `DC-3 Ground Training Manual — ${title}`,
  file,
  driveId: DRIVE_IDS[file],
  revision: rev,
  pageMap: { kind: 'chapter', chapter: n },
});

export const SOURCES: SourceDoc[] = [
  gtm('GTM-00', 0, 'GTM-00-050130-Preface.pdf', 'Preface', '1-30-05'),
  gtm('GTM-01', 1, 'GTM-01-050130-Aircraft-Gen.pdf', 'Aircraft General', '1-30-05'),
  gtm('GTM-02', 2, 'GTM-02-050130-Electrical.pdf', 'Electrical', '1-30-05'),
  gtm('GTM-03', 3, 'GTM-03-050130-Lighting.pdf', 'Lighting', '1-30-05'),
  gtm('GTM-04', 4, 'GTM-04-050130-Warning-Sys.pdf', 'Warning Systems', '1-30-05'),
  gtm('GTM-05', 5, 'GTM-05-050130-Fuel-System.pdf', 'Fuel System', '1-30-05'),
  gtm('GTM-06', 6, 'GTM-06-050221-Powerplant.pdf', 'Powerplant', '2-21-05'),
  gtm('GTM-07', 7, 'GTM-07-050130-Propeller.pdf', 'Propeller', '1-30-05'),
  gtm('GTM-08', 8, 'GTM-08-050130-Fire-Prot.pdf', 'Fire Protection', '1-30-05'),
  gtm('GTM-09', 9, 'GTM-09-050130-Pneumatics.pdf', 'Pneumatics', '1-30-05'),
  gtm('GTM-10', 10, 'GTM-10-050130_IceRain.pdf', 'Ice and Rain Protection', '1-30-05'),
  gtm('GTM-11', 11, 'GTM-11-050130-environmental.pdf', 'Environmental', '1-30-05'),
  gtm('GTM-12', 12, 'GTM-12-050130-Press.pdf', 'Pressurization', '1-30-05'),
  gtm('GTM-13', 13, 'GTM-13-050130-Hydraulics.pdf', 'Hydraulics', '1-30-05'),
  gtm('GTM-14', 14, 'GTM-14-050130-LGearBrakes.pdf', 'Landing Gear and Brakes', '1-30-05'),
  gtm('GTM-15', 15, 'GTM-15-050130-Flt-Controls.pdf', 'Flight Controls', '1-30-05'),
  gtm('GTM-16', 16, 'GTM-16-050130-Avionics.pdf', 'Avionics', '1-30-05'),
  gtm('GTM-17', 17, 'GTM-17-050130-MiscSystems.pdf', 'Miscellaneous Systems', '1-30-05'),
  gtm('GTM-18', 18, 'GTM-18-050301-WtBal.pdf', 'Weight and Balance', '3-1-05'),
  gtm('GTM-19', 19, 'GTM-19-050221-Performance.pdf', 'Performance', '2-21-05'),
];

export const sourceById = (id: string) => SOURCES.find((s) => s.id === id);

/** Register an additional source (used by data files for FTM/checklists). */
export function addSource(doc: SourceDoc) {
  if (!doc.driveId) doc = { ...doc, driveId: DRIVE_IDS[doc.file] };
  if (!sourceById(doc.id)) SOURCES.push(doc);
  return doc;
}

/** Convert a printed page ("5.4", "12") to the 1-based PDF page index. */
export function pdfIndex(doc: SourceDoc, printed: string): number | null {
  const m = doc.pageMap;
  if (m.kind === 'chapter') {
    const [c, n] = printed.split('.').map(Number);
    if (c !== m.chapter || !Number.isFinite(n)) return null;
    return n;
  }
  if (m.kind === 'printed') return null;
  const n = Number(printed);
  if (!Number.isFinite(n)) return null;
  return m.kind === 'identity' ? n : n + m.offset;
}

export const driveUrl = (doc: SourceDoc) => (doc.driveId ? `https://drive.google.com/file/d/${doc.driveId}/view` : null);

export const localUrl = (doc: SourceDoc, pdfPage: number | null) =>
  `${import.meta.env?.BASE_URL ?? './'}sources/${encodeURIComponent(doc.file)}${pdfPage ? `#page=${pdfPage}` : ''}`;
