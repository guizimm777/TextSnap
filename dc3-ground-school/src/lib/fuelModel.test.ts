import { describe, expect, it } from 'vitest';
import { feed, initialFuel, runDrySteps, advisories } from '../data/sims/fuelModel';

describe('fuel model', () => {
  it('normal: each engine on its own main via engine-driven pump', () => {
    const s = initialFuel();
    expect(feed(s, 'L')).toMatchObject({ tank: 'LM', fuelReachesCarb: true, warningLight: false, via: 'engine-driven pump' });
  });
  it('engine-driven pump failure needs the boost pump', () => {
    const s = initialFuel();
    s.edpFailed.R = true;
    expect(feed(s, 'R')).toMatchObject({ fuelReachesCarb: false, warningLight: true });
    s.boost.R = true;
    expect(feed(s, 'R')).toMatchObject({ fuelReachesCarb: true, via: 'boost pump (bypass)', warningLight: false });
  });
  it('vapor return always goes to the respective main', () => {
    const s = initialFuel();
    s.sel.L = 'RA';
    expect(feed(s, 'L').vaporReturnTo).toBe('LM');
  });
  it('flags both engines on one tank', () => {
    const s = initialFuel();
    s.sel.R = 'LM';
    expect(advisories(s).join()).toMatch(/50 gallons/);
  });
  it('run-dry procedure ends on a tank with fuel, boost off, auto rich', () => {
    const last = runDrySteps().at(-1)!.state;
    expect(last.sel.L).toBe('LM');
    expect(last.boost.L).toBe(false);
    expect(last.mixture?.L).toBe('AUTO RICH');
    expect(feed(last, 'L').fuelReachesCarb).toBe(true);
  });
});
