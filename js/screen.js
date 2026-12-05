/* Reading a cockpit display: find the dark screen in a camera frame, keep only the message on it.
   Plain pixel arrays in and out, so it can be tested without a camera. */
import { blur, convexHull, toQuad, orderCorners, refine, area, toGray, evenLight } from './vision.js';

/**
 * Look for a display: the largest dark area of the frame (text on it leaves holes, which are ignored).
 * Returns { status, quad, areaFrac }. status: 'none' nothing found, 'small' too far away, 'ok' found.
 * A display running off the edge of the frame still counts: only the part with the message matters.
 */
export function findScreen(gray, w, h) {
  const b = blur(blur(gray, w, h), w, h), n = w * h;
  /* dark enough to be screen glass: well below the panel around it */
  const sorted = Uint8Array.from(b).sort(), t = Math.max(45, Math.min(95, sorted[(n * 0.25) | 0] + 30));
  const label = new Int32Array(n), stack = new Int32Array(n), count = [0];
  let id = 0;
  for (let s = 0; s < n; s++) {
    if (label[s] || b[s] > t) continue;
    id++; let sp = 0, c = 0;
    label[s] = id; stack[sp++] = s;
    while (sp) {
      const k = stack[--sp], x = k % w; c++;
      if (x > 0 && !label[k - 1] && b[k - 1] <= t) { label[k - 1] = id; stack[sp++] = k - 1; }
      if (x < w - 1 && !label[k + 1] && b[k + 1] <= t) { label[k + 1] = id; stack[sp++] = k + 1; }
      if (k >= w && !label[k - w] && b[k - w] <= t) { label[k - w] = id; stack[sp++] = k - w; }
      if (k < n - w && !label[k + w] && b[k + w] <= t) { label[k + w] = id; stack[sp++] = k + w; }
    }
    count.push(c);
  }
  let best = 0;
  for (let i = 1; i <= id; i++) if (count[i] > count[best]) best = i;
  if (!best || count[best] < n * 0.02) return { status: 'none' };

  const pts = [], edgePts = [], colLo = new Int32Array(w).fill(h), colHi = new Int32Array(w).fill(-1);
  let filled = 0, inside = 0, bright = 0;
  for (let y = 0; y < h; y++) {
    let lo = -1, hi = -1;
    for (let x = 0, k = y * w; x < w; x++, k++) if (label[k] === best) { if (lo < 0) lo = x; hi = x; if (y < colLo[x]) colLo[x] = y; colHi[x] = y; }
    if (lo < 0) continue;
    pts.push({ x: lo, y }, { x: hi + 1, y }, { x: lo, y: y + 1 }, { x: hi + 1, y: y + 1 });
    edgePts.push({ x: lo, y: y + 0.5 }, { x: hi + 1, y: y + 0.5 });
    filled += hi - lo + 1;
    for (let x = lo, k = y * w + lo; x <= hi; x++, k++) { inside++; if (gray[k] > t + 60) bright++; }
  }
  for (let x = 0; x < w; x++) if (colHi[x] >= 0) edgePts.push({ x: x + 0.5, y: colLo[x] }, { x: x + 0.5, y: colHi[x] + 1 });
  const hull = convexHull(pts), hullArea = area(hull);
  if (!hullArea || filled / hullArea < 0.7) return { status: 'none' };
  const quad = refine(orderCorners(toQuad(hull)), edgePts), areaFrac = area(quad) / n;
  /* a screen with a message has some bright lettering on it, but is mostly dark */
  const lit = bright / Math.max(1, inside);
  if (lit < 0.004 || lit > 0.35) return { status: 'none', quad };
  return { status: areaFrac < 0.12 ? 'small' : 'ok', quad, areaFrac };
}

