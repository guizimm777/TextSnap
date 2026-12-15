// Fuel system state model for the flow schematic. Every rule cites GTM chapter 5.
// Pure functions so the behavior is unit-tested.
export type Tank = 'LM' | 'RM' | 'LA' | 'RA';
export type Pos = Tank | 'OFF';
export type Side = 'L' | 'R';

export const TANK_NAME: Record<Tank, string> = { LM: 'Left main', RM: 'Right main', LA: 'Left aux', RA: 'Right aux' };
export const POS_LABEL: Record<Pos, string> = { LM: 'L MAIN', RM: 'R MAIN', LA: 'L AUX', RA: 'R AUX', OFF: 'OFF' };
export const POSITIONS: Pos[] = ['LM', 'RM', 'LA', 'RA', 'OFF']; // GTM 5.2: either main, either aux, or OFF

export interface FuelState {
  sel: Record<Side, Pos>;
  boost: Record<Side, boolean>;
  edpFailed: Record<Side, boolean>;
  empty: Record<Tank, boolean>;
  mixture?: Record<Side, 'AUTO RICH' | 'EMER RICH'>;
  pressureFluctuating?: Record<Side, boolean>;
}

export const initialFuel = (): FuelState => ({
  sel: { L: 'LM', R: 'RM' },
  boost: { L: false, R: false },
  edpFailed: { L: false, R: false },
  empty: { LM: false, RM: false, LA: false, RA: false },
});

export interface EngineFeed {
  tank: Tank | null;
  fuelReachesCarb: boolean;
  pressure: 'normal' | 'low' | 'fluctuating';
  warningLight: boolean; // amber light below 10 psi (GTM 5.3)
  via: 'engine-driven pump' | 'boost pump (bypass)' | 'engine-driven pump + boost pump' | 'none';
  vaporReturnTo: Tank; // respective main tank (GTM 5.3)
}

export function feed(s: FuelState, side: Side): EngineFeed {
  const pos = s.sel[side];
  const vaporReturnTo: Tank = side === 'L' ? 'LM' : 'RM';
  const tank = pos === 'OFF' ? null : pos;
  const hasFuel = !!tank && !s.empty[tank];
  const edp = !s.edpFailed[side];
  const boost = s.boost[side];
  if (!hasFuel) return { tank, fuelReachesCarb: false, pressure: 'low', warningLight: true, via: 'none', vaporReturnTo };
  if (!edp && !boost) return { tank, fuelReachesCarb: false, pressure: 'low', warningLight: true, via: 'none', vaporReturnTo };
  const via = edp && boost ? 'engine-driven pump + boost pump' : edp ? 'engine-driven pump' : 'boost pump (bypass)';
  const fl = s.pressureFluctuating?.[side];
  return { tank, fuelReachesCarb: true, pressure: fl ? 'fluctuating' : 'normal', warningLight: false, via, vaporReturnTo };
}

/** Advisory notes drawn from the fuel limitations (GTM 5.4). Quantities are not modeled. */
export function advisories(s: FuelState): string[] {
  const out: string[] = [];
  if (s.sel.L !== 'OFF' && s.sel.L === s.sel.R)
    out.push(`Both engines are on the ${TANK_NAME[s.sel.L]} tank. Not allowed if that tank holds 50 gallons or less (GTM 5.4).`);
  for (const side of ['L', 'R'] as Side[]) {
    const p = s.sel[side];
    if (p === 'LA' || p === 'RA') out.push(`${side === 'L' ? 'Left' : 'Right'} engine on an auxiliary tank: takeoff and landing must be on the mains (GTM 5.3–5.4).`);
  }
  return out;
}

/** Guided steps for the emergency procedure “using all fuel in any tank” (GTM 5.4), left engine on the left aux. */
export interface Step { caption: string; state: FuelState; }
export function runDrySteps(): Step[] {
  const base: FuelState = { ...initialFuel(), sel: { L: 'LA', R: 'RM' }, mixture: { L: 'AUTO RICH', R: 'AUTO RICH' } };
  const clone = (f: (s: FuelState) => void): FuelState => { const s = structuredClone(base); f(s); return s; };
  const s1 = clone((s) => { s.mixture!.L = 'EMER RICH'; });
  const s2 = clone((s) => { s.mixture!.L = 'EMER RICH'; s.boost.L = true; });
  const s3 = clone((s) => { s.mixture!.L = 'EMER RICH'; s.boost.L = true; s.pressureFluctuating = { L: true, R: false }; });
  const s4 = clone((s) => { s.mixture!.L = 'EMER RICH'; s.boost.L = true; s.empty.LA = true; s.sel.L = 'LM'; });
  const s5 = clone((s) => { s.mixture!.L = 'EMER RICH'; s.empty.LA = true; s.sel.L = 'LM'; });
  const s6 = clone((s) => { s.empty.LA = true; s.sel.L = 'LM'; });
  return [
    { caption: 'Start: the left engine is running from the left auxiliary tank, which you must use completely.', state: base },
    { caption: 'Step 1. Left mixture control to EMER RICH.', state: s1 },
    { caption: 'Step 2. Left fuel boost pump ON.', state: s2 },
    { caption: 'Step 3. Run the engine until fuel pressure fluctuates and a pressure drop is seen: the tank is empty. A power loss is not normally noticed.', state: s3 },
    { caption: 'Step 4. Left tank selector to a tank containing fuel (here, the left main).', state: s4 },
    { caption: 'Step 5. When engine operation is stable, left fuel boost pump OFF.', state: s5 },
    { caption: 'Step 6. Left mixture control to AUTO RICH. Done.', state: s6 },
  ];
}
