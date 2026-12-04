/* Image work for TextSnap: find the page in a camera frame, straighten it,
   tell whether it holds text, and clean it up for the text reader.
   Everything works on plain pixel arrays, so it can be tested without a camera. */

/** RGBA pixels to one brightness value per pixel. */
export function toGray(rgba, w, h) {
  const g = new Uint8ClampedArray(w * h);
  for (let i = 0, j = 0; i < g.length; i++, j += 4) g[i] = (rgba[j] * 77 + rgba[j + 1] * 150 + rgba[j + 2] * 29) >> 8;
  return g;
}

/** 3x3 box blur. */
export function blur(g, w, h) {
  const t = new Uint16Array(w * h), o = new Uint8ClampedArray(w * h);
  for (let y = 0; y < h; y++) {
    const r = y * w;
    for (let x = 0; x < w; x++) t[r + x] = g[r + (x > 0 ? x - 1 : x)] + g[r + x] + g[r + (x < w - 1 ? x + 1 : x)];
  }
  for (let y = 0; y < h; y++) {
    const a = (y > 0 ? y - 1 : y) * w, r = y * w, b = (y < h - 1 ? y + 1 : y) * w;
    for (let x = 0; x < w; x++) o[r + x] = (t[a + x] + t[r + x] + t[b + x]) / 9;
  }
  return o;
}

/** Brightness that best splits the picture into dark and light (Otsu's method). */
export function otsu(g) {
  const hist = new Float64Array(256);
  for (let i = 0; i < g.length; i++) hist[g[i]]++;
  let sum = 0;
  for (let i = 0; i < 256; i++) sum += i * hist[i];
  let sumB = 0, wB = 0, best = 0, t = 127;
  for (let i = 0; i < 256; i++) {
    wB += hist[i]; if (!wB) continue;
    const wF = g.length - wB; if (!wF) break;
    sumB += i * hist[i];
    const d = sumB / wB - (sum - sumB) / wF, between = wB * wF * d * d;
    if (between > best) { best = between; t = i; }
  }
  return t;
}

export const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a.x * b.y - b.x * a.y; } return Math.abs(s) / 2; };

export function convexHull(pts) {
  const p = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
  if (p.length < 3) return p;
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo = [], hi = [];
  for (const q of p) { while (lo.length > 1 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (hi.length > 1 && cross(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return lo.slice(0, -1).concat(hi.slice(0, -1));
}

/** Simplify a convex outline to four corners by repeatedly dropping the corner that matters least. */
export function toQuad(hull) {
  const p = hull.slice();
  const tri = (a, b, c) => Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)) / 2;
  while (p.length > 4) {
    let k = 0, least = Infinity;
    for (let i = 0; i < p.length; i++) {
      const s = tri(p[(i + p.length - 1) % p.length], p[i], p[(i + 1) % p.length]);
      if (s < least) { least = s; k = i; }
    }
    p.splice(k, 1);
  }
  return p;
}

/** Order corners as top-left, top-right, bottom-right, bottom-left. */
export function orderCorners(q) {
  const cx = q.reduce((s, p) => s + p.x, 0) / q.length, cy = q.reduce((s, p) => s + p.y, 0) / q.length;
  const s = q.slice().sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));
  let first = 0;
  s.forEach((p, i) => { if (p.x + p.y < s[first].x + s[first].y) first = i; });
  return s.slice(first).concat(s.slice(0, first));
}

/**
 * Look for a sheet of paper: the largest bright, four-sided area that stands out from its surroundings.
 * Returns { status, quad, areaFrac }. status is one of:
 *   'none'  no page found
 *   'cut'   a page is there but part of it (a corner or an edge) is outside the frame
 *   'small' the whole page is visible but it is too far away
 *   'ok'    the whole page is visible
 */