/** The straightened screen made ready for the text reader: light lettering on dark becomes dark on white, evenly lit. */
export function screenForReading(rgba, w, h) {
  const g = toGray(rgba, w, h), inv = new Uint8ClampedArray(w * h * 4);
  /* large light patches are the panel around the screen and the lit buttons, never lettering: blank them out */
  const n = w * h, seen = new Uint8Array(n), stack = new Int32Array(n), t = 110, big = n * 0.006;
  for (let s = 0; s < n; s++) {
    if (seen[s] || g[s] <= t) continue;
    let sp = 0, top = 0; seen[s] = 1; stack[sp++] = s;
    while (top < sp) {
      const k = stack[top++], x = k % w;
      if (x > 0 && !seen[k - 1] && g[k - 1] > t) { seen[k - 1] = 1; stack[sp++] = k - 1; }
      if (x < w - 1 && !seen[k + 1] && g[k + 1] > t) { seen[k + 1] = 1; stack[sp++] = k + 1; }
      if (k >= w && !seen[k - w] && g[k - w] > t) { seen[k - w] = 1; stack[sp++] = k - w; }
      if (k < n - w && !seen[k + w] && g[k + w] > t) { seen[k + w] = 1; stack[sp++] = k + w; }
    }
    if (sp > big) for (let i = 0; i < sp; i++) g[stack[i]] = 0;
  }
  for (let i = 0; i < g.length; i++) { inv[i * 4] = inv[i * 4 + 1] = inv[i * 4 + 2] = 255 - g[i]; inv[i * 4 + 3] = 255; }
  return evenLight(inv, w, h);
}

/** Brightness of the background behind a word: its darkest tenth. On the screen glass that is near black, even
    for bold lettering; on a lit button it is the button's colour. */
export function backgroundOf(gray, w, h, b) {
  const x0 = Math.max(0, Math.round(b.x0)), x1 = Math.min(w - 1, Math.round(b.x1)), y0 = Math.max(0, Math.round(b.y0)), y1 = Math.min(h - 1, Math.round(b.y1));
  const sx = Math.max(1, Math.round((x1 - x0) / 40)), sy = Math.max(1, Math.round((y1 - y0) / 12)), v = [];
  for (let y = y0; y <= y1; y += sy) for (let x = x0; x <= x1; x += sx) v.push(gray[y * w + x]);
  v.sort((a, b) => a - b);
  return v.length ? v[(v.length * 0.1) | 0] : 0;
}

/* labels of the display's own controls: never part of a message */
const CONTROLS = new Set(['ATC', 'FLIGHT', 'INFORMATION', 'COMPANY', 'REVIEW', 'MANAGER', 'NEW', 'MESSAGES', 'PRINT', 'RETURN', 'EXIT']);

/* Words of these displays that the reader tends to get wrong, and what it reads instead. */
const WORDS = ['ATIS', 'RWY', 'TWY', 'QNH', 'QFE', 'NOSIG', 'CAVOK', 'CLSD', 'CLRD', 'DEP', 'ARR', 'FREQ', 'KT', 'KTS', 'DEG', 'SQUAWK',
  'VIA', 'PDC', 'PAX', 'TTL', 'DOI', 'DOW', 'LIZFW', 'LITOW', 'LILAW', 'MACZFW', 'MACTOW', 'MACLAW', 'SEATROW', 'TRIM', 'PCT', 'POTABLE',
  'WATER', 'PLUS', 'SERVICE', 'WEIGHT', 'ADJUSTMENT', 'INDEX', 'ADD', 'PER', 'TRANSFERRED', 'DEPARTURES', 'DEPARTURE', 'CLEARANCE',
  'INTERFERENCE', 'CAUTION', 'POSSIBLE', 'GPS', 'TOWER', 'UNTIL', 'REMAIN', 'RIGHT', 'LEFT', 'WIND', 'USE', 'END', 'NEXT', 'OFF', 'LOADSHEET',
  'ACARS', 'DISPLAYED', 'ACCEPTED', 'SENT', 'RECEIVED', 'REJECTED', 'METAR', 'TAF', 'SIGMET', 'NOTAM', 'BKN', 'SCT', 'FEW', 'OVC', 'VIS',
  'VRB', 'TEMPO', 'BECMG', 'GUST', 'APCH', 'ILS', 'RNAV', 'RNP', 'VOR', 'DME', 'NDB', 'SID', 'STAR', 'FL', 'ALT', 'HDG', 'SPD', 'MACH',
  'CLIMB', 'DESCEND', 'MAINTAIN', 'CONTACT', 'EXPECT', 'ROGER', 'WILCO', 'UNABLE', 'STANDBY', 'AFFIRM', 'NEGATIVE', 'ZFW', 'TOW', 'LAW',
  'TOF', 'TIF', 'FUEL', 'CREW', 'CARGO', 'BAGGAGE', 'MAIL', 'TOTAL', 'TRAFFIC', 'LOAD', 'UNDERLOAD', 'BEFORE', 'LMC', 'EDNO', 'VERSION'];
