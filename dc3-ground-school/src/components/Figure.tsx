import { useState } from 'react';
import type { Figure as F, ManualFigure, SchematicFigure } from '../types';
import { FIGURES, figureUrl, imageRef, type ManualImage } from '../data/figures';
import { DRAWINGS } from './drawings';
import SourceLink from './SourceLink';

export default function Figure({ f }: { f: F }) {
  if (f.kind === 'manual-figure') {
    const imgs = (f.images ?? []).map((id) => FIGURES[id]).filter(Boolean);
    if (imgs.length) return <ManualPictures key={f.id} f={f} imgs={imgs} />;
    return <MissingFigure f={f} />;
  }
  return <Schematic f={f} />;
}

/** Real GTM pictures for a page (data/pagePhotos.ts). */
export function PagePhotos({ pageId, ids }: { pageId: string; ids: string[] }) {
  const imgs = ids.map((id) => FIGURES[id]).filter(Boolean);
  if (!imgs.length) return null;
  const f: ManualFigure = { kind: 'manual-figure', id: `photos-${pageId}`, caption: imgs.map((i) => i.caption).join('; '), source: imageRef(imgs[0]), status: 'extracted' };
  return <ManualPictures key={pageId} f={f} imgs={imgs} />;
}

function MissingFigure({ f, notExtracted }: { f: ManualFigure; notExtracted?: boolean }) {
  return (
    <div className="mfig" data-missing-asset={f.id}>
      <div className="mfig-ph" aria-hidden>▦</div>
      <div>
        <div className="mfig-cap">Manual figure: {f.caption}</div>
        <div className="muted small">
          {notExtracted
            ? 'This picture comes from your own copy of the manual. Copy the GTM PDFs into public/sources/ and run “npm run figures” to show it here. Until then, open the source page to see it.'
            : 'The picture is in the manual but has not been extracted into the course yet. Open the source page to see it.'}
        </div>
        <SourceLink r={f.source} />
      </div>
    </div>
  );
}

/** Real photos and diagrams cut from the GTM pages. */
function ManualPictures({ f, imgs }: { f: ManualFigure; imgs: ManualImage[] }) {
  const [sel, setSel] = useState(0);
  const [failed, setFailed] = useState(false);
  const [big, setBig] = useState(false);
  const [zoom, setZoom] = useState(1);
  if (failed) return <MissingFigure f={f} notExtracted />;
  const cur = imgs[sel];
  const tag = cur.kind === 'photo' ? 'PHOTO' : 'MANUAL DIAGRAM';
  return (
    <figure className="mpic" data-figure={f.id}>
      <div className="schem-tag real">{tag} · from the GTM, page {imageRef(cur).page}</div>
      <button className={`mpic-main ${cur.kind}`} onClick={() => { setBig(true); setZoom(1); }} aria-label={`Enlarge: ${cur.caption}`}>
        <img src={figureUrl(cur.id)} alt={cur.caption} onError={() => setFailed(true)} data-testid="manual-image" />
      </button>
      <figcaption className="schem-title">{cur.caption} <SourceLink r={imageRef(cur)} compact /></figcaption>
      {imgs.length > 1 && (
        <div className="mpic-thumbs" role="tablist" aria-label="Pictures">
          {imgs.map((m, i) => (
            <button key={m.id} role="tab" aria-selected={i === sel} className={i === sel ? 'on' : ''} onClick={() => setSel(i)} title={m.caption}>
              <img src={figureUrl(m.id)} alt="" />
              <span>{m.caption}</span>
            </button>
          ))}
        </div>
      )}
      <div className="schem-tools">
        <button onClick={() => { setBig(true); setZoom(1); }}>⤢ Enlarge</button>
      </div>
      {big && (
        <div className="lightbox" role="dialog" aria-label={cur.caption}>
          <div className="lb-tools">
            <span className="lb-title">{cur.caption}</span>
            {imgs.length > 1 && <button onClick={() => setSel((sel + imgs.length - 1) % imgs.length)} aria-label="Previous picture">‹</button>}
            {imgs.length > 1 && <button onClick={() => setSel((sel + 1) % imgs.length)} aria-label="Next picture">›</button>}
            <button onClick={() => setZoom(Math.min(4, zoom + 0.5))} aria-label="Zoom in">＋</button>
            <button onClick={() => setZoom(Math.max(1, zoom - 0.5))} aria-label="Zoom out">－</button>
            <button onClick={() => setZoom(1)}>Fit</button>
            <button onClick={() => setBig(false)}>Close</button>
          </div>
          <div className="lb-body mpic-lb">
            <img src={figureUrl(cur.id)} alt={cur.caption} style={zoom === 1 ? undefined : { width: `${zoom * 100}%`, maxWidth: 'none', maxHeight: 'none' }} />
          </div>
        </div>
      )}
    </figure>
  );
}

function Schematic({ f }: { f: SchematicFigure }) {
  const [active, setActive] = useState<string | null>(null);
  const [callouts, setCallouts] = useState(true);
  const [big, setBig] = useState(false);
  const [zoom, setZoom] = useState(1);
  const Drawing = DRAWINGS[f.drawing];
  const hs = f.hotspots.find((h) => h.id === active);

  const body = (large: boolean) => (
    <div className={`schem-box ${large ? 'large' : ''}`}>
      <div className="schem-inner" style={{ transform: large ? `scale(${zoom})` : undefined }}>
        {Drawing ? <Drawing highlight={active} /> : <div>Missing drawing {f.drawing}</div>}
        {f.hotspots.map((h) => (
          <button
            key={h.id}
            className={`hotspot ${active === h.id ? 'on' : ''} ${callouts ? '' : 'dot'}`}
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
            onClick={() => setActive(active === h.id ? null : h.id)}
            aria-pressed={active === h.id}
            aria-label={h.label}
            data-hotspot={h.id}
          >
            {callouts ? h.label : ''}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <figure className="schem">
      <div className="schem-tag">SCHEMATIC · not a photo · not to scale</div>
      <figcaption className="schem-title">{f.title}</figcaption>
      {body(false)}
      <div className="schem-tools">
        <button onClick={() => setCallouts(!callouts)} aria-pressed={callouts}>{callouts ? 'Hide labels' : 'Show labels'}</button>
        <button onClick={() => { setBig(true); setZoom(1); }}>⤢ Enlarge</button>
      </div>
      {hs && (
        <div className="hs-info" role="status" data-testid="hotspot-info">
          <strong>{hs.label}.</strong> {hs.info} <SourceLink r={hs.source} compact />
        </div>
      )}
      <p className="caveat">{f.caveat}</p>
      {big && (
        <div className="lightbox" role="dialog" aria-label={f.title}>
          <div className="lb-tools">
            <span className="lb-title">{f.title}</span>
            <button onClick={() => setZoom(Math.min(3, zoom + 0.25))} aria-label="Zoom in">＋</button>
            <button onClick={() => setZoom(Math.max(0.5, zoom - 0.25))} aria-label="Zoom out">－</button>
            <button onClick={() => setZoom(1)}>Reset</button>
            <button onClick={() => setCallouts(!callouts)}>{callouts ? 'Hide labels' : 'Show labels'}</button>
            <button onClick={() => setBig(false)}>Close</button>
          </div>
          <div className="lb-body">{body(true)}</div>
          {hs && <div className="hs-info lb-info"><strong>{hs.label}.</strong> {hs.info}</div>}
        </div>
      )}
    </figure>
  );
}
