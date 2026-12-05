/* TextSnap: scanner, text and choose-text screens. */
import { toGray, findPage, warp, textLines, evenLight } from './vision.js';
import { readText, recognize, warmUp } from './ocr.js';
import { findScreen, readScreen, layoutBlocks } from './screen.js';
import { assemble } from './text.js';
import { createPicker, keepWords } from './pick.js';

const $ = id => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};
const nextFrame = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));

/* ---------------- appearance ---------------- */
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
function applyAppearance(a) {
  document.documentElement.dataset.theme = a;
  const dark = a === 'night' || (a === 'auto' && darkQuery.matches);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#0b0e1a' : '#f6f7fb';
}
const onSystemTheme = () => applyAppearance(store.get('appearance', 'auto'));
if (darkQuery.addEventListener) darkQuery.addEventListener('change', onSystemTheme); else darkQuery.addListener(onSystemTheme);
applyAppearance(store.get('appearance', 'auto'));

/* ---------------- screens ---------------- */
let screen = 'scanner';
function show(name) {
  screen = name;
  $('scanner').hidden = name !== 'scanner';
  $('textScreen').hidden = name !== 'text';
  $('pickScreen').hidden = name !== 'pick';
  $({ text: 'textTitle', pick: 'pickTitle' }[name] || 'scanTitle').focus({ preventScroll: true });
}

/* ---------------- camera ---------------- */
const video = $('video');
let stream = null, starting = null, busy = false;

function problem(kind) {
  const p = $('camProblem'), body = $('camProblemBody');
  if (!kind) { p.hidden = true; return; }
  const text = {
    denied: ['Camera access is off',
      `<p>TextSnap needs the camera to scan pages. To turn it on:</p>
       <ol>
         <li><b>iPhone or iPad, in Safari:</b> tap <b>aA</b> (or the page menu) in the address bar, then <b>Website Settings → Camera → Allow</b>.</li>
         <li><b>iPhone or iPad, from the Home Screen:</b> open the <b>Settings</b> app, then <b>Apps → Safari → Camera → Allow</b> (on older versions: <b>Safari → Camera</b>). Then close and reopen TextSnap.</li>
         <li><b>Android, in Chrome:</b> tap the icon to the left of the address, then <b>Permissions → Camera → Allow</b>.</li>
       </ol>
       <p>Then tap <b>Try again</b>.</p>`],
    nocam: ['No camera available',
      `<p>This browser can’t use a camera here. Open TextSnap in <b>Safari</b> on iPhone or iPad, or <b>Chrome</b> on Android, using its <b>https://</b> address.</p>`],
    error: ['The camera didn’t start',
      `<p>Another app may be using the camera. Close it, then tap <b>Try again</b>.</p>`],
  }[kind];
  $('camProblemTitle').textContent = text[0];
  body.innerHTML = text[1];
  p.hidden = false;
  say(text[0]);
}

/* iPhones with several back lenses also offer a combined camera that switches to the close-focus lens by itself,
   as the Camera app does; the plain back camera goes blurry when held close to a screen */
const COMBINED = [/back triple camera/i, /back dual wide camera/i, /back dual camera/i];
async function openStream() {
  const size = { width: { ideal: 3840 }, height: { ideal: 2160 } }, gum = video => navigator.mediaDevices.getUserMedia({ audio: false, video });
  const saved = store.get('camera', '');
  if (saved) { try { return await gum({ deviceId: { exact: saved }, ...size }); } catch (e) { store.set('camera', ''); } }
  const s = await gum({ facingMode: { ideal: 'environment' }, ...size });
  try {
    const cams = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput');
    const best = COMBINED.map(r => cams.find(d => r.test(d.label))).find(Boolean);
    const now = s.getVideoTracks()[0].getSettings().deviceId;
    if (best && best.deviceId && best.deviceId !== now) {
      s.getTracks().forEach(t => t.stop());
      try { const c = await gum({ deviceId: { exact: best.deviceId }, ...size }); store.set('camera', best.deviceId); return c; }
      catch (e) { return await gum({ facingMode: { ideal: 'environment' }, ...size }); }
    }
  } catch (e) {}
  return s;
}