const KNOWN = new Set(WORDS);
/* pairs of characters these displays' lettering makes easy to confuse */
const LOOKALIKE = { W: 'HMNAK', H: 'WN', M: 'WN', N: 'HMW', T: 'YI7', Y: 'TV', E: 'F', F: 'E', R: 'K', K: 'R', A: '4', '4': 'A', Q: 'O0', O: 'Q0D', D: 'O0', '0': 'OQD', C: '(G', G: 'C6', S: '5', '5': 'S', I: '1L', '1': 'IL', L: 'I1', B: '8', '8': 'B', Z: '2', '2': 'Z', U: 'V', V: 'U' };

/**
 * Put right a word the reader got slightly wrong: if swapping look-alike letters turns it into a known
 * display word, use that. Numbers, codes and unknown words are left alone.
 */
export function fixWord(word) {
  if (word.includes('/')) return word.split('/').map(fixWord).join('/');
  const m = word.match(/^([^A-Z0-9]*)([A-Z0-9(]+?)([^A-Z0-9]*)$/);
  if (!m) return word;
  const [, pre, core, post] = m;
  if (KNOWN.has(core) || core.length < 2) return word;
  /* an S in front of digits is a 5 (PDC S81 is PDC 581) */
  if (/^S\d{2,}$/.test(core)) return pre + '5' + core.slice(1) + post;
  /* a round letter among digits is a zero (1O16 is 1016), but codes like D129 or A21 keep their first letter */
  if (/^.[0-9OQ]+$/.test(core) && /[0-9]/.test(core) && /[OQ]/.test(core.slice(1))) return pre + core[0] + core.slice(1).replace(/[OQ]/g, '0') + post;
  let found = null;
  for (const k of KNOWN) {
    if (k.length !== core.length) continue;
    let diff = 0;
    for (let i = 0; i < k.length && diff < 2; i++) if (k[i] !== core[i]) diff += (LOOKALIKE[k[i]] || '').includes(core[i]) ? 1 : 2;
    if (diff === 1) { if (found) return word; found = k; }
  }
  /* long words: one letter too many or too few (SQUAKWK, TRANSFRRED) */
  if (!found && core.length >= 6 && /^[A-Z]+$/.test(core)) for (const k of KNOWN) if (k.length >= 6 && k.length !== core.length && nearly(core, k)) { if (found) return word; found = k; }
  /* a C often comes out as a bracket */
  if (!found && pre.endsWith('(') && KNOWN.has('C' + core)) return pre.slice(0, -1) + 'C' + core + post;
  return found ? pre + found + post : word;
}

/** Same word but for at most one letter changed, added or left out. */
export function nearly(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 3) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const tail = (x, y) => x.slice(i + (x.length >= y.length ? 1 : 0)) === y.slice(i + (y.length >= x.length ? 1 : 0));
  return tail(a, b);
}

/* the time at the start of a line, such as 2243z, often comes out as 22432 or 22437 */
const TIME = /^(\d{4})[Z27z]$/;

/* short words that are real on these displays, even when the reader is unsure of them */
const SHORT = new Set(['A', 'U', 'T', 'L', 'R', 'C', 'IN', 'ON', 'TO', 'OF', 'AT', 'BY', 'OR', 'NO', 'UP', 'DP', 'KT', 'FL', 'SI', 'ADD', 'PER', 'AND', 'FOR', 'THE']);

/**
 * The reader's words, line by line in the order of the bands from spreadLines (a sparse array: index = band),
 * with their boxes moved back from the spread picture to the source picture.
 */
export function wordsByBand(lines, bands) {
  const rows = [];
  for (const l of lines) for (const w of l.words || []) {
    if (!w.text || !w.text.trim() || !w.bbox) continue;
    const cy = (w.bbox.y0 + w.bbox.y1) / 2;
    let k = 0;
    for (let i = 0; i < bands.length; i++) if (bands[i].at <= cy) k = i;
    const b = bands[k], y0 = Math.max(b.y0, b.y0 + w.bbox.y0 - b.at), y1 = Math.min(b.y1, b.y0 + w.bbox.y1 - b.at);
    (rows[k] = rows[k] || []).push({ text: w.text, confidence: w.confidence, bbox: { x0: w.bbox.x0, x1: w.bbox.x1, y0, y1: Math.max(y0 + 1, y1) } });
  }
  for (const r of rows) if (r) r.sort((a, b) => a.bbox.x0 - b.bbox.x0);
  return rows;
}

/** How much a reading of a line is worth: letters read, weighted by how sure the reader was. */
const worth = ws => ws.reduce((s, w) => s + w.text.replace(/[^A-Z0-9]/g, '').length * Math.max(0.05, w.confidence / 100), 0);

