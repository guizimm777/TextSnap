/* Choosing part of the scanned page: highlight words with a finger, or crop an area to read again. */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/**
 * The reader's words, grouped by printed line, in picture coordinates.
 * Every word gets an id: its position when blocks → paragraphs → lines → words are walked in order.
 * unit is the usual height of a line, used to size the finger's reach.
 */
export function wordLines(blocks) {
  const lines = [];
  let id = 0;
  for (const b of blocks || []) for (const p of b.paragraphs || []) for (const l of p.lines || []) {
    const words = [];
    for (const w of l.words || []) {
      const i = id++;
      if (w.text && w.text.trim() && w.bbox) words.push({ id: i, x0: w.bbox.x0, y0: w.bbox.y0, x1: w.bbox.x1, y1: w.bbox.y1 });
    }
    if (words.length) lines.push({
      words,
      x0: Math.min(...words.map(w => w.x0)), x1: Math.max(...words.map(w => w.x1)),
      y0: Math.min(...words.map(w => w.y0)), y1: Math.max(...words.map(w => w.y1)),
    });
  }
  const hs = lines.map(l => l.y1 - l.y0).sort((a, b) => a - b);
  return { lines, unit: Math.max(4, hs.length ? hs[hs.length >> 1] : 20) };
}

/** Points along a finger's path, no further apart than step. */
export function densify(pts, step) {
  if (pts.length < 2) return pts.slice();
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], n = Math.ceil(dist(a, b) / step);
    for (let k = 1; k <= n; k++) out.push({ x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n });
  }
  return out;
}

/**
 * Words under a finger's path. Each point of the path snaps to the nearest printed line within reach,
 * so a slightly crooked swipe still marks one line, and only the words it passes over.
 */
export function hitWords({ lines, unit }, pts) {
  const reach = unit * 0.9, pad = unit * 0.6, ids = new Set();
  for (const p of densify(pts, unit / 3)) {
    let best = null, bd = Infinity;
    for (const l of lines) {
      if (p.x < l.x0 - pad || p.x > l.x1 + pad) continue;
      const dy = p.y < l.y0 ? l.y0 - p.y : p.y > l.y1 ? p.y - l.y1 : 0;
      if (dy <= reach && dy < bd) { bd = dy; best = l; }
    }
    if (!best) continue;
    let word = null, wd = Infinity;
    for (const w of best.words) {
      const dx = p.x < w.x0 ? w.x0 - p.x : p.x > w.x1 ? p.x - w.x1 : 0;
      if (dx < wd) { wd = dx; word = w; }
    }
    if (word && wd <= pad) ids.add(word.id);
  }
  return [...ids];
}

/** The reader's blocks with only the chosen words (ids as in wordLines); empty lines and paragraphs are left out. */
export function keepWords(blocks, ids) {
  let id = 0;
  const out = [];
  for (const b of blocks || []) {
    const paragraphs = [];
    for (const p of b.paragraphs || []) {
      const lines = [];
      for (const l of p.lines || []) {
        const words = (l.words || []).filter(() => ids.has(id++));
        if (!words.length) continue;
        const bbox = { ...(l.bbox || {}) };
        if (words.every(w => w.bbox)) { bbox.x0 = Math.min(...words.map(w => w.bbox.x0)); bbox.x1 = Math.max(...words.map(w => w.bbox.x1)); }
        lines.push({ ...l, words, bbox });
      }
      if (lines.length) paragraphs.push({ ...p, lines });
    }
    if (paragraphs.length) out.push({ ...b, paragraphs });
  }
  return out;
}

/** What a touch at p grabs on the crop box r: a corner ('nw'…), an edge ('n'…), 'move' inside, or 'new' outside. */
export function cropHandle(r, p, tol) {
  const inX = p.x >= r.x0 - tol && p.x <= r.x1 + tol, inY = p.y >= r.y0 - tol && p.y <= r.y1 + tol;
  let h = '';
  if (inX && Math.abs(p.y - r.y0) <= tol) h += 'n'; else if (inX && Math.abs(p.y - r.y1) <= tol) h += 's';
  if (inY && Math.abs(p.x - r.x0) <= tol) h += 'w'; else if (inY && Math.abs(p.x - r.x1) <= tol) h += 'e';
  if (h) return h;
  return p.x > r.x0 && p.x < r.x1 && p.y > r.y0 && p.y < r.y1 ? 'move' : 'new';
}