function startCamera() {
  if (stream || starting) return starting;
  starting = (async () => {
    problem(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { problem('nocam'); return; }
    say('Starting the camera…');
    let s;
    try {
      s = await openStream();
    } catch (e) {
      const n = e && e.name;
      problem(n === 'NotAllowedError' || n === 'SecurityError' ? 'denied' : n === 'NotFoundError' || n === 'OverconstrainedError' || n === 'TypeError' ? 'nocam' : 'error');
      return;
    }
    if (screen !== 'scanner' || document.hidden || busy) { s.getTracks().forEach(t => t.stop()); return; }
    stream = s;
    video.srcObject = s;
    try { await video.play(); } catch (e) {}
    if (!video.videoWidth) await new Promise(r => video.addEventListener('loadedmetadata', r, { once: true }));
    startLoop();
  })();
  return starting.finally(() => { starting = null; });
}

function stopCamera() {
  stopLoop();
  if (stream) stream.getTracks().forEach(t => t.stop());
  stream = null;
  video.srcObject = null;
  outline(null);
}

/* ---------------- automatic page finding ---------------- */
const A = document.createElement('canvas'), ag = A.getContext('2d', { willReadFrequently: true });
const T = document.createElement('canvas'), tg = T.getContext('2d', { willReadFrequently: true });
let loopT = null, last = null, prevQuad = null, steadySince = 0, textOK = null, textAt = 0, said = '';
let auto = store.get('auto', 'on') !== 'off';

let noticeUntil = 0;
function say(m) { if (performance.now() < noticeUntil) return; if (m !== said) { said = m; $('prompt').textContent = m; } }
/* a message answering something the user did; the camera prompts wait 3 seconds before replacing it */
function notice(m) { noticeUntil = 0; say(m); noticeUntil = performance.now() + 3000; }
function outline(quad, cls = '') {
  const o = $('overlay');
  if (video.videoWidth) o.setAttribute('viewBox', `0 0 ${video.videoWidth} ${video.videoHeight}`);
  $('outline').setAttribute('points', quad ? quad.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') : '');
  o.setAttribute('class', 'overlay ' + cls);
}
function countdown(p) {
  $('countdown').hidden = p == null;
  if (p != null) $('countdown').firstElementChild.style.width = Math.min(100, p * 100) + '%';
}
function startLoop() { stopLoop(); prevQuad = null; steadySince = 0; textOK = null; loopT = setTimeout(step, 60); }
function stopLoop() { clearTimeout(loopT); loopT = null; countdown(null); }
function step() {
  loopT = null;
  if (!stream || busy || screen !== 'scanner') return;
  if (!$('settings').open) { try { analyse(); } catch (e) { console.error(e); } }
  if (stream && !busy && !loopT) loopT = setTimeout(step, 80);
}

function size(canvas, w, h) { if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } }

function analyse() {
  const vw = video.videoWidth, vh = video.videoHeight;
  if (!vw) return;
  const s = 480 / Math.max(vw, vh), w = Math.round(vw * s), h = Math.round(vh * s);
  size(A, w, h); ag.drawImage(video, 0, 0, w, h);
  const gray = toGray(ag.getImageData(0, 0, w, h).data, w, h);
  /* a cockpit display first; a printed page if there is none */
  let kind = 'screen', r = findScreen(gray, w, h);
  if (r.status === 'none') { const p = findPage(gray, w, h); if (p.status !== 'none') { kind = 'page'; r = p; } }
  const quad = r.quad && r.status !== 'none' ? r.quad.map(p => ({ x: p.x / s, y: p.y / s })) : null, now = performance.now();
  last = { status: r.status, quad, kind, at: now };
  const what = kind === 'screen' ? 'screen' : 'page';

  if (r.status !== 'ok') {
    prevQuad = null; textOK = null; countdown(null);
    outline(quad, 'cut');
    say(r.status === 'cut' ? 'Move back to fit the page' : r.status === 'small' ? `Move closer to the ${what}`
      : auto ? 'Point the camera at the screen' : 'Tap Scan now to capture what you see');
    return;
  }
  /* steady = every corner has stayed close to where it was when the countdown began; slow drift counts as moving */
  const moved = prevQuad ? Math.max(...quad.map((p, i) => Math.hypot(p.x - prevQuad[i].x, p.y - prevQuad[i].y))) / Math.hypot(vw, vh) : 1;
  if (moved > 0.012) { prevQuad = quad; steadySince = now; textOK = null; countdown(null); outline(quad); say('Hold steady'); return; }
  if (textOK === null || (!textOK && now - textAt > 700)) { textOK = hasText(quad, kind); textAt = now; }
  if (!textOK) { steadySince = now; countdown(null); outline(quad); say(`No text found on the ${what}`); return; }
  outline(quad, 'ready');
  if (!auto) { countdown(null); say(`${kind === 'screen' ? 'Screen' : 'Page'} found. Tap Scan now`); return; }
  const p = (now - steadySince) / 1000;
  countdown(p); say('Hold steady');
  if (p >= 1) capture(quad, kind);
}

/** Is there lettering inside the screen or page? Looks at a sharper copy of the frame, straightened. */
function hasText(quad, kind) {
  const vw = video.videoWidth, vh = video.videoHeight, s = Math.min(1, 1280 / Math.max(vw, vh));
  const w = Math.round(vw * s), h = Math.round(vh * s);
  size(T, w, h); tg.drawImage(video, 0, 0, w, h);
  const page = warp(tg.getImageData(0, 0, w, h).data, w, h, quad.map(p => ({ x: p.x * s, y: p.y * s })), 900);
  const g = toGray(page.data, page.width, page.height);
  /* screens have light lettering on dark glass: turn it round so it looks like print */
  if (kind === 'screen') for (let i = 0; i < g.length; i++) g[i] = 255 - g[i];
  return textLines(g, page.width, page.height).length >= 2;
}

/* ---------------- capture and read ---------------- */
let job = 0, ocrText = '', lastCopied = null, captures = 0;
/* the straightened page at full size, and what was read on all of it: kept so part of it can be chosen */
let page = null, full = null;

function inset(q, f) {
  const cx = q.reduce((s, p) => s + p.x, 0) / 4, cy = q.reduce((s, p) => s + p.y, 0) / 4;
  return q.map(p => ({ x: p.x + (cx - p.x) * f * 2, y: p.y + (cy - p.y) * f * 2 }));
}
function canvasOf(img) {
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  c.getContext('2d').putImageData(new ImageData(img.data, img.width, img.height), 0, 0);
  return c;
}
const free = c => { if (c) { c.width = 0; c.height = 0; } };

/** Sharpness of the part of a picture inside quad: how strongly neighbouring pixels differ (blur makes it small). */
function sharpness(canvas, quad) {
  const xs = quad ? quad.map(p => p.x) : [0, canvas.width], ys = quad ? quad.map(p => p.y) : [0, canvas.height];
  const x0 = Math.max(0, Math.min(...xs)), y0 = Math.max(0, Math.min(...ys));
  const bw = Math.max(1, Math.min(canvas.width, Math.max(...xs)) - x0), bh = Math.max(1, Math.min(canvas.height, Math.max(...ys)) - y0);
  const k = Math.min(1, 640 / Math.max(bw, bh)), w = Math.max(8, Math.round(bw * k)), h = Math.max(8, Math.round(bh * k));
  size(T, w, h); tg.drawImage(canvas, x0, y0, bw, bh, 0, 0, w, h);
  const g = toGray(tg.getImageData(0, 0, w, h).data, w, h);
  let sum = 0;
  for (let y = 1; y < h - 1; y++) for (let x = 1, i = y * w + 1; x < w - 1; x++, i++) { const l = 4 * g[i] - g[i - 1] - g[i + 1] - g[i - w] - g[i + w]; sum += l * l; }
  return sum / ((w - 2) * (h - 2));
}

/** Look for a screen, then a page, in a whole picture. Returns { quad, kind } in the picture's pixels. */
function detect(canvas) {
  const s = Math.min(1, 480 / Math.max(canvas.width, canvas.height)), w = Math.round(canvas.width * s), h = Math.round(canvas.height * s);
  size(A, w, h); ag.drawImage(canvas, 0, 0, w, h);
  const gray = toGray(ag.getImageData(0, 0, w, h).data, w, h);
  let kind = 'screen', r = findScreen(gray, w, h);
  if (r.status === 'none') { kind = 'page'; r = findPage(gray, w, h); }
  return r.status === 'none' || !r.quad ? { quad: null, kind: null } : { quad: r.quad.map(p => ({ x: p.x / s, y: p.y / s })), kind };
}

async function capture(quad, kind) {
  if (busy || !stream) return;
  busy = true; stopLoop();
  document.body.dataset.captures = ++captures;
  const vw = video.videoWidth, vh = video.videoHeight;
  /* a few frames in a row; the sharpest is kept (the camera may still be settling its focus) */
  let frame = null, best = -1;
  for (let i = 0; i < 4; i++) {
    if (i) await new Promise(r => setTimeout(r, 90));
    const c = document.createElement('canvas'); c.width = vw; c.height = vh; c.getContext('2d').drawImage(video, 0, 0);
    const sh = sharpness(c, quad);
    if (sh > best) { free(frame); frame = c; best = sh; } else free(c);
  }
  $('flash').hidden = false; setTimeout(() => { $('flash').hidden = true; }, 120);
  stopCamera();
  await readPicture(frame, quad, kind);
}

/** Read a picture of a screen or page (a canvas, which is freed). quad and kind as found, or null to look for them. */
async function readPicture(frame, quad, kind) {
  const vw = frame.width, vh = frame.height, fg = frame.getContext('2d');
  const id = ++job;
  ocrText = ''; lastCopied = null; full = null; page = null; picker.reset();
  waiting('Preparing the scan');
  show('text');
  await nextFrame();
  if (!quad) ({ quad, kind } = detect(frame));

  /* a screen's outline is widened a little: glare at its edge can pull the outline into the first letters */
  if (quad && kind === 'screen') page = warp(fg.getImageData(0, 0, vw, vh).data, vw, vh, inset(quad, -0.03), 1600);
  /* shrink a page's outline a little so its own edge and the desk behind it are left out */
  else if (quad) page = warp(fg.getImageData(0, 0, vw, vh).data, vw, vh, inset(quad, 0.012), 2200);
  else {
    const s = Math.min(1, 2200 / Math.max(vw, vh)), c = document.createElement('canvas');
    c.width = Math.round(vw * s); c.height = Math.round(vh * s); c.getContext('2d').drawImage(frame, 0, 0, c.width, c.height);
    page = c.getContext('2d').getImageData(0, 0, c.width, c.height); free(c);
    /* nothing was outlined: a mostly dark picture is a screen */
    const g = toGray(page.data, page.width, page.height);
    let sum = 0; for (let i = 0; i < g.length; i += 7) sum += g[i];
    kind = sum / (g.length / 7) < 100 ? 'screen' : 'page';
  }
  free(frame);
  const view = canvasOf(page);
  $('shot').src = view.toDataURL('image/jpeg', 0.85); free(view);

  const result = await readKind(page, kind, id, true);
  if (id !== job) return;
  full = result;
  showResult(result.text, '', result.unclear);
}

/**
 * Read a screen or a printed page (ImageData). Returns { text, blocks, kind, unclear }.
 * whole: the picture is a whole screen, so a message header is expected; without one, and with the reader unsure,
 * the picture was too blurred to read and no text is given (unclear) rather than guesses.
 */
async function readKind(img, kind, id, whole = false) {
  if (kind !== 'screen') return { ...(await readImage(img, id)), kind: 'page' };
  try {
    const r = await readScreen(img, async (pic, params, label) => {
      const c = canvasOf(pic);
      try { return await recognize(c, 'eng', params, (p, l) => id === job && reading(p, l), label); } finally { free(c); }
    });
    if (whole && !r.header && r.confidence < 75) return { text: '', blocks: [], kind, unclear: true };
    return { text: r.text, blocks: r.blocks, kind };
  } catch (e) {
    console.error(e);
    return { text: '', blocks: [], kind };
  }
}

/** Read the text in a picture (ImageData). Progress is shown only while id is the current job. */
async function readImage(img, id) {
  const lang = store.get('lang', 'eng');
  let result = { text: '', confidence: 0, blocks: [] };
  try {
    const clean = canvasOf({ data: evenLight(img.data, img.width, img.height), width: img.width, height: img.height });
    result = await readText(clean, lang, (p, label) => id === job && reading(p, label));
    free(clean);
    /* if the reader was unsure, try again on the unprocessed picture and keep the surer reading */
    if (id === job && result.confidence < 65) {
      const plain = canvasOf(img);
      const second = await readText(plain, lang, (p, label) => id === job && reading(p, label + ' (second try)'));
      free(plain);
      if (second.text && (!result.text || second.confidence > result.confidence)) result = second;
    }
  } catch (e) {
    console.error(e);
  }
  return result;
}

/** Clear the text screen and show the progress bar while something is read. */
function waiting(label) {
  $('out').value = ''; $('out').disabled = true; $('copy').disabled = $('share').disabled = $('pick').disabled = true;
  $('out').hidden = $('outLabel').hidden = $('pick').hidden = false; $('noText').hidden = true; $('partNote').hidden = true;
  $('wordCount').textContent = '';
  reading(0, label);
}

function reading(p, label) {
  $('reading').hidden = false;
  $('readingLabel').textContent = `${label}… ${Math.round(p * 100)}%`;
  $('readingBar').style.width = Math.round(p * 100) + '%';
}

/** Put text in the box. part says which part of the page it came from ('' for the whole page). */
function showResult(text, part, unclear = false) {
  $('reading').hidden = true;
  $('noTextTitle').textContent = unclear ? 'The picture wasn’t sharp enough to read' : 'No readable text found';
  $('noTextBody').hidden = unclear; $('unclearBody').hidden = !unclear;
  ocrText = text; lastCopied = null;
  const none = !text.trim();
  $('noText').hidden = !none;
  $('out').hidden = $('outLabel').hidden = none;
  $('out').disabled = none; $('copy').disabled = $('share').disabled = none;
  $('pick').disabled = !page; $('pick').hidden = none;
  $('pickNoText').hidden = !page || unclear;
  $('partText').textContent = part;
  $('partNote').hidden = !part || !full || !full.text.trim();
  $('out').value = text;
  /* screens keep their columns: evenly spaced lettering, no wrapping */
  const mono = !!full && full.kind === 'screen';
  $('out').classList.toggle('mono', mono); $('out').wrap = mono ? 'off' : 'soft';
  fitText();
  countWords();
  if (none) $('tryAgain').focus();
}
/** Screen text: letters sized so the longest line fits the box (between 11 and 18 pixels); longer lines scroll sideways. */
let letterWidth = 0;
function fitText() {
  const o = $('out');
  if (!o.classList.contains('mono')) { o.style.fontSize = ''; return; }
  if (!letterWidth) {
    const g = document.createElement('canvas').getContext('2d');
    g.font = '100px ' + getComputedStyle(o).fontFamily;
    letterWidth = g.measureText('MMMMMMMMMM').width / 1000 || 0.6;
  }
  const longest = Math.max(1, ...o.value.split('\n').map(l => l.length));
  const cs = getComputedStyle(o), room = o.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2;
  o.style.fontSize = Math.max(11, Math.min(18, Math.floor(room / (longest * letterWidth) * 10) / 10)) + 'px';
}
addEventListener('resize', fitText);
function countWords() {
  const n = ($('out').value.match(/\S+/g) || []).length;
  $('wordCount').textContent = n ? `${n} word${n === 1 ? '' : 's'}` : '';
}
$('out').addEventListener('input', () => { countWords(); fitText(); });

/* ---------------- copy ---------------- */
async function writeClipboard(t) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(t); return true; } } catch (e) {}
  const o = $('out');
  try { o.focus(); o.select(); o.setSelectionRange(0, t.length); const ok = document.execCommand('copy'); o.setSelectionRange(t.length, t.length); return ok; }
  catch (e) { return false; }
}
let copiedT;
$('copy').onclick = async () => {
  const t = $('out').value;
  if (!t) return;
  const b = $('copy');
  if (await writeClipboard(t)) {
    lastCopied = t;
    b.textContent = 'Copied ✓'; $('copyStatus').textContent = 'Copied';
  } else {
    b.textContent = 'Couldn’t copy'; $('copyStatus').textContent = 'Could not copy. Select the text and use Copy from the menu.';
  }
  clearTimeout(copiedT);
  copiedT = setTimeout(() => { b.textContent = 'Copy text'; $('copyStatus').textContent = ''; }, 2000);
};

