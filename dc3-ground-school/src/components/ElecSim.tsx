import { useState } from 'react';
import { busSources, genNote, genOnline, initialElec, type BattSw, type ElecState } from '../data/sims/elecModel';
import SourceLink from './SourceLink';

export default function ElecSim() {
  const [s, setS] = useState<ElecState>(initialElec);
  const set = (f: (d: ElecState) => void) => setS((p) => { const d = structuredClone(p); f(d); return d; });
  const src = busSources(s);
  const live = src.length > 0;
  const box = (x: number, y: number, t: string, on: boolean, id: string) => (
    <g className={`fd-block ${on ? 'on' : ''}`} data-node={id}>
      <rect x={x - 100} y={y - 24} width="200" height="48" rx="10" />
      <text x={x} y={y + 6} textAnchor="middle">{t}</text>
    </g>
  );
  const ext = s.battSw === 'BATT CART' && s.extConnected;
  return (
    <div className="sim">
      <div className="schem-tag">INTERACTIVE SCHEMATIC · not wiring</div>
      <svg viewBox="0 0 1000 360" className="drawing" role="img" aria-label="DC bus sources">
        <rect x="120" y="150" width="760" height="30" rx="8" className={`bus ${live ? 'live' : ''}`} />
        <text x="500" y="171" textAnchor="middle" className="bus-t">MAIN DC BUS (“Ship’s Bus”) · 24 V system · {live ? 'POWERED' : 'NO POWER'}</text>
        {box(200, 50, 'Batteries (2, in series)', s.battSw === 'BATT', 'batt')}
        {box(500, 50, 'External power', ext, 'ext')}
        {box(800, 50, 'Battery switch: ' + s.battSw, s.battSw !== 'OFF', 'sw')}
        <line x1="200" y1="74" x2="200" y2="150" className={`fd-line ${s.battSw === 'BATT' ? 'sel flow' : 'idle'}`} />
        <line x1="500" y1="74" x2="500" y2="150" className={`fd-line ${ext ? 'sel flow' : 'idle'}`} />
        {box(260, 290, 'Left generator', genOnline(s, 'L'), 'genL')}
        {box(740, 290, 'Right generator', genOnline(s, 'R'), 'genR')}
        <line x1="260" y1="266" x2="260" y2="180" className={`fd-line ${genOnline(s, 'L') ? 'sel flow' : 'idle'}`} />
        <line x1="740" y1="266" x2="740" y2="180" className={`fd-line ${genOnline(s, 'R') ? 'sel flow' : 'idle'}`} />
        <text x="270" y="230" className="small">reverse current relay</text>
        <text x="750" y="230" className="small">reverse current relay</text>
      </svg>
      <div className="sim-controls">
        <fieldset className="sim-side">
          <legend>Battery switch (left overhead panel)</legend>
          <div className="seg">
            {(['BATT', 'BATT CART', 'OFF'] as BattSw[]).map((b) => (
              <button key={b} className={s.battSw === b ? 'on' : ''} onClick={() => set((d) => { d.battSw = b; })} data-batt={b}>{b}</button>
            ))}
          </div>
          <label className="chk"><input type="checkbox" checked={s.extConnected} onChange={(e) => set((d) => { d.extConnected = e.target.checked; })} /> External power cart plugged in</label>
        </fieldset>
        {(['L', 'R'] as const).map((side) => (
          <fieldset key={side} className="sim-side">
            <legend>{side === 'L' ? 'Left' : 'Right'} engine / generator</legend>
            <label className="chk"><input type="checkbox" checked={s.genSw[side]} onChange={(e) => set((d) => { d.genSw[side] = e.target.checked; })} /> Generator switch ON</label>
            <label className="chk">RPM&nbsp;
              <input type="range" min={0} max={2700} step={50} value={s.rpm[side]} onChange={(e) => set((d) => { d.rpm[side] = Number(e.target.value); })} aria-label={`${side} RPM`} />
              <b>{s.rpm[side]}</b>
            </label>
            <div className="small">{genNote(s, side)}</div>
          </fieldset>
        ))}
      </div>
      <div className="caption" aria-live="polite" data-testid="sim-caption">
        {live ? `Bus powered by: ${src.join(', ')}.` : 'The main DC bus has no power. Select BATT (ship’s batteries) or plug in external power and select BATT CART.'}
      </div>
      <p className="caveat">Interactive schematic of the rules in the text: which sources can power the bus and when a generator comes on line. It omits the voltage regulator, equalizer circuits, fuses and breakers. <SourceLink r={{ doc: 'GTM-02', page: '2.4', figure: 'DC-3 Electrical System' }} compact /></p>
    </div>
  );
}