/** The crop box r after dragging handle h by (dx, dy), kept inside a W × H picture and at least min wide and high. */
export function dragCrop(r, h, dx, dy, W, H, min) {
  let { x0, y0, x1, y1 } = r;
  if (h === 'move') {
    const w = x1 - x0, hh = y1 - y0;
    x0 = clamp(x0 + dx, 0, W - w); y0 = clamp(y0 + dy, 0, H - hh);
    return { x0, y0, x1: x0 + w, y1: y0 + hh };
  }
  if (h.includes('n')) y0 = clamp(y0 + dy, 0, y1 - min);
  if (h.includes('s')) y1 = clamp(y1 + dy, y0 + min, H);
  if (h.includes('w')) x0 = clamp(x0 + dx, 0, x1 - min);
  if (h.includes('e')) x1 = clamp(x1 + dx, x0 + min, W);
  return { x0, y0, x1, y1 };
}

/**
 * The picture on the "Choose text" screen, drawn on a canvas.
 * One finger highlights (mode 'mark') or moves the crop box (mode 'crop'); two fingers zoom and pan.
 * onChange() is called whenever the highlighted words or the crop box change.
 */
export function createPicker(canvas, onChange = () => {}) {
  const g = canvas.getContext('2d');
  let img = null, W = 1, H = 1, words = { lines: [], unit: 20 }, mode = 'mark';
  let sel = new Set(), history = [], crop = null;
  let cw = 1, ch = 1, dpr = 1, fit = 1, view = { s: 1, tx: 0, ty: 0 }, raf = 0;
  let stroke = null, drag = null, pinch = null, idle = true;
  const pointers = new Map();

  function layout() {
    const r = canvas.getBoundingClientRect();
    cw = Math.max(1, r.width); ch = Math.max(1, r.height); dpr = devicePixelRatio || 1;
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
    fit = Math.min(cw / W, ch / H);
    view = { s: fit, tx: (cw - W * fit) / 2, ty: (ch - H * fit) / 2 };
  }
  function clampView() {
    const w = W * view.s, h = H * view.s;
    view.tx = w <= cw ? (cw - w) / 2 : clamp(view.tx, cw - w, 0);
    view.ty = h <= ch ? (ch - h) / 2 : clamp(view.ty, ch - h, 0);
  }
  const toImg = p => ({ x: (p.x - view.tx) / view.s, y: (p.y - view.ty) / view.s });
  const local = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const redraw = () => { if (!raf) raf = requestAnimationFrame(draw); };

  function draw() {
    raf = 0;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#000'; g.fillRect(0, 0, canvas.width, canvas.height);
    if (!img) return;
    g.setTransform(dpr * view.s, 0, 0, dpr * view.s, dpr * view.tx, dpr * view.ty);
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, W, H);
    const px = 1 / view.s;
    if (mode === 'mark') {
      const pad = words.unit * 0.15;
      g.fillStyle = 'rgba(255, 196, 0, .45)';
      for (const l of words.lines) for (const w of l.words) if (sel.has(w.id)) g.fillRect(w.x0 - pad, w.y0 - pad, w.x1 - w.x0 + pad * 2, w.y1 - w.y0 + pad * 2);
      if (stroke && stroke.pts.length) {
        g.strokeStyle = 'rgba(255, 196, 0, .35)'; g.lineWidth = Math.max(words.unit * 1.1, 14 * px);
        g.lineCap = g.lineJoin = 'round';
        g.beginPath(); stroke.pts.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y));
        if (stroke.pts.length === 1) g.lineTo(stroke.pts[0].x + 0.1, stroke.pts[0].y);
        g.stroke();
      }
    } else if (crop) {
      const { x0, y0, x1, y1 } = crop;
      g.fillStyle = 'rgba(0, 0, 0, .55)';
      g.beginPath(); g.rect(0, 0, W, H); g.rect(x0, y0, x1 - x0, y1 - y0); g.fill('evenodd');
      g.strokeStyle = '#fff'; g.lineWidth = 3 * px; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
      for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) {
        g.beginPath(); g.arc(x, y, 11 * px, 0, Math.PI * 2);
        g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3 * px; g.strokeStyle = '#1240e0'; g.stroke();
      }
    }
  }

  function startPinch() {
    const [a, b] = [...pointers.values()], m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    pinch = { d: Math.max(1, dist(a, b)), s: view.s, at: toImg(m) };
  }
  function movePinch() {
    const [a, b] = [...pointers.values()], m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    view.s = clamp(pinch.s * dist(a, b) / pinch.d, fit, fit * 10);
    view.tx = m.x - pinch.at.x * view.s; view.ty = m.y - pinch.at.y * view.s;
    clampView(); redraw();
  }

  function finishStroke() {
    const ids = hitWords(words, stroke.pts);
    const tap = !stroke.moved;
    stroke = null;
    if (!ids.length) { redraw(); return; }
    if (tap && ids.every(i => sel.has(i))) { ids.forEach(i => sel.delete(i)); history.push({ removed: ids }); }
    else {
      const added = ids.filter(i => !sel.has(i));
      if (added.length) { added.forEach(i => sel.add(i)); history.push({ added }); }
    }
    redraw(); onChange();
  }

  canvas.addEventListener('pointerdown', e => {
    if (!img) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    pointers.set(e.pointerId, local(e));
    if (pointers.size === 2) {
      /* a second finger means zoom: forget what the first finger started */
      if (drag) crop = drag.r0;
      stroke = drag = null; idle = false; startPinch(); redraw(); return;
    }
    if (pointers.size > 2 || !idle) return;
    const p = local(e), q = toImg(p);
    if (mode === 'mark') stroke = { pts: [q], start: p, moved: false };
    else drag = { h: cropHandle(crop, q, 26 / view.s), start: q, r0: { ...crop } };
    redraw();
  });
  canvas.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    const p = local(e);
    pointers.set(e.pointerId, p);
    if (pinch) { if (pointers.size >= 2) movePinch(); return; }
    const q = toImg(p);
    if (stroke) { stroke.pts.push(q); if (dist(p, stroke.start) > 8) stroke.moved = true; redraw(); }
    else if (drag) {
      const min = 40 / view.s;
      if (drag.h === 'new') {
        const a = drag.start, b = { x: clamp(q.x, 0, W), y: clamp(q.y, 0, H) };
        crop = { x0: Math.min(a.x, b.x), y0: Math.min(a.y, b.y), x1: Math.max(a.x, b.x), y1: Math.max(a.y, b.y) };
      } else crop = dragCrop(drag.r0, drag.h, q.x - drag.start.x, q.y - drag.start.y, W, H, min);
      redraw();
    }
  });
  const up = e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pinch) { if (pointers.size < 2) pinch = null; if (!pointers.size) idle = true; return; }
    if (!pointers.size) idle = true;
    if (stroke) { if (e.type === 'pointercancel') { stroke = null; redraw(); } else finishStroke(); }
    if (drag) {
      const r = crop, min = 40 / view.s;
      if (e.type === 'pointercancel' || r.x1 - r.x0 < min || r.y1 - r.y0 < min) crop = drag.r0;
      drag = null; redraw(); onChange();
    }
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => {
    if (!img) return;
    e.preventDefault();
    const p = local(e), at = toImg(p);
    view.s = clamp(view.s * Math.exp(-e.deltaY * 0.002), fit, fit * 10);
    view.tx = p.x - at.x * view.s; view.ty = p.y - at.y * view.s;
    clampView(); redraw();
  }, { passive: false });

  return {
    /** Show a picture (an <img>, already loaded) and the reader's blocks for it. */
    open(image, blocks) {
      if (img !== image || W !== image.naturalWidth || H !== image.naturalHeight) {
        img = image; W = image.naturalWidth || 1; H = image.naturalHeight || 1;
      }
      words = wordLines(blocks);
      if (!crop) crop = { x0: 0, y0: 0, x1: W, y1: H };
      layout(); redraw();
    },
    /** Forget highlights and crop, for a new scan. */
    reset() { img = null; sel = new Set(); history = []; crop = null; stroke = drag = pinch = null; pointers.clear(); idle = true; },
    resize() { if (img) { layout(); redraw(); } },
    setMode(m) { mode = m; stroke = drag = null; redraw(); },
    undo() {
      const h = history.pop();
      if (!h) return;
      if (h.added) h.added.forEach(i => sel.delete(i)); else h.removed.forEach(i => sel.add(i));
      redraw(); onChange();
    },
    clear() { if (sel.size) { history.push({ removed: [...sel] }); sel = new Set(); redraw(); onChange(); } },
    wholePicture() { crop = { x0: 0, y0: 0, x1: W, y1: H }; redraw(); onChange(); },
    get selected() { return sel; },
    get canUndo() { return history.length > 0; },
    get crop() { return crop; },
    get hasWords() { return words.lines.length > 0; },
    get size() { return { W, H }; },
  };
}
