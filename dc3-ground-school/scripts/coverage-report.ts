// Writes COVERAGE.md from the course data: what each source topic maps to,
// what is missing, and what an instructor must review. Run: npm run coverage-report
import { writeFileSync } from 'node:fs';
import { CHAPTERS, QUESTIONS } from '../src/data/course';
import { COVERAGE } from '../src/data/coverage';
import { FIGURES, imageRef } from '../src/data/figures';
import { PAGE_PHOTOS } from '../src/data/pagePhotos';
import { MISSING_ASSETS } from '../src/data/media';
import { INVENTORY } from '../src/data/inventory';
import { SOURCES, pdfIndex } from '../src/data/sources';
import { flatPages } from '../src/lib/course';
import type { Page } from '../src/types';

const out: string[] = [];
const w = (s = '') => out.push(s);
const esc = (s = '') => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');

const teach = CHAPTERS.flatMap((c) => c.lessons.flatMap((l) => l.pages.filter((p): p is Extract<Page, { type: 'teach' }> => p.type === 'teach').map((p) => ({ c, l, p }))));
const stats: Record<string, number> = {};
COVERAGE.forEach((c) => (stats[c.status] = (stats[c.status] ?? 0) + 1));

w('# DC-3 Ground School: source coverage report');
w();
w('Generated from the course data by `npm run coverage-report`. Do not edit by hand.');
w();
w(`- **${CHAPTERS.length} chapters**, ${CHAPTERS.reduce((n, c) => n + c.lessons.length, 0)} lessons, ${teach.length} teaching pages, ${CHAPTERS.reduce((n, c) => n + flatPages(c).length, 0)} screens in all`);
w(`- **${QUESTIONS.length} questions** in one bank, each tied to a stated learning objective, a chapter, an aircraft variant and an exact source page`);
w(`- **${COVERAGE.length} source topics** tracked: ` + Object.entries(stats).map(([k, v]) => `${v} ${k}`).join(', '));
w();
w('> **Instructor review required.** This course was built from the text of the Aviator Network DC-3 Ground Training Manual (2005) as read through the Google Drive connector. Figures, photos and diagram callouts in the PDFs could not be extracted or visually checked. Every value must be confirmed against the current AFM and the equipment of the airplane being flown, and the items under “Open technical questions” must be resolved by a qualified DC-3 instructor, before this material is used in formal training.');
w();

w('## Chapters');
w();
w('| # | Chapter | Sources | Lessons | Teaching pages | Questions | Pages flagged for review |');
w('|---|---|---|---|---|---|---|');
for (const c of CHAPTERS) {
  const t = teach.filter((x) => x.c === c);
  w(`| ${c.number} | ${c.title} | ${c.sourceDocs.join(', ')} | ${c.lessons.length} | ${t.length} | ${QUESTIONS.filter((q) => q.chapter === c.id).length} | ${t.filter((x) => x.p.review).length} |`);
}
w();

w('## Coverage by source page');
w();
w('Printed page → PDF page. Status: covered, partial (taught in part, or figure missing), needs-review (taught, but the sources disagree or are unclear), not-covered, not-applicable.');
for (const d of SOURCES) {
  const rows = COVERAGE.filter((c) => c.doc === d.id);
  if (!rows.length) continue;
  w();
  w(`### ${d.id} · ${d.title} (rev. ${d.revision}) · \`${d.file}\``);
  w();
  w('| Printed p. | PDF p. | Topic | Status | Lessons | Note |');
  w('|---|---|---|---|---|---|');
  for (const r of rows) w(`| ${r.page} | ${pdfIndex(d, r.page) ?? '?'} | ${esc(r.topic)} | ${r.status} | ${r.lessonIds.join(', ')} | ${esc(r.note)} |`);
}
w();

w('## Open technical questions (instructor review)');
w();
w('Each item is also shown on its lesson page as a review note.');
w();
for (const { c, p } of teach.filter((x) => x.p.review)) w(`- **${c.title} → ${p.title}** (\`${p.id}\`; ${p.sources.map((s) => `${s.doc} ${s.page}`).join(', ')}): ${p.review}`);
w();
w('Further source-level notes:');
w();
for (const r of COVERAGE.filter((c) => c.status === 'needs-review' && c.note)) w(`- ${r.doc} ${r.page} · ${r.topic}: ${r.note}`);
w();

w('## Missing assets');
w();
for (const a of MISSING_ASSETS) w(`- **${a.what}** ${a.reason} *Used instead:* ${a.usedInstead}`);
w();
w('Real photos and diagrams from the GTM (listed in `src/data/figures.json`, extracted locally with `npm run figures`, never committed because the manuals are private):');
w();
w('| Picture | Kind | Source | Shown on |');
w('|---|---|---|---|');
for (const f of Object.values(FIGURES)) {
  const on = teach.filter((x) => PAGE_PHOTOS[x.p.id]?.includes(f.id)).map((x) => x.p.id);
  const r = imageRef(f);
  w(`| ${esc(f.caption)} | ${f.kind} | ${r.doc} ${r.page} | ${on.join(', ') || '—'} |`);
}
w();
const stillMissing = teach.filter((x) => x.p.figure?.kind === 'manual-figure' && !PAGE_PHOTOS[x.p.id]);
w(stillMissing.length ? 'Manual figures referenced by lessons but not extracted (each page links to the source page instead):' : 'Every manual figure referenced by a lesson has been extracted.');
w();
for (const { c, p } of stillMissing) {
  const f = p.figure as Extract<NonNullable<typeof p.figure>, { kind: 'manual-figure' }>;
  w(`- ${f.source.doc} ${f.source.page}: “${f.caption}” (${c.title} → ${p.title})`);
}
w();

w('## Source files not used yet');
w();
w('| File | Kind | Scope | Status | Note |');
w('|---|---|---|---|---|');
for (const i of INVENTORY.filter((i) => i.use !== 'source')) w(`| ${esc(i.file)} | ${i.kind} | ${i.scope} | ${i.use} | ${esc(i.note)} |`);
w();

writeFileSync(new URL('../COVERAGE.md', import.meta.url), out.join('\n'));
console.log(`COVERAGE.md written: ${COVERAGE.length} topics, ${QUESTIONS.length} questions.`);
