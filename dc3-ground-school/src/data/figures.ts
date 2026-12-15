import raw from './figures.json';
import type { SourceRef } from '../types';

/** One real picture from a GTM page. The image itself is extracted locally (npm run figures) and never committed. */
export interface ManualImage {
  id: string;
  pdf: string;
  page: number; // 1-based PDF page
  rect: [number, number, number, number]; // clip in PDF points
  kind: 'photo' | 'diagram';
  caption: string;
}

export const FIGURES: Record<string, ManualImage> = Object.fromEntries(
  Object.entries(raw as unknown as Record<string, Omit<ManualImage, 'id'>>).map(([id, v]) => [id, { id, ...v }]),
);

/** GTM PDFs are numbered "<chapter>.<pdf page>", e.g. GTM-06 page 4 is printed GTM 6.4. */
export function imageRef(img: ManualImage): SourceRef {
  const doc = img.pdf.slice(0, 6);
  return { doc, page: `${parseInt(doc.slice(4), 10)}.${img.page}`, figure: img.caption };
}

export const figureUrl = (id: string) => `figures/${id}.jpg`;