/**
 * The lines of a message. readings: one or more readings of the same screen, each a list of lines of words
 * (index = line, from wordsByBand, so readings line up); for each line the better reading is kept.
 * Keeps what lies between the header (the line starting with the time, like 2243z) and the PRINT/RETURN row,
 * and drops words on lit buttons (bg(word) gives the brightness behind a word) and specks.
 * Returns arrays of words.
 */
export function messageLines(readings, bg = () => 0) {
  const words = readings.flatMap(r => r.flatMap(ws => ws || []));
  const hs = words.map(w => w.bbox.y1 - w.bbox.y0).sort((a, b) => a - b), mh = hs.length ? hs[hs.length >> 1] : 20;
  const ok = w => {
    const t = w.text.trim(), core = t.replace(/[^A-Z0-9]/g, ''), hgt = w.bbox.y1 - w.bbox.y0;
    if (!core) return false;
    if (hgt < mh * 0.55 || hgt > mh * 3) return false;
    if (bg(w) > 100) return false;
    if (w.confidence < 50 && core.length <= 3 && !SHORT.has(core) && !KNOWN.has(fixWord(core)) && !/^\d+$/.test(core)) return false;
    /* a long word the reader all but guessed, that is no display word and has no digits, is a smudge or glare */
    if (w.confidence < 25 && !/\d/.test(core) && !KNOWN.has(fixWord(core))) return false;
    return true;
  };
  const n = Math.max(0, ...readings.map(r => r.length));
  const known = w => { const c = fixWord(w.text.trim()).replace(/[^A-Z0-9]/g, ''); return KNOWN.has(c) || SHORT.has(c); };
  const overlap = (a, b) => Math.min(a.bbox.x1, b.bbox.x1) - Math.max(a.bbox.x0, b.bbox.x0) > 0.4 * Math.min(a.bbox.x1 - a.bbox.x0, b.bbox.x1 - b.bbox.x0);
  let rows = [];
  for (let i = 0; i < n; i++) {
    const versions = readings.map(r => (r[i] || []).filter(ok)).filter(ws => ws.length).sort((a, b) => worth(b) - worth(a));
    if (!versions.length) continue;
    const best = versions[0].slice();
    /* word by word, the other readings fill in: a known word for an unknown one, or a sure word where nothing was read */
    for (const other of versions.slice(1)) for (const w of other) {
      const at = best.findIndex(b => overlap(b, w));
      if (at < 0) { if (w.confidence >= 70) best.push(w); }
      else if (!known(best[at]) && known(w) && best[at].text.length === w.text.length) best[at] = w;
    }
    best.sort((a, b) => a.bbox.x0 - b.bbox.x0);
    rows.push(best);
  }
  /* a lone mark far from the rest of its line, that the reader was unsure of, is a speck on the glass */
  const cws = words.map(w => (w.bbox.x1 - w.bbox.x0) / Math.max(1, w.text.trim().length)).sort((a, b) => a - b), cw = cws.length ? cws[cws.length >> 1] : 10;
  rows = rows.map(ws => ws.filter((w, j) => {
    const len = w.text.replace(/[^A-Z0-9]/g, '').length;
    if (len > 2 || (len === 2 && w.confidence >= 60)) return true;
    const prev = ws[j - 1], next = ws[j + 1];
    const gap = Math.min(prev ? w.bbox.x0 - prev.bbox.x1 : Infinity, next ? next.bbox.x0 - w.bbox.x1 : Infinity);
    return gap < cw * (len === 1 ? 4 : 6) || ws.length === 1 && w.confidence >= 60;
  })).filter(ws => ws.length);
  /* the header starts with the time (2243z), which the reader sometimes gets a digit wrong in */
  const head = rows.findIndex(ws => /^\d{3,5}[zZ27]?$/.test(ws[0].text.trim()) && (ws.length > 1 || TIME.test(ws[0].text.trim())));
  /* everything above the header is the display's buttons; without a header, at least leave out their labels */
  if (head >= 0) rows = rows.slice(head);
  else rows = rows.map(ws => ws.filter(w => !isControl(w.text))).filter(ws => ws.length);
  const foot = rows.findIndex((ws, i) => i > 0 && ws.some(w => ['PRINT', 'RETURN', 'EXIT'].some(k => nearly(w.text.trim().replace(/[^A-Z]/g, ''), k))));
  if (foot > 0) rows = rows.slice(0, foot);
  rows.header = head >= 0;
  return rows;
}