/* ---------------- share ---------------- */
let sharedT;
$('share').hidden = !navigator.share;
$('share').onclick = async () => {
  const t = $('out').value;
  if (!t) return;
  try {
    await navigator.share({ text: t });
    lastCopied = t;
  } catch (e) {
    if (e && e.name === 'AbortError') return; /* the share sheet was closed without sharing */
    const ok = await writeClipboard(t);
    if (ok) lastCopied = t;
    $('copyStatus').textContent = ok ? 'Sharing didn’t open, so the text was copied instead' : 'Sharing didn’t open';
    const b = $('share');
    b.textContent = ok ? 'Copied instead' : 'Couldn’t share';
    clearTimeout(sharedT);
    sharedT = setTimeout(() => { b.textContent = 'Share'; $('copyStatus').textContent = ''; }, 2500);
  }
};

/* ---------------- reset / new scan ---------------- */
const CONFIRM = {
  scan: ['Discard your edits?', 'You changed the text but haven’t copied the latest version.', 'Discard and scan'],
  replace: ['Replace your edits?', 'You changed the text but haven’t copied the latest version. The chosen text will replace it.', 'Replace text'],
};
/** True when the box holds edits that were neither copied nor shared. */
function edited() {
  const t = $('out').value;
  return !!t.trim() && t !== ocrText && t !== lastCopied;
}
function ask(kind = 'scan') {
  const d = $('confirm'), [title, body, yes] = CONFIRM[kind];
  $('confirmTitle').textContent = title; $('confirmBody').textContent = body; $('confirmYes').textContent = yes;
  return new Promise(res => {
    d.returnValue = '';
    d.addEventListener('close', () => res(d.returnValue === 'discard'), { once: true });
    d.showModal();
  });
}
async function newScan(check) {
  if (check && edited() && !(await ask())) { $('out').focus(); return; }
  job++;
  ocrText = ''; lastCopied = null; page = full = null; picker.reset();
  $('out').value = ''; $('partNote').hidden = true; $('shot').removeAttribute('src'); $('shotBox').open = false; $('wordCount').textContent = '';
  busy = false;
  show('scanner');
  startCamera();
}
$('reset').onclick = () => newScan(true);
$('tryAgain').onclick = () => newScan(false);