export function findPage(gray, w, h) {
  const b = blur(blur(gray, w, h), w, h), n = w * h, t = otsu(b);
  const label = new Int32Array(n), stack = new Int32Array(n), count = [0], edge = [0];
  let id = 0;
  for (let s = 0; s < n; s++) {
    if (label[s] || b[s] <= t) continue;
    id++; let sp = 0, c = 0, e = 0;
    label[s] = id; stack[sp++] = s;
    while (sp) {
      const k = stack[--sp], x = k % w, y = (k - x) / w; c++;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) e++;
      if (x > 0 && !label[k - 1] && b[k - 1] > t) { label[k - 1] = id; stack[sp++] = k - 1; }
      if (x < w - 1 && !label[k + 1] && b[k + 1] > t) { label[k + 1] = id; stack[sp++] = k + 1; }
      if (y > 0 && !label[k - w] && b[k - w] > t) { label[k - w] = id; stack[sp++] = k - w; }
      if (y < h - 1 && !label[k + w] && b[k + w] > t) { label[k + w] = id; stack[sp++] = k + w; }
    }
    count.push(c); edge.push(e);
  }
  let best = 0;
  for (let i = 1; i <= id; i++) if (count[i] > count[best]) best = i;
  if (!best || count[best] < n * 0.04) return { status: 'none' };

  /* outline of the page, row by row; text on the page leaves holes that the row spans ignore */
  const pts = [], edgePts = [], colLo = new Int32Array(w).fill(h), colHi = new Int32Array(w).fill(-1);
  let filled = 0, inSum = 0, inN = 0, outSum = 0, outN = 0;
  for (let y = 0; y < h; y++) {
    let lo = -1, hi = -1;
    for (let x = 0, k = y * w; x < w; x++, k++) {
      if (label[k] === best) {
        if (lo < 0) lo = x; hi = x; inSum += b[k]; inN++;
        if (y < colLo[x]) colLo[x] = y; colHi[x] = y;
      } else { outSum += b[k]; outN++; }
    }
    if (lo >= 0) {
      pts.push({ x: lo, y }, { x: hi + 1, y }, { x: lo, y: y + 1 }, { x: hi + 1, y: y + 1 }); filled += hi - lo + 1;
      edgePts.push({ x: lo, y: y + 0.5 }, { x: hi + 1, y: y + 0.5 });
    }
  }
  for (let x = 0; x < w; x++) if (colHi[x] >= 0) edgePts.push({ x: x + 0.5, y: colLo[x] }, { x: x + 0.5, y: colHi[x] + 1 });
  const hull = convexHull(pts), hullArea = area(hull);
  if (!hullArea || filled / hullArea < 0.85) return { status: 'none' };
  const quad = refine(orderCorners(toQuad(hull)), edgePts), qa = area(quad);
  if (qa / hullArea < 0.9) return { status: 'none' };
  if (outN && inSum / inN - outSum / outN < 25) return { status: 'none' };

  const areaFrac = qa / n, m = Math.max(2, Math.min(w, h) * 0.015);
  const touching = edge[best] > (w + h) * 0.02 || quad.some(p => p.x < m || p.y < m || p.x > w - m || p.y > h - m);
  return { status: touching ? 'cut' : areaFrac < 0.18 ? 'small' : 'ok', quad, areaFrac };
}

/** Sharpen rough corners: fit a straight line along each side of the page and meet the lines. */
export function refine(q, pts) {
  const lines = [];
  for (let i = 0; i < 4; i++) {
    const a = q[i], b = q[(i + 1) % 4], len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len < 8) return q;
    const dx = (b.x - a.x) / len, dy = (b.y - a.y) / len, tol = Math.max(3, len * 0.03);
    let n = 0, mx = 0, my = 0;
    const near = pts.filter(p => {
      const t = (p.x - a.x) * dx + (p.y - a.y) * dy, d = Math.abs((p.x - a.x) * dy - (p.y - a.y) * dx);
      return d < tol && t > len * 0.1 && t < len * 0.9;
    });
    if (near.length < 5) return q;
    for (const p of near) { mx += p.x; my += p.y; n++; }
    mx /= n; my /= n;
    let sxx = 0, sxy = 0, syy = 0;
    for (const p of near) { const u = p.x - mx, v = p.y - my; sxx += u * u; sxy += u * v; syy += v * v; }
    const th = 0.5 * Math.atan2(2 * sxy, sxx - syy);
    lines.push({ x: mx, y: my, dx: Math.cos(th), dy: Math.sin(th) });
  }
  const out = [];
  for (let i = 0; i < 4; i++) {
    const l1 = lines[(i + 3) % 4], l2 = lines[i], det = l1.dx * l2.dy - l1.dy * l2.dx;
    if (Math.abs(det) < 1e-3) return q;
    const t = ((l2.x - l1.x) * l2.dy - (l2.y - l1.y) * l2.dx) / det, p = { x: l1.x + t * l1.dx, y: l1.y + t * l1.dy };
    if (Math.hypot(p.x - q[i].x, p.y - q[i].y) > 0.1 * Math.hypot(q[(i + 1) % 4].x - q[i].x, q[(i + 1) % 4].y - q[i].y) + 4) return q;
    out.push(p);
  }
  return out;
}

