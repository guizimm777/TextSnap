/* Turn the text reader's result into plain text that keeps paragraphs and reading order. */

const hasLetters = s => /[\p{L}\p{N}]/u.test(s);
/* marks that are almost always page edges, folds or specks rather than print */
const stray = s => /^[|¦_~=^\\/\[\]{}<>«»]+$/.test(s);

/** One line of words, without specks and smudges the reader was unsure about. */
function lineOf(line) {
  const all = (line.words || []).filter(w => w.text && w.text.trim());
  if (!all.length) return null;
  const words = all.filter(w => hasLetters(w.text) ? w.confidence >= 30 : w.confidence >= 70 && !stray(w.text.trim()));
  if (!words.length) return null;
  const mean = all.reduce((s, w) => s + w.confidence, 0) / all.length;
  if (mean < 45 && words.length < all.length * 0.6) return null;
  const text = words.map(w => w.text.trim()).join(' ');
  if (text.length < 2 && mean < 80) return null;
  return { text, x0: line.bbox.x0, x1: line.bbox.x1 };
}

/**
 * blocks: the reader's blocks, each with paragraphs, each with lines, each with words and a bbox.
 * Lines that were wrapped to fit the page are joined back together; short lines
 * (lists, receipts, addresses) stay on their own; paragraphs are separated by a blank line.
 */
export function assemble(blocks) {
  const paras = [];
  for (const b of blocks || []) for (const p of b.paragraphs || []) {
    const lines = (p.lines || []).map(lineOf).filter(Boolean);
    if (lines.length) paras.push(lines);
  }
  const widest = Math.max(1, ...paras.flat().map(l => l.x1 - l.x0));
  return paras.map(lines => lines.reduce((text, l, i) => {
    if (!i) return l.text;
    const prev = lines[i - 1];
    const wrapped = prev.x1 - prev.x0 >= widest * 0.75 && !/\d$/.test(prev.text) && !/^[\d•·\-–*]/.test(l.text);
    if (!wrapped) return text + '\n' + l.text;
    if (/\p{L}-$/u.test(text) && /^\p{Ll}/u.test(l.text)) return text.slice(0, -1) + l.text;
    return text + ' ' + l.text;
  }, '')).join('\n\n');
}

/** Mean confidence of the words the reader found, 0 to 100. */
export function confidence(blocks) {
  const c = [];
  for (const b of blocks || []) for (const p of b.paragraphs || []) for (const l of p.lines || []) for (const w of l.words || []) c.push(w.confidence);
  return c.length ? c.reduce((a, b) => a + b, 0) / c.length : 0;
}
