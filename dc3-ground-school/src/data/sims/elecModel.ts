// DC bus source logic from GTM 2.2 (Battery Switch, Generators, Reverse Current Relay).
export type BattSw = 'BATT' | 'BATT CART' | 'OFF';
export interface ElecState {
  battSw: BattSw;
  extConnected: boolean;
  genSw: { L: boolean; R: boolean };
  rpm: { L: number; R: number };
}
export const initialElec = (): ElecState => ({ battSw: 'OFF', extConnected: false, genSw: { L: false, R: false }, rpm: { L: 0, R: 0 } });

/** Generator on line: switch ON (enables the relay) and engine at/above ≈950 RPM. */
export const genOnline = (s: ElecState, side: 'L' | 'R') => s.genSw[side] && s.rpm[side] >= 950;

export function busSources(s: ElecState): string[] {
  const src: string[] = [];
  if (s.battSw === 'BATT') src.push('Ship’s batteries');
  if (s.battSw === 'BATT CART' && s.extConnected) src.push('External power');
  if (genOnline(s, 'L')) src.push('Left generator');
  if (genOnline(s, 'R')) src.push('Right generator');
  return src;
}

export function genNote(s: ElecState, side: 'L' | 'R'): string {
  if (!s.genSw[side]) return 'Switch OFF: field and equalizer interrupted, output at residual voltage (0.5–2 V); reverse current relay inoperative.';
  if (s.rpm[side] < 950) return 'Switch ON, engine below ≈950 RPM: not yet supplying the bus.';
  return 'On line: reverse current relay has connected it to the bus; voltage regulator holds output.';
}
