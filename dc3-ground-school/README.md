# DC-3 Ground School

An interactive, tablet-first ground school for the Douglas DC-3, built from the
DC-3 training documents in the learner's Google Drive (“DC-3 Training Materials”).
It is meant as type-rating / checkride study material.

> **Not approved training material.** Everything here comes from the text of the
> Aviator Network DC-3 Ground Training Manual (GTM, 2005) and its companion
> checklists. The manual describes one operator's airplane (P&W R-1830-92, GTM 0.3:
> “data and techniques unique to our operation only”). Figures and photos in the
> PDFs could not be extracted or visually checked. A **qualified DC-3 instructor
> must review this course**, including every item under *Open technical questions*
> in [COVERAGE.md](COVERAGE.md), and all values must be checked against the current
> AFM and the airplane being flown, before the course is used for formal training.

## Run it

Requires Node 20+.

```bash
cd dc3-ground-school
npm install
npm run dev          # http://localhost:5173 (open on a tablet on the same network with: npm run dev -- --host)
```

Production build (static files in `dist/`, works from any folder or file server):

```bash
npm run build
npm run preview      # http://localhost:4173
```

### Opening manual pages from source links

Every technical page and every answer explanation has source links (for example
“GTM 5.3 (PDF p. 3)”). By default a link opens the file in your Google Drive; go to the
printed page shown on the link. To have links jump straight to the exact PDF page,
copy the PDFs from `/DC-3 Training Materials` into `public/sources/` (same file
names) and rebuild. That folder is git-ignored so the private manuals are never committed.

### Real photos and diagrams from the manual

Lessons show 55 real photos and diagrams cut from the GTM pages: the engine, cowl
flaps, exhaust, oil system, fuel strainer, selector placard, gauges, the numbered
control pedestal, and the electrical, hydraulic, feathering, de-ice, heater, fire
detection, vacuum and radio power diagrams. Tap a picture to enlarge and zoom it.
The repository is public and the manuals are private, so the images are **not
committed**. Generate them on your machine once the PDFs are in `public/sources/`:

```bash
pip install pymupdf
npm run figures      # writes public/figures/*.jpg (git-ignored), then rebuild
```

`src/data/figures.json` lists each picture's PDF, page and crop rectangle;
`src/data/pagePhotos.ts` says which lesson page shows which pictures. Without the
extracted files, each page shows a card linking to the printed figure instead.

## Use it

- **Home:** Resume Course (returns to the exact page you left), Browse Chapters,
  Questions Only, plus the Coverage report and Sources list.
- **Course:** one teaching point per page; “Fuel system · 3 of 50”; big
  Previous / Next buttons, ← / → keys, and a Chapter menu to jump to any item.
  Tap labels on figures to identify components; *Hide labels* and *Enlarge* on
  every figure. Step-through schematics have Play / Pause / Replay / Step, zoom
  and reset. Knowledge checks sit at the end of each lesson.
