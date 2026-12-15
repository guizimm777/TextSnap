import { useEffect, useRef, useState, type FC } from 'react';
import {
  advisories, feed, initialFuel, POS_LABEL, POSITIONS, runDrySteps, TANK_NAME,
  type FuelState, type Pos, type Side, type Tank,
} from '../data/sims/fuelModel';
import SourceLink from './SourceLink';
import ElecSim from './ElecSim';
import GearWarnSim from './GearWarnSim';
import PowerChartSim from './PowerChartSim';

const TANK_X: Record<Tank, number> = { LA: 120, LM: 310, RM: 690, RA: 880 };
const SEL_X: Record<Side, number> = { L: 300, R: 700 };

function FuelDiagram({ s }: { s: FuelState }) {
  const f = { L: feed(s, 'L'), R: feed(s, 'R') };
  const block = (x: number, y: number, label: string, cls: string, id: string) => (
    <g className={`fd-block ${cls}`} data-block={id}>
      <rect x={x - 95} y={y - 22} width="190" height="44" rx="10" />
      <text x={x} y={y + 6} textAnchor="middle">{label}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 1000 640" className="drawing fuel-diagram" role="img" aria-label="Animated fuel flow schematic">
      {(['LA', 'LM', 'RM', 'RA'] as Tank[]).map((t) => (
        <g key={t} className={`fd-tank ${s.empty[t] ? 'empty' : ''} ${f.L.tank === t || f.R.tank === t ? 'used' : ''}`} data-tank={t}>
          <rect x={TANK_X[t] - 80} y="30" width="160" height="80" rx="12" />
          <text x={TANK_X[t]} y="66" textAnchor="middle">{TANK_NAME[t]}</text>
          <text x={TANK_X[t]} y="92" textAnchor="middle" className="small">{s.empty[t] ? 'EMPTY' : t.endsWith('M') ? '210 gal tank' : '201 gal tank'}</text>
        </g>
      ))}
      {(['L', 'R'] as Side[]).map((side) =>
        (['LA', 'LM', 'RM', 'RA'] as Tank[]).map((t) => {
          const on = f[side].tank === t;
          const flowing = on && f[side].fuelReachesCarb;
          return (
            <line
              key={side + t}
              x1={TANK_X[t]} y1="110" x2={SEL_X[side]} y2="188"
              className={`fd-line ${on ? 'sel' : 'idle'} ${flowing ? 'flow' : ''}`}
            />
          );
        }),
      )}
      {(['L', 'R'] as Side[]).map((side) => {
        const x = SEL_X[side];
        const e = f[side];
        const live = e.fuelReachesCarb ? 'flow' : '';
        const vx = side === 'L' ? 215 : 785;
        const mainX = side === 'L' ? 230 : 770;
        return (
          <g key={side}>
            <circle cx={x} cy="210" r="24" className={`fd-sel ${s.sel[side] === 'OFF' ? 'off' : ''}`} />
            <text x={x} y="215" textAnchor="middle" className="fd-sel-t">{POS_LABEL[s.sel[side]]}</text>
            <text x={x + (side === 'L' ? -40 : 40)} y="200" textAnchor={side === 'L' ? 'end' : 'start'} className="small">{side === 'L' ? 'Left engine selector' : 'Right engine selector'}</text>
            <line x1={x} y1="234" x2={x} y2="550" className={`fd-line sel ${live}`} />
            {block(x, 280, 'Strainer + check valve', '', side + '-str')}
            {block(x, 350, s.boost[side] ? 'Boost pump · ON' : 'Boost pump · off', s.boost[side] ? 'on' : '', side + '-boost')}
            {block(x, 420, s.edpFailed[side] ? 'Engine-driven pump · FAILED' : 'Engine-driven pump', s.edpFailed[side] ? 'fail' : '', side + '-edp')}
            {block(x, 490, 'Carburetor', e.fuelReachesCarb ? 'on' : 'starved', side + '-carb')}
            <g className={`fd-engine ${e.fuelReachesCarb ? 'run' : 'stop'}`}>
              <rect x={x - 95} y="535" width="190" height="50" rx="25" />
              <text x={x} y="566" textAnchor="middle">{side === 'L' ? 'Left' : 'Right'} engine</text>
            </g>
            <path d={`M ${x + (side === 'L' ? -95 : 95)} 490 H ${vx} V 70 H ${mainX}`} className={`fd-vapor ${live}`} />
            <circle cx={side === 'L' ? 120 : 880} cy="612" r="12" className={`fd-warn ${e.warningLight ? 'lit' : ''}`} />
            <text x={side === 'L' ? 140 : 860} y="617" textAnchor={side === 'L' ? 'start' : 'end'} className="small">{side} FUEL PRESS light</text>
          </g>
        );
      })}
      <text x="500" y="460" textAnchor="middle" className="small fd-legend">dashed: vapor return to that engine’s main</text>
    </svg>
  );
}

function Readout({ s }: { s: FuelState }) {
  return (
    <div className="fd-readout" data-testid="fuel-readout">
      {(['L', 'R'] as Side[]).map((side) => {
        const e = feed(s, side);
        return (
          <div key={side} className="fd-r">
            <strong>{side === 'L' ? 'Left' : 'Right'} engine</strong>
            <span data-testid={`feed-${side}`}>Feeding from: {e.tank ? TANK_NAME[e.tank] : 'OFF'}{e.tank && s.empty[e.tank] ? ' (empty)' : ''}</span>
            <span>Fuel pressure: {e.pressure === 'normal' ? 'normal, 14–16 psi' : e.pressure === 'fluctuating' ? 'fluctuating, dropping' : 'LOW (warning light threshold)'}</span>
            <span className={e.warningLight ? 'amber' : ''}>Fuel pressure light: {e.warningLight ? 'ON' : 'off'}</span>
            <span>Pressure from: {e.via}</span>
            {s.mixture && <span>Mixture: {s.mixture[side]}</span>}
          </div>
        );
      })}
    </div>
  );
}

