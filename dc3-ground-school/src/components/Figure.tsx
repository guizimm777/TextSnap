import { useState } from 'react';
import type { Figure as F, SchematicFigure } from '../types';
import { DRAWINGS } from './drawings';
import SourceLink from './SourceLink';

export default function Figure({ f }: { f: F }) {
  if (f.kind === 'manual-figure') {
    return (
      <div className="mfig" data-missing-asset={f.id}>
        <div className="mfig-ph" aria-hidden>▦</div>
        <div>
          <div className="mfig-cap">Manual figure: {f.caption}</div>
          <div className="muted small">The picture is in the manual but has not been extracted into the course yet. Open the source page to see it.</div>
          <SourceLink r={f.source} />
        </div>
      </div>
    );
  }
  return <Schematic f={f} />;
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