- **Explanations:** under the key points, every lesson page has longer text:
  *How it works*, *In the cockpit*, *Why it matters*, checkride tips. Each block
  links to its sources (GTM, Flight Training Manual, emergency/normal
  checklists, Boeing's feathering bulletin, and, clearly labeled, another
  operator's study notes). Blocks marked *General background* explain a manual
  fact with general aviation knowledge not stated in the DC-3 sources.
  Disagreements between sources are spelled out as "A discrepancy to know".
  Narration reads the explanations too.
- **Narration:** Narration On/Off (remembered), Play/Pause, Replay, Transcript.
  Uses the browser's text-to-speech; changing page or switching off stops audio
  at once, and two tracks never overlap. Question pages read only the question
  and choices, never the answer, before you submit.
- **Questions Only:** Practice (explanation and source after each answer) or
  Exam (nothing revealed until you finish; then score, results by chapter and a
  review of missed questions with sources). Filter by chapter, all chapters, or
  previously missed; choose 5/10/20/40 questions (the screen shows how many are
  available); no duplicates; choices are shuffled; an unfinished session resumes
  after a reload. Attempts and missed questions are stored locally in the browser.

## Chapters

1 Aircraft familiarization · 2 Engines · 3 Oil system · 4 Propellers ·
5 Fuel system · 6 Electrical · 7 Lighting · 8 Hydraulics · 9 Landing gear and
brakes · 10 Flight controls · 11 Instruments and avionics · 12 Warning systems ·
13 Fire protection · 14 Ice and rain protection (with pneumatics and
pressurization) · 15 Heating and ventilation · 16 Weight and balance ·
17 Performance and power settings · 18 Normal procedures · 19 Emergency procedures.

Counts, page-by-page coverage, open questions and missing assets are in
[COVERAGE.md](COVERAGE.md) (regenerate with `npm run coverage-report`) and on the
in-app Coverage screen.

## Test

```bash
npm test             # content integrity (every question, page, source and sim resolves) + model tests
npm run build && npm run e2e
```

`npm run e2e` serves `dist/` and drives Chromium with Playwright on tablet
(1024×1366), desktop (1440×900) and phone (390×844). It checks that Resume returns
to the right page, that narration stops on navigation and never overlaps (with a
recording fake speech engine), that source links point at the correct PDF page,
that exam answers and explanations stay hidden until the end, that scoring is right
with shuffled choices, plus layout and console errors. Screenshots go to
`e2e/out/` (git-ignored). It needs Playwright with Chromium
(`npm i -D playwright && npx playwright install chromium` if it is not already installed).

## How it is built

React + TypeScript + Vite, hash routing, no backend. Content is data, separate
from the UI:

| Path | What |
|---|---|
| `src/data/sources.ts` | Source documents, revisions, printed-page → PDF-page mapping |
| `src/data/chapters/*.ts` | One file per system: lessons, pages, the chapter's questions and coverage rows |
| `src/data/explain/*.ts` | Longer explanations per teaching page (by page ID), each with its own sources |
| `src/data/course.ts` | Chapter order and the single question bank |
| `src/data/sims/*.ts` | Data for animated schematics and the models behind interactive sims |
| `src/data/figures.json`, `pagePhotos.ts` | Real manual pictures (crop list) and the pages they appear on |
| `src/data/inventory.ts`, `media.ts`, `variants.ts` | Drive inventory, missing assets, aircraft configurations |
| `src/components/` | UI only |
| `src/lib/` | Progress storage, quiz engine, narration, validation |

Every teaching page and question carries `sources` (document + printed page,
section or figure). Every question has a stable ID, chapter, learning objective,
variant, choices with stable IDs, answer, rationale and source. Scoring compares
choice IDs, so display shuffling cannot change a score. `src/lib/validate.ts`
fails the tests if anything points at a missing question, source, page or sim.

### Adding or fixing content

Edit the chapter file, keep one teaching point per page, cite the source page,
and put any disagreement between sources in the page's `review` field (it is shown
on the page and listed in the coverage report). Then run `npm test` and
`npm run coverage-report`.

## Known gaps

See COVERAGE.md for the full list. In short:

- Manual pictures are generated locally (`npm run figures`), not committed.
  Some GTM captions have no picture in the PDF (cargo door, gear and fire warning
  lights on GTM 4.3). Interactive schematics are drawn from the text and are
  marked “schematic · not to scale”.
- No 3D models: there is no verified geometry in the source set.
- Not yet used: the pre-flight checklist, *DC-3 Questions*, and files over 5 MB (oral exam deck,
  Hamilton Standard manual, W&B document). Files that belong to one individual airplane are excluded by design: the course is generic.
- The emergency checklist refers several procedures to a “Pilot's Handbook,
  Chapter 1” and “POM”, which are not in the source set.

## Deployment (GitHub Pages)

`.github/workflows/dc3-ground-school.yml` runs the unit tests and the build on every push,
and when `main` changes it publishes the build into `dc3/`, served at
https://guizimm777.github.io/TextSnap/dc3/ (the existing GitHub Pages site for this repo).

Workflow: edit with Claude Code on a branch, check the CI result, merge to `main`, and the
site updates by itself. The manual pictures and narration audio are not in git; to show
them on the live site, generate them (`npm run figures`, `scripts/make-audio.md`) and
commit the results under `dc3/figures/` and `dc3/audio/` once; later publishes keep both folders.