function Zoomable({ children }: { children: React.ReactNode }) {
  const [z, setZ] = useState(1);
  return (
    <div className="zoomable">
      <div className="zoom-tools">
        <button onClick={() => setZ(Math.min(2.5, z + 0.25))} aria-label="Zoom in">＋</button>
        <button onClick={() => setZ(Math.max(1, z - 0.25))} aria-label="Zoom out">－</button>
        <button onClick={() => setZ(1)}>Reset</button>
      </div>
      <div className="zoom-view"><div style={{ transform: `scale(${z})`, transformOrigin: 'top left', width: '100%' }}>{children}</div></div>
    </div>
  );
}

const CAVEAT = 'Animated schematic, not physical routing. The text establishes the flow (tank → selector → strainer and check valve → pumps → carburetor, and the vapor return to the respective main). The order of the strainer and boost pump along the line is not stated in the text; see the manual schematic.';

const FuelFlow: FC = () => {
  const [s, setS] = useState<FuelState>(initialFuel);
  const set = (f: (d: FuelState) => void) => setS((p) => { const d = structuredClone(p); f(d); return d; });
  const adv = advisories(s);
  return (
    <div className="sim">
      <div className="schem-tag">ANIMATED SCHEMATIC · not physical routing</div>
      <Zoomable><FuelDiagram s={s} /></Zoomable>
      <div className="sim-controls">
        {(['L', 'R'] as Side[]).map((side) => (
          <fieldset key={side} className="sim-side">
            <legend>{side === 'L' ? 'Left' : 'Right'} engine</legend>
            <div className="seg" role="radiogroup" aria-label={`${side} fuel selector`}>
              {POSITIONS.map((p: Pos) => (
                <button key={p} role="radio" aria-checked={s.sel[side] === p} className={s.sel[side] === p ? 'on' : ''} onClick={() => set((d) => { d.sel[side] = p; })} data-sel={`${side}-${p}`}>
                  {POS_LABEL[p]}
                </button>
              ))}
            </div>
            <label className="chk"><input type="checkbox" checked={s.boost[side]} onChange={(e) => set((d) => { d.boost[side] = e.target.checked; })} /> Boost pump ON</label>
            <label className="chk"><input type="checkbox" checked={s.edpFailed[side]} onChange={(e) => set((d) => { d.edpFailed[side] = e.target.checked; })} /> Fail engine-driven pump</label>
          </fieldset>
        ))}
        <button className="small-btn" onClick={() => setS(initialFuel())}>Reset</button>
      </div>
      <Readout s={s} />
      <div className="caption" aria-live="polite" data-testid="sim-caption">
        {(() => {
          const L = feed(s, 'L'), R = feed(s, 'R');
          const line = (n: string, e: typeof L) => e.fuelReachesCarb
            ? `${n} engine: fuel from the ${TANK_NAME[e.tank!].toLowerCase()} tank through its selector, strainer and pumps to the carburetor; pressure from the ${e.via}.`
            : `${n} engine: no fuel reaches the carburetor (${!e.tank ? 'selector OFF' : s.empty[e.tank] ? 'tank empty' : 'engine-driven pump failed and boost pump off'}); fuel pressure light ON.`;
          return `${line('Left', L)} ${line('Right', R)}`;
        })()}
      </div>
      {adv.map((a, i) => <div key={i} className="caution small">{a}</div>)}
      <p className="caveat">{CAVEAT} <SourceLink r={{ doc: 'GTM-05', page: '5.6', figure: 'Fuel System Schematic' }} compact /></p>
    </div>
  );
};

/** Step-through animation with play / pause / replay / step and captions. */
const FuelRunDry: FC = () => {
  const steps = runDrySteps();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!playing) return;
    timer.current = window.setTimeout(() => {
      if (i < steps.length - 1) setI(i + 1);
      else setPlaying(false);
    }, 4500);
    return () => clearTimeout(timer.current);
  }, [playing, i]);
  const s = steps[i].state;
  return (
    <div className="sim">
      <div className="schem-tag">ANIMATED SCHEMATIC · step-through</div>
      <Zoomable><FuelDiagram s={s} /></Zoomable>
      <div className="anim-controls" role="group" aria-label="Animation controls">
        <button onClick={() => { setPlaying(false); setI(Math.max(0, i - 1)); }} disabled={i === 0}>‹ Step</button>
        <button onClick={() => setPlaying(!playing)} data-testid="anim-play">{playing ? '❚❚ Pause' : '▶ Play'}</button>
        <button onClick={() => { setI(0); setPlaying(true); }}>↺ Replay</button>
        <button onClick={() => { setPlaying(false); setI(Math.min(steps.length - 1, i + 1)); }} disabled={i === steps.length - 1}>Step ›</button>
        <span className="muted small">{i + 1} / {steps.length}</span>
      </div>
      <div className="caption" aria-live="polite" data-testid="sim-caption">{steps[i].caption}</div>
      <Readout s={s} />
      <p className="caveat">{CAVEAT}</p>
    </div>
  );
};

export const SIMS: Record<string, FC> = { fuelFlow: FuelFlow, fuelRunDry: FuelRunDry, electricalBus: ElecSim, gearWarning: GearWarnSim, powerChart: PowerChartSim };
export function registerSim(name: string, c: FC) { SIMS[name] = c; }
