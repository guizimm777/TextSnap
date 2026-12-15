import { describe, expect, it } from 'vitest';
import { CLIMB_CHART, CRUISE_CHART, lookupMP } from './powerCharts';

// Spot checks against cells read directly from GTM 19.2 / 19.3.
describe('power charts', () => {
  it('climb chart cells', () => {
    expect(lookupMP(CLIMB_CHART, 0, -20)).toBe(31.7);
    expect(lookupMP(CLIMB_CHART, 6000, 30)).toBe(33.5);
    expect(lookupMP(CLIMB_CHART, 10000, -10)).toBe(30.6);
    expect(lookupMP(CLIMB_CHART, 10000, 0)).toBeNull();
  });
  it('cruise chart cells', () => {
    expect(lookupMP(CRUISE_CHART, 1000, 0)).toBe(30.2);
    expect(lookupMP(CRUISE_CHART, 1000, 60)).toBe(33.2);
    expect(lookupMP(CRUISE_CHART, 5000, 30)).toBe(31.3);
    expect(lookupMP(CRUISE_CHART, 10000, 60)).toBe(32.3);
    expect(lookupMP(CRUISE_CHART, 9000, 40)).toBe(31.4);
  });
});