/* ---------------- choose text: highlight or crop ---------------- */
const picker = createPicker($('pickCanvas'), paintPick);
let pickMode = 'mark';

function paintPick() {
  const n = picker.selected.size, mark = pickMode === 'mark';
  $('markActions').hidden = !mark; $('cropActions').hidden = mark;
  $('undo').disabled = !picker.canUndo; $('clearMarks').disabled = !n;
  $('useMarks').disabled = !n;
  $('useMarks').textContent = n ? `Use ${n} word${n === 1 ? '' : 's'}` : 'Use text';
  $('pickHint').textContent = mark
    ? (picker.hasWords ? 'Swipe your finger over the words you want. Tap a highlighted word to remove it. Pinch to zoom.'
      : 'No words were found on the whole page. Use Crop to read part of it again.')
    : 'Drag the corners around the text you want. Pinch to zoom.';
}
function setPickMode(m) {
  pickMode = m;
  document.querySelectorAll('input[name="pickMode"]').forEach(r => { r.checked = r.value === m; });
  picker.setMode(m); paintPick();
}
document.querySelectorAll('input[name="pickMode"]').forEach(r => r.addEventListener('change', () => setPickMode(r.value)));

async function openPick(mode) {
  if (!page || !$('shot').src) return;
  try { await $('shot').decode(); } catch (e) {}
  show('pick');
  await nextFrame();
  picker.open($('shot'), full ? full.blocks : []);
  setPickMode(mode || (picker.hasWords ? pickMode : 'crop'));
}
$('pick').onclick = () => openPick();
$('pickNoText').onclick = () => openPick('crop');
$('pickCancel').onclick = () => { show('text'); $('pick').focus(); };
$('undo').onclick = () => picker.undo();
$('clearMarks').onclick = () => picker.clear();
$('wholePicture').onclick = () => picker.wholePicture();
addEventListener('resize', () => { if (screen === 'pick') picker.resize(); });