/** Projective transform taking the rectangle (0,0)-(W,H) onto the four corners q (tl, tr, br, bl). */
export function homography(q, W, H) {
  const src = [[0, 0], [W, 0], [W, H], [0, H]], A = [], B = [];
  for (let i = 0; i < 4; i++) {
    const [u, v] = src[i], { x, y } = q[i];
    A.push([u, v, 1, 0, 0, 0, -u * x, -v * x]); B.push(x);
    A.push([0, 0, 0, u, v, 1, -u * y, -v * y]); B.push(y);
  }
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]]; [B[c], B[p]] = [B[p], B[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k];
      B[r] -= f * B[c];
    }
  }
  return B.map((v, i) => v / A[i][i]);
}

export function project(m, u, v) {
  const d = m[6] * u + m[7] * v + 1;
  return { x: (m[0] * u + m[1] * v + m[2]) / d, y: (m[3] * u + m[4] * v + m[5]) / d };
}

/** Size of the straightened page, at most maxSide pixels on its long side. */
export function pageSize(q, maxSide) {
  const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  let W = Math.max(d(q[0], q[1]), d(q[3], q[2])), H = Math.max(d(q[0], q[3]), d(q[1], q[2]));
  const s = Math.min(1, maxSide / Math.max(W, H));
  return { w: Math.max(1, Math.round(W * s)), h: Math.max(1, Math.round(H * s)) };
}

/** Cut the page out of an RGBA image and correct its perspective (bilinear sampling). */
export function warp(src, sw, sh, q, maxSide) {
  const { w, h } = pageSize(q, maxSide), m = homography(q, w, h), out = new Uint8ClampedArray(w * h * 4);
  for (let v = 0, o = 0; v < h; v++) {
    for (let u = 0; u < w; u++, o += 4) {
      const p = project(m, u + 0.5, v + 0.5);
      const x = Math.min(sw - 1.001, Math.max(0, p.x - 0.5)), y = Math.min(sh - 1.001, Math.max(0, p.y - 0.5));
      const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = (y0 * sw + x0) * 4, j = i + sw * 4;
      for (let c = 0; c < 3; c++) {
        out[o + c] = (src[i + c] * (1 - fx) + src[i + 4 + c] * fx) * (1 - fy) + (src[j + c] * (1 - fx) + src[j + 4 + c] * fx) * fy;
      }
      out[o + 3] = 255;
    }
  }
  return { data: out, width: w, height: h };
}