/**
 * The message on the screen as text, laid out like the screen: one line of text per line on screen,
 * and columns kept apart with spaces (the display's lettering is evenly spaced).
 * rows: lines of words ({ text, bbox }), as messageLines gives them.
 */
export function layoutScreen(rows) {
  if (!rows.length) return '';
  const widths = rows.flat().map(w => (w.bbox.x1 - w.bbox.x0) / Math.max(1, w.text.trim().length)).sort((a, b) => a - b);
  const cw = widths.length ? widths[widths.length >> 1] : 10;
  const left = Math.min(...rows.map(r => r[0].bbox.x0));
  return rows.map((words, r) => {
    let s = '', end = null;
    /* the header (time, title, status) is spread across the whole screen: closer together, it fits a phone */
    const cap = r === 0 && /^\d{4}/.test(words[0].text.trim()) ? 3 : 6;
    const indent = Math.round((words[0].bbox.x0 - left) / cw);
    if (indent >= 6) s = ' '.repeat(indent);
    for (const [i, w] of words.entries()) {
      /* wide gaps (header, right-hand columns) are narrowed so lines fit a phone; columns still stand apart */
      if (end !== null) s += ' '.repeat(Math.min(cap, Math.max(1, Math.round((w.bbox.x0 - end) / cw))));
      const t = w.text.trim();
      s += i === 0 && TIME.test(t) ? t.slice(0, 4) + 'Z' : fixWord(t);
      end = w.bbox.x1;
    }
    return s.replace(/\s+$/, '');
  }).join('\n');
}

export const isControl = text => CONTROLS.has(text.replace(/[^A-Z]/g, ''));

/**
 * Lines on these displays sit close together, and the text reader then runs neighbouring lines into one.
 * Find the bands of lettering (rows with ink, in a dark-on-white picture) and copy them apart, with white between.
 * Returns { data, width, height, bands }, each band { y0, y1, at }: rows y0..y1 of the source were copied to row at.
 * Use sourceY() to bring positions in the spread picture back to the source.
 */
export function spreadLines(rgba, w, h) {
  /* columns dark nearly all the way down are the screen's frame or the panel beside it, not lettering */
  const col = new Uint32Array(w);
  for (let y = 0; y < h; y++) for (let x = 0, i = y * w * 4; x < w; x++, i += 4) if (rgba[i] < 110) col[x]++;
  const frame = Uint8Array.from(col, n => n > h * 0.8 ? 1 : 0);
  const ink = new Float32Array(h);
  for (let y = 0; y < h; y++) { let n = 0; for (let x = 0, i = y * w * 4; x < w; x++, i += 4) if (rgba[i] < 110 && !frame[x]) n++; ink[y] = n; }
  const on = Math.max(2, w * 0.004);
  let bands = [];
  for (let y = 0; y < h; y++) {
    if (ink[y] < on) continue;
    let e = y; while (e + 1 < h && ink[e + 1] >= on) e++;
    bands.push({ y0: y, y1: e + 1 }); y = e;
  }
  if (!bands.length) return { data: rgba, width: w, height: h, bands: [{ y0: 0, y1: h, at: 0 }] };
  /* rows almost empty compared with the rest of their band are where two lines meet */
  bands = bands.flatMap(b => {
    const rows = Array.from(ink.subarray(b.y0, b.y1)).sort((a, c) => a - c), typical = rows[rows.length >> 1], out = [];
    let y0 = b.y0;
    for (let y = b.y0 + 4; y < b.y1 - 4; y++) {
      if (ink[y] < typical * 0.2 && ink[y] <= ink[y - 1] && ink[y] <= ink[y + 1] && y - y0 >= 5) { out.push({ y0, y1: y }); y0 = y + 1; }
    }
    out.push({ y0, y1: b.y1 });
    return out;
  });
  const med = () => { const s = bands.map(b => b.y1 - b.y0).filter(v => v >= 6).sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 20; };
  /* the height of a line of text for telling two touching lines apart: the median weighted by ink, so slivers of the
     buttons and specks do not make every line look two lines tall */
  const lineHeight = () => {
    const s = bands.map(b => { let n = 0; for (let y = b.y0; y < b.y1; y++) n += ink[y]; return { h: b.y1 - b.y0, n }; }).filter(b => b.h >= 6).sort((a, b) => a.h - b.h);
    const total = s.reduce((t, b) => t + b.n, 0);
    let acc = 0; for (const b of s) { acc += b.n; if (acc * 2 >= total) return b.h; }
    return 20;
  };
  /* a band two lines tall (they touch where the picture is slightly tilted) is cut at its thinnest row */
  let m = lineHeight();
  for (let pass = 0; pass < 3; pass++) {
    const out = [];
    for (const b of bands) {
      if (b.y1 - b.y0 < m * 1.6) { out.push(b); continue; }
      let cut = -1, least = Infinity;
      for (let y = b.y0 + Math.round(m * 0.6); y < b.y1 - Math.round(m * 0.6); y++) if (ink[y] < least) { least = ink[y]; cut = y; }
      if (cut < 0) out.push(b); else out.push({ y0: b.y0, y1: cut }, { y0: cut, y1: b.y1 });
    }
    bands = out; m = lineHeight();
  }
  m = med();
  /* specks and the dots under a line belong to the nearest band */
  bands = bands.filter(b => b.y1 - b.y0 >= Math.max(3, m * 0.3));
  const pad = Math.max(2, Math.round(m * 0.15)), gap = Math.round(m * 0.8);
  let H = gap;
  for (const b of bands) { b.at = H; H += b.y1 - b.y0 + pad * 2 + gap; }
  const out = new Uint8ClampedArray(w * H * 4).fill(255);
  for (const b of bands) {
    const s0 = Math.max(0, b.y0 - pad), s1 = Math.min(h, b.y1 + pad);
    out.set(rgba.subarray(s0 * w * 4, s1 * w * 4), (b.at + (s0 - b.y0 + pad)) * w * 4);
    b.from = s0; b.to = s1; b.at += s0 - b.y0 + pad;
  }
  return { data: out, width: w, height: H, bands: bands.map(b => ({ y0: b.from, y1: b.to, at: b.at })) };
}