$('useMarks').onclick = async () => {
  if (!full || !picker.selected.size) return;
  if (edited() && !(await ask('replace'))) { show('text'); $('out').focus(); return; }
  const kept = keepWords(full.blocks, picker.selected);
  const text = (full.kind === 'screen' ? layoutBlocks(kept) : assemble(kept)).trim();
  show('text');
  showResult(text, 'Showing only the words you highlighted.');
};

$('readCrop').onclick = async () => {
  const r = picker.crop;
  if (!page || !r) return;
  if (edited() && !(await ask('replace'))) { show('text'); $('out').focus(); return; }
  const { W, H } = picker.size;
  const whole = r.x0 <= 1 && r.y0 <= 1 && r.x1 >= W - 1 && r.y1 >= H - 1;
  const id = ++job;
  waiting('Preparing the area');
  show('text');
  await nextFrame();
  /* the picture on screen may be smaller than the page that was read, so scale the box to the page */
  const k = page.width / W, x0 = Math.round(r.x0 * k), y0 = Math.round(r.y0 * k);
  const w = Math.max(1, Math.round((r.x1 - r.x0) * k)), h = Math.max(1, Math.round((r.y1 - r.y0) * k));
  /* small areas are enlarged, which helps the reader with small print */
  const up = Math.min(3, Math.max(1, 1600 / Math.max(w, h)));
  const src = canvasOf(page), c = document.createElement('canvas');
  c.width = Math.round(w * up); c.height = Math.round(h * up);
  const cg = c.getContext('2d'); cg.imageSmoothingQuality = 'high';
  cg.drawImage(src, x0, y0, w, h, 0, 0, c.width, c.height);
  const area = cg.getImageData(0, 0, c.width, c.height);
  free(src); free(c);
  const result = await readKind(area, full ? full.kind : 'page', id);
  if (id !== job) return;
  if (whole) full = { ...result, blocks: up === 1 ? result.blocks : (full ? full.blocks : []) };
  showResult(result.text, whole ? '' : 'Showing only the cropped area.');
};