/** Lines of lettering: rows of small dark marks of similar height, side by side. Returns their boxes. */
export function textLines(gray, W, H) {
  const sum = new Float64Array((W + 1) * (H + 1));
  for (let y = 0; y < H; y++) for (let x = 0, row = 0; x < W; x++) { row += gray[y * W + x]; sum[(y + 1) * (W + 1) + x + 1] = sum[y * (W + 1) + x + 1] + row; }
  const ink = new Uint8Array(W * H), R = 14;
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
    const a = Math.max(0, x - R), b = Math.min(W, x + R + 1), t = Math.max(0, y - R), u = Math.min(H, y + R + 1);
    const m = (sum[u * (W + 1) + b] - sum[t * (W + 1) + b] - sum[u * (W + 1) + a] + sum[t * (W + 1) + a]) / ((b - a) * (u - t));
    if (gray[i] < m * 0.84 && m - gray[i] > 14) ink[i] = 1;
  }
  const marks = [], stack = [];
  for (let i = 0; i < ink.length; i++) {
    if (!ink[i]) continue;
    let x0 = W, y0 = H, x1 = 0, y1 = 0, n = 0; ink[i] = 0; stack.push(i);
    while (stack.length) {
      const k = stack.pop(), x = k % W, y = (k - x) / W; n++;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const X = x + dx, Y = y + dy, j = Y * W + X;
        if (X >= 0 && X < W && Y >= 0 && Y < H && ink[j]) { ink[j] = 0; stack.push(j); }
      }
    }
    const w = x1 - x0 + 1, h = y1 - y0 + 1, fill = n / (w * h);
    if (h >= 5 && h <= Math.max(60, H * 0.12) && w <= h * 16 && fill > 0.12 && (fill < 0.92 || w < h * 0.45)) marks.push({ x0, y0, x1: x1 + 1, y1: y1 + 1, h });
  }
  marks.sort((a, b) => a.x0 - b.x0);
  const lines = [];
  for (const m of marks) {
    const l = lines.find(l => {
      const e = l.last, over = Math.min(e.y1, m.y1) - Math.max(e.y0, m.y0);
      return over > 0.5 * Math.min(e.h, m.h) && m.h < e.h * 2.3 && e.h < m.h * 2.3 && m.x0 - l.x1 < 2 * Math.max(e.h, m.h);
    });
    if (l) { l.x1 = Math.max(l.x1, m.x1); l.y0 = Math.min(l.y0, m.y0); l.y1 = Math.max(l.y1, m.y1); l.n++; l.sum += m.h; l.last = m; }
    else lines.push({ x0: m.x0, y0: m.y0, x1: m.x1, y1: m.y1, n: 1, sum: m.h, last: m });
  }
  return lines.filter(l => { const h = l.sum / l.n; return l.n >= 3 && l.x1 - l.x0 > h * 2.2 && l.y1 - l.y0 < h * 2.6 + (l.x1 - l.x0) * 0.18; })
    .map(({ x0, y0, x1, y1 }) => ({ x0, y0, x1, y1 }));
}

/**
 * Even out lighting for the text reader: divide each pixel by the brightness of the paper around it,
 * so shadows and uneven light fade away, then stretch the contrast. Returns grey RGBA pixels.
 */
export function evenLight(rgba, w, h) {
  const g = toGray(rgba, w, h), B = Math.max(8, Math.round(Math.max(w, h) / 60)), nx = Math.ceil(w / B), ny = Math.ceil(h / B);
  const top = new Float32Array(nx * ny), bg = new Float32Array(nx * ny);
  /* paper brightness per tile: a high percentile, so text does not darken it */
  const hist = new Uint32Array(256);
  for (let ty = 0; ty < ny; ty++) for (let tx = 0; tx < nx; tx++) {
    hist.fill(0); let n = 0;
    for (let y = ty * B; y < Math.min(h, ty * B + B); y++) for (let x = tx * B; x < Math.min(w, tx * B + B); x++) { hist[g[y * w + x]]++; n++; }
    let k = 255, s = 0; while (k > 0 && s + hist[k] < n * 0.1) s += hist[k--];
    top[ty * nx + tx] = k;
  }
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    let s = 0, c = 0;
    for (let j = Math.max(0, y - 2); j <= Math.min(ny - 1, y + 2); j++) for (let i = Math.max(0, x - 2); i <= Math.min(nx - 1, x + 2); i++) { s += top[j * nx + i]; c++; }
    bg[y * nx + x] = Math.max(40, Math.max(top[y * nx + x], s / c));
  }
  const out = new Uint8ClampedArray(w * h * 4);
  for (let y = 0, i = 0; y < h; y++) {
    const fy = Math.min(ny - 1, Math.max(0, y / B - 0.5)), y0 = fy | 0, y1 = Math.min(ny - 1, y0 + 1), ty = fy - y0;
    for (let x = 0; x < w; x++, i++) {
      const fx = Math.min(nx - 1, Math.max(0, x / B - 0.5)), x0 = fx | 0, x1 = Math.min(nx - 1, x0 + 1), tx = fx - x0;
      const p = (bg[y0 * nx + x0] * (1 - tx) + bg[y0 * nx + x1] * tx) * (1 - ty) + (bg[y1 * nx + x0] * (1 - tx) + bg[y1 * nx + x1] * tx) * ty;
      const v = Math.min(255, Math.max(0, (g[i] / p - 0.2) / 0.75 * 255));
      out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = v; out[i * 4 + 3] = 255;
    }
  }
  return out;
}
