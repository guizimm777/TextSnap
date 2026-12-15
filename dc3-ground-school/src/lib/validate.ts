// Integrity checks on the content, run by unit tests (and usable from a script).
import { CHAPTERS, QUESTIONS, questionById } from '../data/course';
import { sourceById, pdfIndex } from '../data/sources';
import { VARIANTS } from '../data/variants';
import type { SourceRef } from '../types';
import { STEP_SCHEMATICS } from '../data/sims/stepSchematic';
import { FIGURES, imageRef } from '../data/figures';
import { PAGE_PHOTOS } from '../data/pagePhotos';
import { EXPLAIN } from '../data/explain/all';
const CUSTOM_SIMS = ['fuelFlow', 'fuelRunDry', 'electricalBus', 'gearWarning', 'powerChart'];

export function validateContent(): string[] {
  const errors: string[] = [];
  const refOk = (r: SourceRef, where: string) => {
    const d = sourceById(r.doc);
    if (!d) return errors.push(`${where}: unknown source ${r.doc}`);
    if (d.pageMap.kind !== 'printed' && pdfIndex(d, r.page) == null) errors.push(`${where}: page ${r.page} does not map into ${r.doc}`);
  };
  const ids = new Set<string>();
  for (const q of QUESTIONS) {
    if (ids.has(q.id)) errors.push(`duplicate question id ${q.id}`);
    ids.add(q.id);
    if (!q.choices.some((c) => c.id === q.answer)) errors.push(`${q.id}: answer not among choices`);
    if (new Set(q.choices.map((c) => c.id)).size !== q.choices.length) errors.push(`${q.id}: duplicate choice ids`);
    if (new Set(q.choices.map((c) => c.text)).size !== q.choices.length) errors.push(`${q.id}: duplicate choice text`);
    if (!VARIANTS[q.variant]) errors.push(`${q.id}: unknown variant`);
    if (!CHAPTERS.some((c) => c.id === q.chapter)) errors.push(`${q.id}: unknown chapter ${q.chapter}`);
    if (!q.objective || !q.rationale) errors.push(`${q.id}: missing objective/rationale`);
    refOk(q.source, q.id);
  }
  const pageIds = new Set<string>();
  for (const ch of CHAPTERS) {
    if (!VARIANTS[ch.variant]) errors.push(`${ch.id}: unknown variant`);
    for (const l of ch.lessons)
      for (const p of l.pages) {
        if (pageIds.has(p.id)) errors.push(`duplicate page id ${p.id}`);
        pageIds.add(p.id);
        if (p.type === 'check') {
          for (const id of p.questionIds) {
            const q = questionById(id);
            if (!q) errors.push(`${p.id}: unknown question ${id}`);
            else if (q.chapter !== ch.id) errors.push(`${p.id}: question ${id} belongs to ${q.chapter}`);
          }
        } else {
          if (!p.sources.length) errors.push(`${p.id}: teaching page without a source`);
          p.sources.forEach((s) => refOk(s, p.id));
          p.facts?.forEach((f) => refOk(f.source, p.id));
          if (p.figure?.kind === 'schematic') p.figure.hotspots.forEach((h) => refOk(h.source, p.id));
          if (p.figure?.kind === 'manual-figure') refOk(p.figure.source, p.id);
          if (p.sim && !CUSTOM_SIMS.includes(p.sim) && !STEP_SCHEMATICS[p.sim]) errors.push(`${p.id}: unknown sim ${p.sim}`);
        }
      }
  }
  const allPageIds = new Set(CHAPTERS.flatMap((c) => c.lessons.flatMap((l) => l.pages.map((p) => p.id))));
  for (const [pid, ids] of Object.entries(PAGE_PHOTOS)) {
    if (!allPageIds.has(pid)) errors.push(`pagePhotos: unknown page ${pid}`);
    for (const id of ids) if (!FIGURES[id]) errors.push(`pagePhotos ${pid}: unknown figure ${id}`);
  }
  for (const [pid, blocks] of Object.entries(EXPLAIN)) {
    if (!allPageIds.has(pid)) errors.push(`explain: unknown page ${pid}`);
    blocks.forEach((b) => { if (!b.sources.length) errors.push(`explain ${pid}: "${b.title}" has no source`); b.sources.forEach((r) => refOk(r, `explain ${pid}`)); });
  }
  for (const f of Object.values(FIGURES)) {
    const r = imageRef(f);
    const d = sourceById(r.doc);
    if (!d) errors.push(`figures.json ${f.id}: unknown source ${f.pdf}`);
    else if (pdfIndex(d, r.page) !== f.page) errors.push(`figures.json ${f.id}: printed page ${r.page} does not map to PDF page ${f.page}`);
  }
  return errors;
}
