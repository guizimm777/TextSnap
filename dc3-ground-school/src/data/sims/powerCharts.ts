// Manifold-pressure charts transcribed from GTM 19.2 (climb) and GTM 19.3 (cruise).
// null = blank cell in the printed chart (full-throttle region). No interpolation:
// the lookup returns only printed cells.
export interface PowerChart {
  id: 'climb' | 'cruise';
  title: string;
  setting: string;
  cats: number[]; // carburetor air temperature, °C
  rows: { alt: number; mp: (number | null)[] }[];
  note: string;
  source: { doc: string; page: string; section: string };
}

export const CLIMB_CHART: PowerChart = {
  id: 'climb',
  title: 'Climb Power Chart',
  setting: 'AUTO RICH · 2050 RPM · 700 BHP',
  cats: [-20, -10, 0, 10, 20, 30],
  rows: [
    { alt: 0, mp: [31.7, 32.2, 32.7, 33.2, 33.7, 34.2] },
    { alt: 2000, mp: [31.5, 32.0, 32.5, 33.0, 33.5, 34.0] },
    { alt: 4000, mp: [31.3, 31.8, 32.3, 32.8, 33.3, 33.8] },
    { alt: 6000, mp: [31.0, 31.5, 32.0, 32.5, 33.0, 33.5] },
    { alt: 8000, mp: [30.7, 31.2, 31.7, 32.2, null, null] },
    { alt: 9000, mp: [30.4, 30.9, 31.4, null, null, null] },
    { alt: 10000, mp: [30.1, 30.6, null, null, null, null] },
  ],
  note: 'Blank cells and above 10,000 ft: full throttle at 2050 RPM.',
  source: { doc: 'GTM-19', page: '19.2', section: 'Climb Power Chart' },
};

export const CRUISE_CHART: PowerChart = {
  id: 'cruise',
  title: 'Cruise Power Control Chart',
  setting: 'AUTO LEAN · 2050 RPM · 625 BHP',
  cats: [0, 10, 20, 30, 40, 50, 60],
  rows: Array.from({ length: 10 }, (_, i) => {
    const base = 30.2 - 0.1 * i;
    return { alt: (i + 1) * 1000, mp: Array.from({ length: 7 }, (_, j) => Math.round((base + 0.5 * j) * 10) / 10) };
  }),
  note: 'Printed for 1,000–10,000 ft pressure altitude.',
  source: { doc: 'GTM-19', page: '19.3', section: 'Cruise Power Control Chart' },
};

export const lookupMP = (c: PowerChart, alt: number, cat: number): number | null | undefined => {
  const r = c.rows.find((x) => x.alt === alt);
  const j = c.cats.indexOf(cat);
  if (!r || j < 0) return undefined;
  return r.mp[j];
};
