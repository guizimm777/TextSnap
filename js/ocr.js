/* The text reader (Tesseract), loaded from files that ship with the app so it works offline. */
import { assemble, confidence } from './text.js';

let worker = null, workerLang = null, starting = null, onProgress = null;

async function getWorker(lang) {
  if (worker && workerLang === lang) return worker;
  if (starting) { await starting.catch(() => {}); if (worker && workerLang === lang) return worker; }
  starting = (async () => {
    if (worker) { await worker.terminate(); worker = null; }
    if (!window.Tesseract) throw new Error('The text reader did not load. Close and reopen the app.');
    const w = await window.Tesseract.createWorker(lang, 1, {
      workerPath: new URL('../vendor/tesseract/worker.min.js', import.meta.url).href,
      corePath: new URL('../vendor/core/', import.meta.url).href,
      langPath: new URL('../vendor/lang/', import.meta.url).href,
      workerBlobURL: false,
      cacheMethod: 'none',
      gzip: true,
      logger: m => onProgress && onProgress(m),
    });
    await w.setParameters({ user_defined_dpi: '300' });
    worker = w; workerLang = lang;
  })();
  try { await starting; } finally { starting = null; }
  return worker;
}

/** Load the reader ahead of time so the first scan is quicker. */
export function warmUp(lang) { return getWorker(lang).catch(() => {}); }

/* settings for printed pages, as the reader has them by default: one block of text, any character */
const PAGE = { tessedit_pageseg_mode: '6', tessedit_char_whitelist: '', preserve_interword_spaces: '0' };

/**
 * Run the reader on a canvas with the given settings. Returns the reader's blocks (paragraphs, lines, words, positions).
 * progress(fraction, label) is called while it works.
 */
export async function recognize(canvas, lang, params, progress, label = 'Reading text') {
  onProgress = m => {
    const reading = /recogniz/.test(m.status);
    progress && progress(reading ? m.progress || 0 : 0, reading ? label : 'Getting ready');
  };
  try {
    const w = await getWorker(lang);
    await w.setParameters({ ...PAGE, ...params });
    const { data } = await w.recognize(canvas, {}, { blocks: true, text: true });
    return data.blocks || [];
  } finally { onProgress = null; }
}

/**
 * Read the text in a canvas. progress(fraction, label) is called while it works.
 * Returns { text, confidence, blocks }: blocks keep each word's position, for highlighting.
 */
export async function readText(canvas, lang, progress) {
  const blocks = await recognize(canvas, lang, {}, progress);
  return { text: assemble(blocks).trim(), confidence: confidence(blocks), blocks };
}
