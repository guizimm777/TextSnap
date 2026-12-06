import { defineStepSchematic } from './stepSchematic';
import type { SNode } from './stepSchematic';

// De-ice boot inflation order from GTM 10.2. Each wing section has upper, center and
// lower tubes; the tail boots are single tubes. Plan view, schematic only.
const wingSec = (id: string, label: string, x: number): SNode[] => [
  { id: `${id}-u`, label: `${label} upper`, x, y: 150, w: 150, h: 30 },
  { id: `${id}-c`, label: `${label} center`, x, y: 186, w: 150, h: 30 },
  { id: `${id}-l`, label: `${label} lower`, x, y: 222, w: 150, h: 30 },
];
const nodes: SNode[] = [
  ...wingSec('lo', 'L outer', 110),
  ...wingSec('li', 'L inner', 290),
  ...wingSec('ri', 'R inner', 710),
  ...wingSec('ro', 'R outer', 890),
  { id: 'fus', label: 'Fuselage', x: 500, y: 200, w: 120, h: 300 },
  { id: 'tl', label: 'L stabilizer', x: 360, y: 400, w: 160, h: 34 },
  { id: 'tv', label: 'Fin', x: 500, y: 400, w: 90, h: 34 },
  { id: 'tr', label: 'R stabilizer', x: 640, y: 400, w: 160, h: 34 },
  { id: 'dv', label: 'Distributor valve', x: 500, y: 80, w: 200, h: 40 },
];
const all = (secs: string[], tubes: string[]) => secs.flatMap((s) => tubes.map((t) => `${s}-${t}`));

defineStepSchematic({
  id: 'deiceCycle',
  title: 'De-ice boot cycle (40 s total, 8 s per step)',
  caveat: 'Schematic plan view. Boot sections and tube rows are drawn as boxes; the actual boot layout is in the manual’s diagram (GTM 10.4). Air comes from each engine-driven vacuum pump’s pressure port via an oil separator, check valve and air filter to the distributor valve.',
  source: { doc: 'GTM-10', page: '10.2', section: 'Wing and Empennage De-Icing' },
  height: 450,
  nodes,
  edges: [],
  steps: [
    { caption: 'De-ice selected. The distributor valve sends air to five sets of boots in turn, 8 seconds each.', active: ['dv'], status: { dv: 'cycling' } },
    { caption: 'Cycle 1 (0–8 s): CENTER tubes of the OUTER wing sections, left and right.', active: ['dv', ...all(['lo', 'ro'], ['c'])], status: { dv: '1 of 5' } },
    { caption: 'Cycle 2 (8–16 s): CENTER tubes of the INNER wing sections, left and right.', active: ['dv', ...all(['li', 'ri'], ['c'])], status: { dv: '2 of 5' } },
    { caption: 'Cycle 3 (16–24 s): UPPER and LOWER tubes of the OUTER wing sections.', active: ['dv', ...all(['lo', 'ro'], ['u', 'l'])], status: { dv: '3 of 5' } },
    { caption: 'Cycle 4 (24–32 s): UPPER and LOWER tubes of the INNER wing sections.', active: ['dv', ...all(['li', 'ri'], ['u', 'l'])], status: { dv: '4 of 5' } },
    { caption: 'Cycle 5 (32–40 s): the three tail sections (single tube each).', active: ['dv', 'tl', 'tv', 'tr'], status: { dv: '5 of 5' } },
  ],
});
