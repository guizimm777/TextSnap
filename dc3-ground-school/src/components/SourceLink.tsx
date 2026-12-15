import { useEffect, useState } from 'react';
import { driveUrl, localUrl, pdfIndex, sourceById } from '../data/sources';
import type { SourceRef } from '../types';

// Is a local copy of the manual available in public/sources/? Checked once per file.
const localCache = new Map<string, Promise<boolean>>();
function hasLocal(file: string): Promise<boolean> {
  let p = localCache.get(file);
  if (!p) {
    p = fetch(localUrl({ file } as any, null), { method: 'HEAD' })
      .then((r) => r.ok && (r.headers.get('content-type') ?? '').includes('pdf'))
      .catch(() => false);
    localCache.set(file, p);
  }
  return p;
}

export function refLabel(r: SourceRef) {
  const d = sourceById(r.doc);
  const idx = d ? pdfIndex(d, r.page) : null;
  const printed = d?.pageMap.kind === 'chapter' ? `GTM ${r.page}` : `${r.doc} p. ${r.page}`;
  return { printed, idx, doc: d };
}

export default function SourceLink({ r, compact }: { r: SourceRef; compact?: boolean }) {
  const { printed, idx, doc } = refLabel(r);
  const [local, setLocal] = useState(false);
  useEffect(() => {
    if (doc) hasLocal(doc.file).then(setLocal);
  }, [doc]);
  if (!doc) return <span className="src bad">Unknown source {r.doc}</span>;
  const url = local ? localUrl(doc, idx) : driveUrl(doc) ?? '#';
  const detail = [r.section, r.figure && `fig. “${r.figure}”`].filter(Boolean).join(' · ');
  const pageNote = idx != null && String(idx) !== r.page ? ` (PDF p. ${idx})` : '';
  return (
    <a
      className="src"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-src-doc={r.doc}
      data-src-page={r.page}
      data-pdf-page={idx ?? ''}
      title={local ? `Opens the local copy at PDF page ${idx}` : `Opens ${doc.file} in Google Drive; go to printed page ${r.page}${pageNote}`}
    >
      <span className="src-page">{printed}{pageNote}</span>
      {!compact && detail && <span className="src-detail"> · {detail}</span>}
      {!local && !compact && <span className="src-where"> · Google Drive</span>}
    </a>
  );
}

export function SourceList({ refs }: { refs: SourceRef[] }) {
  const uniq = refs.filter((r, i) => refs.findIndex((x) => x.doc === r.doc && x.page === r.page && x.section === r.section && x.figure === r.figure) === i);
  return (
    <div className="sources">
      <span className="sources-h">Source</span>
      {uniq.map((r, i) => <SourceLink key={i} r={r} />)}
    </div>
  );
}
