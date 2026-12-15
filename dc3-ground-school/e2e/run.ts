// End-to-end checks with Playwright, run on tablet, desktop and phone viewports.
// Usage: npm run build && npm run e2e   (serves dist/ with `vite preview` itself)
// Imports the course data directly, so expected answers and page numbers come
// from the same source as the app.
import { existsSync } from 'node:fs';
import type { Browser, Page } from 'playwright';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { CHAPTERS, QUESTIONS, questionById } from '../src/data/course';
import { flatPages } from '../src/lib/course';
import { driveUrl, pdfIndex, sourceById } from '../src/data/sources';
import { EXPLAIN } from '../src/data/explain/all';

// Resolved with require so a globally installed Playwright also works.
const { chromium } = createRequire(import.meta.url)('playwright') as typeof import('playwright');

const PORT = 4179;
const BASE = `http://127.0.0.1:${PORT}/`;
const OUT = new URL('./out/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

let failures = 0;
let passes = 0;
function check(cond: unknown, msg: string) {
  if (cond) { passes++; console.log(`  ✓ ${msg}`); }
  else { failures++; console.log(`  ✗ ${msg}`); }
}

// Fake audio element: records which clips play, so the tests can prove that
// navigation stops audio and that two clips never overlap.
const speechMock = () => {
  const w = window as any;
  const log: any = { active: 0, maxActive: 0, spoken: [] as string[], cancels: 0 };
  w.__speech = log;
  class FakeAudio {
    src: string; playing = false; paused = true; playbackRate = 1;
    onended: any = null; onerror: any = null;
    constructor(src: string) { this.src = src; }
    play() {
      if (!this.playing) { this.playing = true; this.paused = false; log.active++; log.maxActive = Math.max(log.maxActive, log.active); log.spoken.push(this.src); }
      return Promise.resolve();
    }
    pause() {
      if (this.playing) { this.playing = false; this.paused = true; log.active--; log.cancels++; }
    }
  }
  w.Audio = FakeAudio;
  w.__clipUrl = (_v: string, c: string) => Promise.resolve(`mock://${c.replaceAll(':', '_')}.mp3`);
};

async function newPage(browser: Browser, viewport: { width: number; height: number }, touch: boolean) {
  const ctx = await browser.newContext({ viewport, hasTouch: touch });
  await ctx.addInitScript(speechMock);
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  return { page, ctx, errors };
}

const pos = (p: Page) => p.getByTestId('position').innerText();
// Wait until the position label shows `text` (navigation renders after hashchange).
const waitPos = (p: Page, text: string) => p.getByTestId('position').filter({ hasText: text }).waitFor({ timeout: 3000 }).then(() => true, () => false);

async function testResume(page: Page) {
  console.log(' Resume');
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.goto(BASE + '#/learn/fuel/5');
  await page.getByTestId('next').click();
  await page.keyboard.press('ArrowRight');
  check(await waitPos(page, '7 of'), 'Next button and → key advance to page 7');
  await page.keyboard.press('ArrowLeft');
  check(await waitPos(page, '6 of'), '← key goes back to page 6');
  await page.goto(BASE);
  await page.reload();
  await page.getByTestId('resume').click();
  await waitPos(page, '6 of');
  check(page.url().endsWith('#/learn/fuel/6'), `Resume returns to #/learn/fuel/6 (got ${page.url().split('#')[1]})`);
  check((await pos(page)).startsWith('Fuel system · 6 of'), 'Position shows "Fuel system · 6 of …"');

  // Resume into another chapter via the chapter menu.
  await page.getByTestId('menu-btn').click();
  await page.locator('.drawer-item').nth(3).click();
  check(page.url().endsWith('#/learn/fuel/4'), 'Chapter menu jumps directly to an item');
  await page.getByTestId('menu-btn').click();
  await page.selectOption('select[aria-label="Chapter"]', 'electrical');
  await page.waitForTimeout(200);
  check(page.url().endsWith('#/learn/electrical/1'), 'Chapter menu switches chapter');
  await page.getByTestId('next').click();
  await waitPos(page, '2 of');
  const where = page.url().split('#')[1];
  await page.goto(BASE);
  await page.getByTestId('resume').click();
  await waitPos(page, '2 of');
  check(page.url().split('#')[1] === where, `Resume follows a chapter-menu jump (${where})`);
}

async function testNarration(page: Page) {
  console.log(' Narration');
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.goto(BASE + '#/learn/fuel/1');
  const st = () => page.evaluate(() => ({ n: (window as any).__narrator.snapshot(), s: { ...(window as any).__speech, current: undefined } }));
  check(!(await st()).n.enabled, 'Narration is off by default');
  await page.getByTestId('narr-toggle').click();
  await page.waitForTimeout(100);
  let s = await st();
  check(s.n.enabled && s.n.state === 'playing' && s.s.active === 1, 'Turning narration on plays the current page');
  const first = s.s.spoken.at(-1);
  await page.getByTestId('next').click();
  await page.waitForTimeout(100);
  s = await st();
  check(s.s.cancels >= 1 && s.s.spoken.at(-1) !== first, 'Next page cancels the old track and plays the new page');
  check(s.s.maxActive === 1, 'Never more than one track speaking at once');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(100);
  s = await st();
  check(s.s.maxActive === 1 && s.s.active <= 1, 'Rapid arrow-key navigation still never overlaps');
  // Next is usable while narration plays.
  check(await page.getByTestId('next').isEnabled(), 'Navigation stays available during narration');
  await page.getByTestId('narr-play').click(); // pause
  s = await st();
  check(s.n.state === 'paused', 'Pause works');
  await page.getByTestId('narr-toggle').click();
  s = await st();
  check(!s.n.enabled && s.s.active === 0 && s.n.state === 'idle', 'Switching narration off stops audio at once');
  await page.reload();
  s = await st();
  check(!s.n.enabled, 'Off setting is remembered after reload');
  await page.getByTestId('narr-toggle').click();
  await page.waitForTimeout(100);
  await page.locator('a.home-btn').click();
  await page.waitForTimeout(100);
  s = await st();
  check(s.s.active === 0, 'Leaving the course for Home stops narration');
  await page.goto(BASE + '#/learn/fuel/1');
  await page.getByText('Transcript').first().click();
  check(await page.getByTestId('transcript').isVisible(), 'Transcript opens');
  // Check pages: narration must not read the rationale before submission.
  const fuel = CHAPTERS.find((c) => c.id === 'fuel')!;
  const qIdx = flatPages(fuel).findIndex((f) => f.qid);
  await page.goto(BASE + `#/learn/fuel/${qIdx + 1}`);
  await page.waitForTimeout(100);
  s = await st();
  const qid = flatPages(fuel)[qIdx].qid!;
  const rationale = questionById(qid)!.rationale;
  check(s.s.spoken.length > 0 && !s.s.spoken.some((t: string) => t.includes(`r_${qid}.mp3`)), 'Narration on a question page does not reveal the explanation');
  await page.getByTestId('narr-toggle').click();
}

async function testSourceLinks(page: Page) {
  console.log(' Source links');
  // Without local PDFs, links open the Google Drive file.
  await page.goto(BASE + '#/learn/fuel/2');
  const links = page.locator('a[data-src-doc]');
  const n = await links.count();
  check(n > 0, `Teaching page has source links (${n})`);
  let ok = true;
  for (let i = 0; i < n; i++) {
    const a = links.nth(i);
    const doc = sourceById((await a.getAttribute('data-src-doc'))!)!;
    const printed = (await a.getAttribute('data-src-page'))!;
    const want = pdfIndex(doc, printed);
    if (String(want ?? '') !== (await a.getAttribute('data-pdf-page'))) ok = false;
    if ((await a.getAttribute('href')) !== driveUrl(doc)) ok = false;
  }
  check(ok, 'Every link names the right PDF page and opens the right Google Drive file');

  // With a local copy present, the link jumps to the exact PDF page.
  await page.route('**/sources/*.pdf', (r) => r.fulfill({ status: 200, contentType: 'application/pdf', body: '%PDF-1.4' }));
  await page.goto(BASE + '#/learn/ice/5');
  await page.reload();
  await page.waitForTimeout(300);
  const a = page.locator('a[data-src-doc="GTM-10"]').first();
  const href = (await a.getAttribute('href')) ?? '';
  const printed = (await a.getAttribute('data-src-page'))!;
  const idx = pdfIndex(sourceById('GTM-10')!, printed);
  check(href.endsWith(`GTM-10-050130_IceRain.pdf#page=${idx}`), `Local link opens GTM ${printed} at #page=${idx} (${href})`);
  await page.unroute('**/sources/*.pdf');

  // Every source reference in the content resolves to a PDF page.
  let bad = 0;
  for (const q of QUESTIONS) if (sourceById(q.source.doc)!.pageMap.kind !== 'printed' && pdfIndex(sourceById(q.source.doc)!, q.source.page) == null) bad++;
  check(bad === 0, 'Every question source resolves to a PDF page');
}

async function testExplanations(page: Page) {
  console.log(' Explanations');
  const ch = CHAPTERS.find((c) => c.id === 'propeller')!;
  const idx = flatPages(ch).findIndex((f) => f.page.id === 'prop-6');
  await page.goto(BASE + `#/learn/propeller/${idx + 1}`);
  const blocks = page.getByTestId('explain');
  const want = EXPLAIN['prop-6'];
  check(await blocks.count() === want.length, `Lesson page shows its ${want.length} explanation sections`);
  check((await blocks.first().locator('h2').innerText()) === want[0].title, 'Explanation heading matches the data');
  const srcLinks = await blocks.first().locator('a[data-src-doc]').count();
  check(srcLinks === want[0].sources.length, `Explanation cites its sources (${srcLinks} links)`);
  const docs = await blocks.locator('a[data-src-doc]').evaluateAll((as) => as.map((a) => a.getAttribute('data-src-doc')));
  check(docs.includes('AOL') && docs.includes('NOTES'), 'Explanation links to the Boeing bulletin and the study notes');
  // Background blocks carry a visible label.
  const bgId = Object.keys(EXPLAIN).find((id) => EXPLAIN[id].some((e) => e.basis === 'background') && id.startsWith('prop-'))!;
  const bIdx = flatPages(ch).findIndex((f) => f.page.id === bgId);
  await page.goto(BASE + `#/learn/propeller/${bIdx + 1}`);
  check(await page.locator('.explain.background .bg-note').first().isVisible(), 'General-background explanations are labeled');
}

async function runExam(page: Page, len: number) {
  await page.goto(BASE + '#/questions');
  await page.getByTestId('mode-exam').click();
  if (!(await page.getByTestId('all-chapters').isChecked())) await page.getByTestId('all-chapters').check();
  await page.locator(`[data-len="${len}"]`).click();
  await page.getByTestId('start').click();
  const picks: { qid: string; choice: string; right: boolean; order: string }[] = [];
  let shuffled = 0;
  for (let i = 0; i < len; i++) {
    const card = page.locator('.qcard');
    const qid = (await card.getAttribute('data-qid'))!;
    const q = questionById(qid)!;
    const order = (await page.locator('[data-choice]').evaluateAll((els) => els.map((e) => e.getAttribute('data-choice')))).join('');
    if (order !== q.choices.map((c) => c.id).join('')) shuffled++;
    const right = i % 3 !== 1; // answer two of every three correctly
    const choice = right ? q.answer : q.choices.find((c) => c.id !== q.answer)!.id;
    await page.locator(`[data-choice="${choice}"]`).click();
    if (await page.getByTestId('feedback').count()) return { error: `feedback visible during exam on ${qid}` } as const;
    if ((await page.locator('main').innerText()).includes(q.rationale)) return { error: `rationale visible during exam on ${qid}` } as const;
    if (await page.locator('.choice.right, .choice.wrong').count()) return { error: `right/wrong marking visible on ${qid}` } as const;
    picks.push({ qid, choice, right, order });
    if (i < len - 1) await page.getByTestId('next').click();
  }
  return { picks, shuffled } as const;
}

async function testExam(page: Page) {
  console.log(' Questions Only: exam mode and scoring');
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  const r = await runExam(page, 10);
  if ('error' in r) { check(false, r.error!); return; }
  const { picks, shuffled } = r;
  check(true, 'No feedback, rationale or right/wrong marking before the exam ends');
  check(new Set(picks.map((p) => p.qid)).size === picks.length, 'No duplicate questions in a session');
  check(shuffled > 0, `Choices are shuffled (${shuffled}/${picks.length} not in authoring order)`);

  // Unfinished exam survives a reload and reopens where it was; answers are kept.
  await page.reload();
  await page.getByTestId('q-position').waitFor();
  check((await page.getByTestId('q-position').innerText()).includes('10 of 10'), 'Reload reopens the unfinished exam at the same question');
  await page.getByRole('button', { name: /Pause/ }).click();
  check(await page.getByTestId('q-resume').isVisible(), 'After Pause & exit, Questions Only offers Resume');
  await page.getByTestId('q-resume').click();
  const posText = await page.getByTestId('q-position').innerText();
  check(posText.includes('10 of 10'), `Resume returns to the same question (${posText})`);
  const sel = await page.locator('[data-choice][aria-checked="true"]').getAttribute('data-choice');
  check(sel === picks.at(-1)!.choice, 'Resumed session keeps the saved answer');

  await page.getByTestId('finish').click();
  const expected = picks.filter((p) => p.right).length;
  const score = await page.getByTestId('score').innerText();
  check(score.startsWith(`${expected} / ${picks.length}`), `Score is correct with shuffled choices: ${score} (expected ${expected}/${picks.length})`);
  // Per-chapter totals add up and match.
  const byCh: Record<string, [number, number]> = {};
  for (const p of picks) { const c = questionById(p.qid)!.chapter; byCh[c] ??= [0, 0]; byCh[c][1]++; if (p.right) byCh[c][0]++; }
  let chOk = true;
  for (const [c, [k, t]] of Object.entries(byCh)) {
    const txt = await page.locator(`[data-chapter-score="${c}"]`).innerText();
    if (txt !== `${k} / ${t}`) chOk = false;
  }
  check(chOk, 'Results by chapter match');
  const reviewed = await page.locator('[data-review-qid]').evaluateAll((els) => els.map((e) => e.getAttribute('data-review-qid')));
  const missed = picks.filter((p) => !p.right).map((p) => p.qid);
  check(reviewed.length === missed.length && missed.every((m) => reviewed.includes(m)), 'Review lists exactly the missed questions');
  check((await page.locator('[data-review-qid] [data-testid="feedback"]').count()) === missed.length, 'Review shows explanations after the exam');
  check((await page.locator('[data-review-qid] a[data-src-doc]').count()) >= missed.length, 'Review has source links');
  await page.screenshot({ path: OUT + 'exam-results.png', fullPage: true });

  // Missed filter now offers exactly the missed questions.
  await page.getByTestId('new-session').click();
  await page.getByTestId('missed-only').check();
  const avail = await page.getByTestId('available').innerText();
  check(avail.includes(String(missed.length)), `Missed filter shows the available count (${avail.trim()})`);
}

async function testPractice(page: Page) {
  console.log(' Questions Only: practice mode');
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.goto(BASE + '#/questions');
  await page.getByTestId('mode-practice').click();
  await page.locator('[data-len="10"]').click();
  await page.getByTestId('start').click();
  const qid = (await page.locator('.qcard').getAttribute('data-qid'))!;
  const q = questionById(qid)!;
  check((await page.getByTestId('feedback').count()) === 0, 'Feedback hidden before submission');
  const wrong = q.choices.find((c) => c.id !== q.answer)!.id;
  await page.locator(`[data-choice="${wrong}"]`).click();
  await page.getByTestId('submit').click();
  const fb = page.getByTestId('feedback');
  check((await fb.innerText()).includes('Not quite'), 'Wrong answer marked wrong after submit');
  check((await fb.locator('a[data-src-doc]').count()) > 0, 'Explanation includes a source link');
  check((await page.locator(`[data-choice="${q.answer}"].right`).count()) === 1, 'Correct choice highlighted');
}

async function testChapterCheck(page: Page) {
  console.log(' Chapter knowledge check');
  const ch = CHAPTERS.find((c) => c.id === 'ice')!;
  const fp = flatPages(ch);
  const i = fp.findIndex((f) => f.qid);
  await page.goto(BASE + `#/learn/ice/${i + 1}`);
  const q = questionById(fp[i].qid!)!;
  check((await page.getByTestId('feedback').count()) === 0, 'Lesson check hides the explanation before submit');
  await page.locator(`[data-choice="${q.answer}"]`).click();
  await page.getByTestId('submit').click();
  check((await page.getByTestId('feedback').innerText()).startsWith('Correct'), 'Correct answer confirmed with explanation');
}

async function testFigures(page: Page) {
  console.log(' Figures and animations');
  await page.goto(BASE + '#/learn/fuel/2');
  const hs = page.locator('[data-hotspot]').first();
  if (await hs.count()) {
    await hs.click();
    check(await page.getByTestId('hotspot-info').isVisible(), 'Tapping a label identifies the component');
  }
  const ch = CHAPTERS.find((c) => c.id === 'ice')!;
  const idx = flatPages(ch).findIndex((f) => f.page.id === 'ice-4');
  await page.goto(BASE + `#/learn/ice/${idx + 1}`);
  const cap1 = await page.getByTestId('sim-caption').innerText();
  await page.getByRole('button', { name: 'Step ›' }).click();
  const cap2 = await page.getByTestId('sim-caption').innerText();
  check(cap1 !== cap2 && cap2.includes('Cycle 1'), 'Step-through animation advances with captions');
  await page.getByTestId('anim-play').click();
  await page.getByTestId('next').click();
  check(await waitPos(page, `${idx + 2} of`), 'Can leave a page while its animation plays');

  // Real manual pictures (only when they have been extracted locally with npm run figures)
  const fuel = CHAPTERS.find((c) => c.id === 'fuel')!;
  const fIdx = flatPages(fuel).findIndex((f) => f.page.id === 'fuel-feed-1');
  const url = BASE + `#/learn/fuel/${fIdx + 1}`;
  if (existsSync(new URL('../dist/figures/gtm05-placard.jpg', import.meta.url))) {
    await page.goto(url);
    const img = page.getByTestId('manual-image');
    await img.waitFor();
    await page.waitForFunction(() => (document.querySelector('[data-testid=manual-image]') as HTMLImageElement | null)?.complete);
    const w = await img.evaluate((el) => (el as HTMLImageElement).naturalWidth);
    check(w > 300, `Real manual photo loads (${w}px wide)`);
    check(!(await page.locator('[data-missing-asset]').count()), 'Placeholder card is replaced by the photo');
    await page.getByRole('tab').nth(1).click();
    check((await img.getAttribute('alt'))?.includes('Fuel selector valve'), 'Thumbnail switches the picture');
    await page.getByRole('button', { name: '⤢ Enlarge' }).click();
    const dlg = page.getByRole('dialog');
    check(await dlg.isVisible(), 'Picture opens enlarged');
    await dlg.getByRole('button', { name: 'Zoom in' }).click();
    await dlg.getByRole('button', { name: 'Close' }).click();
    check(!(await dlg.count()), 'Enlarged picture closes');
  } else {
    console.log('  - real pictures not extracted (npm run figures); photo checks skipped');
  }
  // Without the extracted files the page falls back to a source-page card
  await page.route('**/figures/*.jpg', (r) => r.fulfill({ status: 404, body: '' }));
  await page.goto(url);
  await page.reload(); // a hash-only goto would keep the already loaded picture
  await page.locator('[data-missing-asset]').waitFor({ timeout: 5000 }).catch(() => {});
  check(await page.locator('[data-missing-asset]').isVisible(), 'Falls back to a source-page card when pictures are not extracted');
  await page.unroute('**/figures/*.jpg');
}

async function testLayout(page: Page, label: string) {
  console.log(' Layout');
  for (const h of ['#/', '#/learn/fuel/2', '#/questions', '#/coverage']) {
    await page.goto(BASE + h);
    await page.waitForTimeout(150);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(over <= 1, `${h} has no horizontal scroll (${over}px)`);
  }
  await page.goto(BASE + '#/learn/fuel/2');
  const box = await page.getByTestId('next').boundingBox();
  check(!!box && box.height >= 44, `Next button is a large tap target (${box?.height}px)`);
  await page.screenshot({ path: OUT + `${label}-lesson.png` });
  await page.goto(BASE);
  await page.screenshot({ path: OUT + `${label}-home.png` });
}

async function main() {
  const server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
  try {
    let up = false;
    for (let i = 0; i < 75 && !up; i++) {
      try { up = (await fetch(BASE)).ok; } catch { /* not up yet */ }
      if (!up) await new Promise((r) => setTimeout(r, 200));
    }
    if (!up) throw new Error(`Preview server did not start on ${BASE}. Run "npm run build" first, and stop any other "vite preview" for this project.`);
    const browser = await chromium.launch();
    const devices = [
      { label: 'tablet', viewport: { width: 1024, height: 1366 }, touch: true, full: true },
      { label: 'desktop', viewport: { width: 1440, height: 900 }, touch: false, full: true },
      { label: 'phone', viewport: { width: 390, height: 844 }, touch: true, full: false },
    ];
    for (const d of devices) {
      console.log(`\n== ${d.label} ${d.viewport.width}×${d.viewport.height}`);
      const { page, ctx, errors } = await newPage(browser, d.viewport, d.touch);
      if (d.full) {
        await testResume(page);
        await testNarration(page);
        await testSourceLinks(page);
        await testExplanations(page);
        await testExam(page);
        await testPractice(page);
        await testChapterCheck(page);
        await testFigures(page);
      }
      await testLayout(page, d.label);
      check(errors.length === 0, `No console errors${errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''}`);
      await ctx.close();
    }
    await browser.close();
  } finally {
    server.kill();
  }
  console.log(`\n${passes} passed, ${failures} failed`);
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
