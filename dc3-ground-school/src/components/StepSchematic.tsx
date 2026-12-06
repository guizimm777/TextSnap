import { useEffect, useState } from 'react';
import { STEP_SCHEMATICS } from '../data/sims/stepSchematic';
import SourceLink from './SourceLink';

/** Step-through animated schematic: play, pause, replay, step, captions, zoom. */
export default function StepSchematic({ id }: { id: string }) {
  const d = STEP_SCHEMATICS[id];
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => (i < d.steps.length - 1 ? setI(i + 1) : setPlaying(false)), 5000);
    return () => clearTimeout(t);
  }, [playing, i]);
  if (!d) return null;
  const step = d.steps[i];
  const on = new Set(step.active);
  const alert = new Set(step.alert ?? []);
  const W = d.width ?? 1000, H = d.height ?? 440;
  return (
    <div className="sim" data-sim={id}>
      <div className="schem-tag">ANIMATED SCHEMATIC · step-through · not physical layout</div>
      <div className="schem-title">{d.title}</div>
      <div className="zoom-tools">
        <button onClick={() => setZoom(Math.min(2.5, zoom + 0.25))} aria-label="Zoom in">＋</button>
        <button onClick={() => setZoom(Math.max(1, zoom - 0.25))} aria-label="Zoom out">－</button>
        <button onClick={() => setZoom(1)}>Reset</button>
      </div>
      <div className="zoom-view">
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="drawing step-svg" role="img" aria-label={d.title}>
            {d.edges.map((e) => (
              <polyline key={e.id} points={e.points.map((p) => p.join(',')).join(' ')} className={`fd-line ${on.has(e.id) ? 'sel flow' : 'idle'}`} fill="none" />
            ))}
            {d.nodes.map((n) => {
              const w = n.w ?? 190, h = n.h ?? 44;
              const cls = alert.has(n.id) ? 'fail' : on.has(n.id) ? 'on' : '';
              return (
                <g key={n.id} className={`fd-block ${cls}`} data-node={n.id}>
                  <rect x={n.x - w / 2} y={n.y - h / 2} width={w} height={h} rx="10" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle">{n.label}</text>
                  {step.status?.[n.id] && <text x={n.x} y={n.y + h / 2 + 18} textAnchor="middle" className="small step-status">{step.status[n.id]}</text>}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
      <div className="anim-controls" role="group" aria-label="Animation controls">
        <button onClick={() => { setPlaying(false); setI(Math.max(0, i - 1)); }} disabled={i === 0}>‹ Step</button>
        <button onClick={() => setPlaying(!playing)} data-testid="anim-play">{playing ? '❚❚ Pause' : '▶ Play'}</button>
        <button onClick={() => { setI(0); setPlaying(true); }}>↺ Replay</button>
        <button onClick={() => { setPlaying(false); setI(Math.min(d.steps.length - 1, i + 1)); }} disabled={i === d.steps.length - 1}>Step ›</button>
        <span className="muted small">{i + 1} / {d.steps.length}</span>
      </div>
      <div className="caption" aria-live="polite" data-testid="sim-caption">{step.caption}</div>
      <p className="caveat">{d.caveat} <SourceLink r={d.source} compact /></p>
    </div>
  );
}