$('showAll').onclick = async () => {
  if (!full) return;
  if (edited() && !(await ask('replace'))) { $('out').focus(); return; }
  showResult(full.text, '');
  $('out').focus();
};

/* ---------------- scanner buttons ---------------- */
$('shutter').onclick = () => {
  if (busy) return;
  if (!stream) { startCamera(); return; }
  const fresh = last && performance.now() - last.at < 500 && last.status === 'ok' ? last.quad : null;
  capture(fresh, fresh ? last.kind : null);
};
$('camRetry').onclick = () => startCamera();

/* Take photo: the phone's own camera app, which focuses up close and takes sharper pictures than a video frame */
function takePhoto() {
  if (busy) return;
  $('photoInput').value = '';
  $('photoInput').click();
}
$('photo').onclick = takePhoto;
$('library').onclick = () => { if (busy) return; $('libraryInput').value = ''; $('libraryInput').click(); };
$('photoNoText').onclick = () => { job++; busy = false; takePhoto(); };
async function readFile(input) {
  const file = input.files && input.files[0];
  if (!file || busy) return;
  busy = true; stopCamera();
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); img.src = url; await img.decode();
    /* the picture is shown the right way up (the browser follows the photo's orientation); very large photos are reduced */
    const s = Math.min(1, 3000 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    document.body.dataset.captures = ++captures;
    await readPicture(c, null, null);
  } catch (e) {
    console.error(e);
    busy = false; show('scanner'); startCamera(); notice('That photo could not be opened');
  } finally { URL.revokeObjectURL(url); }
}
for (const id of ['photoInput', 'libraryInput']) {
  $(id).addEventListener('change', () => readFile($(id)));
  $(id).addEventListener('cancel', () => { if (!busy && screen === 'scanner') startCamera(); });
}