/** A row of the spread picture back in the source picture. */
export function sourceY(bands, y) {
  let best = bands[0];
  for (const b of bands) if (b.at <= y) best = b;
  return Math.min(best.y1, best.y0 + (y - best.at));
}

/* the characters these displays use; anything else the reader thinks it sees is a smudge */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./,-:+()%z ';
const SETTINGS = mode => ({ tessedit_pageseg_mode: String(mode), tessedit_char_whitelist: CHARS, preserve_interword_spaces: '1' });

/**
 * Read the message on a straightened display ({ data, width, height }, RGBA).
 * recognize(image, settings, label) runs the text reader on a picture and resolves to its blocks.
 * The picture is read twice, in two of the reader's layout modes, and the better reading of each line is kept.
 * Returns { text, rows, blocks, header, confidence }: blocks has every kept word with its position, in the reader's shape;
 * header says whether the message's header line was found; confidence is the reader's mean certainty (0-100) of the kept words.
 */
export async function readScreen(img, recognize) {
  const { width: w, height: h } = img;
  const prep = screenForReading(img.data, w, h), sp = spreadLines(prep, w, h);
  const readings = [];
  for (const [i, mode] of [4, 6].entries()) {
    const blocks = await recognize({ data: sp.data, width: sp.width, height: sp.height }, SETTINGS(mode), i ? 'Checking the text' : 'Reading the screen');
    const lines = [];
    for (const b of blocks || []) for (const p of b.paragraphs || []) for (const l of p.lines || []) lines.push(l);
    readings.push(wordsByBand(lines, sp.bands));
  }
  const g = toGray(img.data, w, h);
  const rows = messageLines(readings, wd => backgroundOf(g, w, h, wd.bbox));
  const kept = rows.flat(), confidence = kept.length ? kept.reduce((s, w) => s + w.confidence, 0) / kept.length : 0;
  return { text: layoutScreen(rows), rows, blocks: blocksOf(rows), header: !!rows.header, confidence };
}

/** Lines of words in the reader's shape (blocks → paragraphs → lines → words), for highlighting. */
export function blocksOf(rows) {
  return [{ paragraphs: [{ lines: rows.map(words => ({
    words,
    bbox: { x0: Math.min(...words.map(w => w.bbox.x0)), x1: Math.max(...words.map(w => w.bbox.x1)), y0: Math.min(...words.map(w => w.bbox.y0)), y1: Math.max(...words.map(w => w.bbox.y1)) },
  })) }] }];
}

/** The rows of words left in blocks (after keepWords), laid out like the screen. */
export function layoutBlocks(blocks) {
  const rows = [];
  for (const b of blocks || []) for (const p of b.paragraphs || []) for (const l of p.lines || []) if (l.words && l.words.length) rows.push(l.words);
  return layoutScreen(rows);
}
