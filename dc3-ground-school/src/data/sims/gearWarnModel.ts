// Gear warning horn and amber light logic, GTM 14.3.
export interface GearWarnState {
  bus: boolean;
  mpL: number; // in. Hg
  mpR: number;
  lockedL: boolean;
  lockedR: boolean;
  handle: 'UP' | 'NEUTRAL' | 'DOWN';
}
export const gearUnsafe = (s: GearWarnState) => !s.lockedL || !s.lockedR || s.handle !== 'NEUTRAL';
/** Horn: bus powered AND either throttle below 17 in. AND (either gear not locked down OR handle not NEUTRAL). */
export const horn = (s: GearWarnState) => s.bus && (s.mpL < 17 || s.mpR < 17) && gearUnsafe(s);
/** Amber light: bus powered AND (either gear not locked down OR handle not NEUTRAL). */
export const amber = (s: GearWarnState) => s.bus && gearUnsafe(s);
