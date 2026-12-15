import { useState } from 'react';
import { amber, horn, type GearWarnState } from '../data/sims/gearWarnModel';
import SourceLink from './SourceLink';

export default function GearWarnSim() {
  const [s, setS] = useState<GearWarnState>({ bus: true, mpL: 30, mpR: 30, lockedL: true, lockedR: true, handle: 'NEUTRAL' });
  const set = (p: Partial<GearWarnState>) => setS({ ...s, ...p });
  const h = horn(s), a = amber(s);
  return (
    <div className="sim">
      <div className="schem-tag">INTERACTIVE LOGIC · from the text</div>
      <div className="warn-panel">
        <div className={`lamp ${a ? 'amber-on' : ''}`} data-testid="gear-amber">GEAR WARNING LIGHT<br /><b>{a ? 'ON' : 'off'}</b></div>
        <div className={`lamp ${h ? 'horn-on' : ''}`} data-testid="gear-horn">WARNING HORN<br /><b>{h ? 'SOUNDING' : 'silent'}</b></div>
      </div>
      <div className="sim-controls">
        <fieldset className="sim-side">
          <legend>Power and throttles</legend>
          <label className="chk"><input type="checkbox" checked={s.bus} onChange={(e) => set({ bus: e.target.checked })} /> Main DC bus powered</label>
          <label className="chk">Left MP <input type="range" min={10} max={48} value={s.mpL} onChange={(e) => set({ mpL: +e.target.value })} aria-label="Left manifold pressure" /> <b>{s.mpL} in.</b></label>
          <label className="chk">Right MP <input type="range" min={10} max={48} value={s.mpR} onChange={(e) => set({ mpR: +e.target.value })} aria-label="Right manifold pressure" /> <b>{s.mpR} in.</b></label>
        </fieldset>
        <fieldset className="sim-side">
          <legend>Gear</legend>
          <label className="chk"><input type="checkbox" checked={s.lockedL} onChange={(e) => set({ lockedL: e.target.checked })} /> Left gear locked down</label>
          <label className="chk"><input type="checkbox" checked={s.lockedR} onChange={(e) => set({ lockedR: e.target.checked })} /> Right gear locked down</label>
          <div className="seg">{(['UP', 'NEUTRAL', 'DOWN'] as const).map((p) => <button key={p} className={s.handle === p ? 'on' : ''} onClick={() => set({ handle: p })}>{p}</button>)}</div>
        </fieldset>
      </div>
      <div className="caption" aria-live="polite">
        Horn sounds when the bus is powered, either throttle is below 17 in. MP (about ¼ throttle travel), and either gear is not locked down or the handle is not in NEUTRAL. The amber light needs only bus power and the gear/handle condition.
      </div>
      <p className="caveat">Logic only, not wiring. <SourceLink r={{ doc: 'GTM-14', page: '14.3', section: 'Landing Gear Warning Horn' }} compact /></p>
    </div>
  );
}
