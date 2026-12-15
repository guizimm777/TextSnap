import { useState } from 'react';
import { CLIMB_CHART, CRUISE_CHART, lookupMP, type PowerChart } from '../data/sims/powerCharts';
import SourceLink from './SourceLink';

const fmtAlt = (a: number) => (a === 0 ? 'S.L.' : `${a.toLocaleString('en-US')} ft`);

export default function PowerChartSim() {
  const [chart, setChart] = useState<PowerChart>(CLIMB_CHART);
  const [alt, setAlt] = useState(chart.rows[0].alt);
  const [cat, setCat] = useState(chart.cats[0]);
  const pick = (c: PowerChart) => { setChart(c); setAlt(c.rows[0].alt); setCat(c.cats[0]); };
  const mp = lookupMP(chart, alt, cat);
  return (
    <div className="sim">
      <div className="schem-tag">CHART LOOKUP · printed cells only, no interpolation</div>
      <div className="seg" role="group" aria-label="Chart">
        <button className={chart.id === 'climb' ? 'on' : ''} onClick={() => pick(CLIMB_CHART)} data-testid="chart-climb">Climb</button>
        <button className={chart.id === 'cruise' ? 'on' : ''} onClick={() => pick(CRUISE_CHART)} data-testid="chart-cruise">Cruise</button>
      </div>
      <p><b>{chart.title}</b> · {chart.setting}</p>
      <div className="sim-controls">
        <label className="chk">Pressure altitude
          <select value={alt} onChange={(e) => setAlt(+e.target.value)} aria-label="Pressure altitude">
            {chart.rows.map((r) => <option key={r.alt} value={r.alt}>{fmtAlt(r.alt)}</option>)}
          </select>
        </label>
        <label className="chk">CAT
          <select value={cat} onChange={(e) => setCat(+e.target.value)} aria-label="Carburetor air temperature">
            {chart.cats.map((c) => <option key={c} value={c}>{c > 0 ? `+${c}` : c} °C</option>)}
          </select>
        </label>
      </div>
      <div className="readout" aria-live="polite" data-testid="chart-mp">
        {mp == null ? <>Full throttle (blank cell in chart)</> : <>Set <b>{mp.toFixed(1)} in.</b> manifold pressure</>}
      </div>
      <table className="facts chart-grid">
        <thead><tr><th>Alt \ CAT</th>{chart.cats.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {chart.rows.map((r) => (
            <tr key={r.alt}>
              <th>{fmtAlt(r.alt)}</th>
              {r.mp.map((v, j) => <td key={j} className={r.alt === alt && chart.cats[j] === cat ? 'hl-cell' : ''}>{v == null ? '—' : v.toFixed(1)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="caveat">{chart.note} Use the AFM charts for flight. <SourceLink r={chart.source} compact /></p>
    </div>
  );
}