/* the flashlight and camera go off whenever the app is hidden; the camera comes back on return */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopCamera();
  else if (screen === 'scanner' && !busy) startCamera();
});
addEventListener('pagehide', stopCamera);

/* ---------------- settings and about ---------------- */
let release = null;
const formatDate = iso => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
};
async function loadRelease() {
  try { release = await (await fetch('release.json')).json(); } catch (e) { release = null; }
  $('aboutVersion').textContent = release ? release.version : 'Unknown';
  $('aboutDate').textContent = release ? formatDate(release.released) : 'Unknown';
  $('aboutNotes').innerHTML = '';
  for (const n of release ? release.notes : []) { const li = document.createElement('li'); li.textContent = n; $('aboutNotes').append(li); }
}
async function offlineStatus() {
  let msg = 'Not available in this browser';
  if ('serviceWorker' in navigator && window.caches && release) {
    try {
      const c = await caches.open('textsnap-' + release.version);
      msg = (await c.match('__ready__')) ? 'Yes, ready' : 'Not yet. Keep the app open while online for a minute.';
    } catch (e) {}
  }
  $('aboutOffline').textContent = msg;
}
$('openSettings').onclick = () => {
  const a = store.get('appearance', 'auto');
  document.querySelectorAll('input[name="appearance"]').forEach(r => { r.checked = r.value === a; });
  $('lang').value = store.get('lang', 'eng');
  $('autoScan').checked = auto;
  offlineStatus();
  countdown(null);
  $('settings').showModal();
};
document.querySelectorAll('input[name="appearance"]').forEach(r => r.addEventListener('change', () => {
  store.set('appearance', r.value); applyAppearance(r.value);
}));
$('autoScan').addEventListener('change', () => { auto = $('autoScan').checked; store.set('auto', auto ? 'on' : 'off'); });
$('lang').addEventListener('change', () => { store.set('lang', $('lang').value); warmUp($('lang').value); });
$('settings').addEventListener('close', () => { steadySince = performance.now(); $('openSettings').focus(); });

/* for the automated tests: what the scanner currently sees */
window.textsnapDebug = () => ({ last, steadySince });

/* ---------------- start ---------------- */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
loadRelease();
startCamera();
warmUp(store.get('lang', 'eng'));
