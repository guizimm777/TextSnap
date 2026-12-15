import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';

const S = ref('GTM-19');
const V = 'gtm-r1830';
const q = makeQ('performance', V);
const C = cov('GTM-19');

export const performanceChapter: Chapter = {
  id: 'performance',
  number: 0,
  title: 'Performance and power settings',
  summary: 'Rated power settings, climb and cruise power charts, holding, fuel consumption, takeoff and climb performance, single-engine performance, ceilings, descent and rough air.',
  sourceDocs: ['GTM-19'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'perf-power',
      title: 'Power settings',
      pages: [
        {
          type: 'teach', id: 'perf-1', title: 'Rated power settings',
          body: ['The manual’s engine power settings, as manifold pressure / RPM:'],
          facts: [
            { item: 'Takeoff, 1 minute', value: '48 in. / 2700 · 1200 BHP', source: S('19.3', 'Limitations · Powerplant') },
            { item: 'Max continuous / METO', value: '42 in. / 2550 · 1050 BHP', source: S('19.3', 'Limitations · Powerplant') },
            { item: 'Initial climb', value: '36 in. / 2350 · 800 BHP', source: S('19.3', 'Limitations · Powerplant') },
            { item: 'Normal climb', value: '31 in. / 2050 · 700 BHP', source: S('19.3', 'Limitations · Powerplant') },
            { item: 'Cruise (to 10,000 ft)', value: '31–33 in. / 2050 · 625 BHP', source: S('19.3', 'Limitations · Powerplant') },
          ],
          sources: [S('19.3', 'Limitations · Powerplant')],
        },
        {
          type: 'teach', id: 'perf-2', title: 'Normal climb power',
          body: [
            'Normal climb power is 700 BHP: 2050 RPM with the mixtures in AUTO RICH. Normal climb fuel consumption is 105 gallons per hour.',
            'Set manifold pressure from the climb chart by pressure altitude and carburetor air temperature (CAT). Readjust at least every 1000 ft of altitude change, and whenever CAT changes or is adjusted.',
            'These settings keep power constant until full throttle. Above the chart’s full-throttle area, climb at full throttle and 2050 RPM.',
          ],
          sources: [S('19.2', 'Climb Power')],
        },
        {
          type: 'teach', id: 'perf-3', title: 'Reading the power charts',
          body: ['Pick a chart, a pressure altitude and a CAT. The lookup shows only the cells printed in the manual; it does not interpolate.'],
          sim: 'powerChart',
          sources: [S('19.2', 'Climb Power Chart'), S('19.3', 'Cruise Power Control Chart')],
        },
        {
          type: 'teach', id: 'perf-4', title: 'Leveling off to cruise',
          body: ['Normal cruise power is 625 BHP: 2050 RPM with the mixtures in AUTO LEAN. Normal cruise fuel consumption is 93.75 gallons per hour.', 'Level-off sequence:'],
          bullets: [
            'Hold climb power until the airspeed reaches normal cruise speed.',
            'Set manifold pressure from the Cruise Power Control Chart (altitude and CAT).',
            'Mixtures to AUTO LEAN.',
            'Close the cowl flaps (adjust as required by CHT).',
            'Trim for level flight.',
          ],
          sources: [S('19.2', 'Cruise Power')],
        },
        { type: 'check', id: 'perf-power-check', title: 'Check: power settings', questionIds: ['PERF-001', 'PERF-002', 'PERF-003', 'PERF-004', 'PERF-005'] },
      ],
    },
    {
      id: 'perf-fuel',
      title: 'Holding and fuel consumption',
      pages: [
        {
          type: 'teach', id: 'perf-5', title: 'Holding power',
          body: ['For holding, use 2050 RPM and the manifold pressures below (ISA). Add about 0.5 in. MP for every 10 °C above ISA. Fuel flow is about 64 gallons per hour.'],
          facts: [
            { item: '1,000 ft', value: '22.4 in.', source: S('19.3', 'Holding') },
            { item: '3,000 ft', value: '22.0 in.', source: S('19.3', 'Holding') },
            { item: '5,000 ft', value: '21.7 in.', source: S('19.3', 'Holding') },
            { item: '7,000 ft', value: '21.3 in.', source: S('19.3', 'Holding') },
            { item: '9,000 ft', value: '21.0 in.', source: S('19.3', 'Holding') },
            { item: '11,000 ft', value: '20.6 in.', source: S('19.3', 'Holding') },
          ],
          sources: [S('19.3', 'Holding')],
        },
        {
          type: 'teach', id: 'perf-6', title: 'Fuel consumption',
          body: [
            'Fuel consumption per engine is 0.45 lb × BHP per hour. The manual’s total figures (both engines) work out at 6 lb per gallon. The average block-to-block consumption is 90 gallons per hour.',
          ],
          facts: [
            { item: '625 BHP/engine (cruise)', value: '93.75 GPH', source: S('19.3', 'Fuel Consumption') },
            { item: '700 BHP/engine (climb)', value: '105 GPH', source: S('19.3', 'Fuel Consumption') },
            { item: '800 BHP/engine', value: '120 GPH', source: S('19.3', 'Fuel Consumption') },
            { item: '1050 BHP/engine (METO)', value: '157.5 GPH', source: S('19.3', 'Fuel Consumption') },
            { item: '1200 BHP/engine (takeoff)', value: '180 GPH', source: S('19.3', 'Fuel Consumption') },
            { item: 'Minimum / max endurance', value: '49 GPH', source: S('19.3', 'Fuel Consumption') },
            { item: 'Average block-to-block', value: '90 GPH', source: S('19.2', 'General') },
          ],
          sources: [S('19.3', 'Fuel Consumption'), S('19.2', 'General')],
        },
        { type: 'check', id: 'perf-fuel-check', title: 'Check: holding and fuel', questionIds: ['PERF-006', 'PERF-007', 'PERF-008'] },
      ],
    },
    {
      id: 'perf-takeoff-climb',
      title: 'Takeoff, climb and single-engine performance',
      pages: [
        {
          type: 'teach', id: 'perf-7', title: 'Minimum takeoff distance',
          body: ['At 25,200 lb with no wind:'],
          facts: [
            { item: '1200 BHP (48 in./2700), sea level', value: '890 ft', source: S('19.2', 'Takeoff Performance') },
            { item: '1200 BHP, 5000 ft density altitude', value: '1140 ft', source: S('19.2', 'Takeoff Performance') },
            { item: '1050 BHP (42 in./2550), sea level', value: '1070 ft', source: S('19.2', 'Takeoff Performance') },
            { item: '1050 BHP, 5000 ft density altitude', value: '1370 ft', source: S('19.2', 'Takeoff Performance') },
          ],
          sources: [S('19.2', 'Takeoff Performance')],
        },
        {
          type: 'teach', id: 'perf-8', title: 'Two-engine climb',
          body: ['Maximum rate of climb, gear up, sea level, standard day:'],
          facts: [
            { item: '1200 BHP/engine', value: '1410 FPM', source: S('19.2', 'Climb Performance') },
            { item: '1050 BHP/engine', value: '1220 FPM', source: S('19.2', 'Climb Performance') },
            { item: 'Service ceiling (two engines)', value: '24,800 ft', source: S('19.4', 'Operational Ceilings') },
            { item: 'Absolute ceiling (two engines)', value: '26,500 ft', source: S('19.4', 'Operational Ceilings') },
          ],
          sources: [S('19.2', 'Climb Performance'), S('19.4', 'Operational Ceilings')],
        },
        {
          type: 'teach', id: 'perf-9', title: 'Single-engine climb',
          body: ['Standard day, critical engine inoperative and its propeller feathered, 25,200 lb, METO power:'],
          facts: [
            { item: 'Sea level', value: '425 FPM', source: S('19.3', 'Single Engine Operation') },
            { item: '6,300 ft', value: '200 FPM', source: S('19.3', 'Single Engine Operation') },
            { item: '9,200 ft', value: '100 FPM', source: S('19.3', 'Single Engine Operation') },
            { item: '10,800 ft', value: '50 FPM', source: S('19.3', 'Single Engine Operation') },
            { item: '12,500 ft', value: 'Absolute ceiling', source: S('19.4', 'Operational Ceilings') },
          ],
          sources: [S('19.3', 'Single Engine Operation'), S('19.4', 'Operational Ceilings')],
        },
        { type: 'check', id: 'perf-tc-check', title: 'Check: takeoff and climb', questionIds: ['PERF-009', 'PERF-010', 'PERF-011'] },
      ],
    },
    {
      id: 'perf-descent',
      title: 'Descent and rough air',
      pages: [
        {
          type: 'teach', id: 'perf-10', title: 'Descent',
          body: [
            'Normally descend at about 300 FPM, at 135 to 185 KIAS depending on the rate needed to reach the airport at the right altitude.',
            'Keep cruise power. Reduce throttle to hold cruise manifold pressure as you descend, and do not let it exceed the normal cruise setting. Leave the mixtures in AUTO LEAN until the Approach Checklist.',
          ],
          sources: [S('19.3', 'Descent')],
        },
        {
          type: 'teach', id: 'perf-11', title: 'Rough air',
          body: [
            'In rough air or turbulence, encountered or expected, slow to VA, 120 knots.',
            'Do not lower the gear or flaps in severe turbulence, unless you need more power to keep the minimum cylinder head temperature.',
          ],
          sources: [S('19.3', 'Rough Air Procedure')],
        },
        { type: 'check', id: 'perf-desc-check', title: 'Chapter check: performance', questionIds: ['PERF-012', 'PERF-013', 'PERF-014'] },
      ],
    },
  ],
};

export const performanceQuestions = [
  q('PERF-001', 'State normal climb power', 'limit', 'What is normal climb power?',
    ['700 BHP: 2050 RPM, AUTO RICH, MP from the climb chart', '800 BHP: 36 in. / 2350 RPM, AUTO LEAN', '625 BHP: 2050 RPM, AUTO LEAN', '1050 BHP: 42 in. / 2550 RPM'], 0,
    'GTM 19.2: normal climb power produces 700 HP at 2050 RPM with the mixture in AUTO RICH; MP is set from the climb chart by pressure altitude and CAT.', S('19.2', 'Climb Power')),
  q('PERF-002', 'State normal cruise power', 'limit', 'What is normal cruise power?',
    ['625 BHP: 2050 RPM, AUTO LEAN', '700 BHP: 2050 RPM, AUTO RICH', '625 BHP: 2350 RPM, AUTO RICH', '800 BHP: 2050 RPM, AUTO LEAN'], 0,
    'GTM 19.2: normal cruise power produces 625 HP at 2050 RPM with the mixture in AUTO LEAN (93.75 GPH).', S('19.2', 'Cruise Power')),
  q('PERF-003', 'Read the climb chart', 'indication', 'Climbing through 4,000 ft pressure altitude with a CAT of +10 °C, what manifold pressure does the climb chart give?',
    ['32.8 in.', '33.2 in.', '32.3 in.', '31.4 in.'], 0,
    'GTM 19.2 climb chart, 4,000 ft row, +10 °C column: 32.8 in. (2050 RPM, AUTO RICH).', S('19.2', 'Climb Power Chart')),
  q('PERF-004', 'Know when to readjust climb MP', 'mc', 'During a climb, when must manifold pressure be readjusted?',
    ['At least every 1000 ft, and whenever CAT changes or is adjusted', 'Only at the top of climb', 'Every 5000 ft', 'Only if CHT exceeds limits'], 0,
    'GTM 19.2: adjust at least every 1000 ft change in altitude and when a change occurs or an adjustment is made in CAT.', S('19.2', 'Climb Power')),
  q('PERF-005', 'Order the level-off', 'scenario', 'You reach cruise altitude. What do you do first?',
    ['Keep climb power until airspeed reaches normal cruise speed', 'Immediately set cruise MP and AUTO LEAN', 'Close the cowl flaps, then reduce power', 'Reduce RPM to 1700'], 0,
    'GTM 19.2: maintain climb power during level-off until airspeed reaches normal cruising speed; then set cruise MP, AUTO LEAN, close cowl flaps (as CHT requires), trim.', S('19.2', 'Cruise Power')),
  q('PERF-006', 'Set holding power', 'limit', 'Holding at 5000 ft on a day 10 °C warmer than ISA, at 2050 RPM. About what manifold pressure?',
    ['About 22.2 in.', '21.7 in.', 'About 21.2 in.', '25.0 in.'], 0,
    'GTM 19.3: 21.7 in. at 5000 ft (ISA), plus about 0.5 in. for each 10 °C above ISA → about 22.2 in. Fuel flow about 64 GPH.', S('19.3', 'Holding')),
  q('PERF-007', 'Apply the fuel consumption formula', 'mc', 'The manual’s fuel consumption formula per engine is:',
    ['0.45 lb × BHP per hour', '0.55 lb × BHP per hour', '0.45 gal × BHP per hour', '6 lb × BHP per hour'], 0,
    'GTM 19.3: 0.45 lb × BHP. Example: 625 BHP × 0.45 = 281.25 lb/h per engine; both engines 562.5 lb/h ÷ 6 lb/gal = 93.75 GPH.', S('19.3', 'Fuel Consumption')),
  q('PERF-008', 'Recall planning fuel flows', 'mc', 'What is the average block-to-block fuel consumption given for the R-1830-92?',
    ['90 GPH', '64 GPH', '105 GPH', '49 GPH'], 0,
    'GTM 19.2: average block-to-block consumption is 90 GPH. 64 GPH is holding, 105 climb, 49 minimum/max endurance.', S('19.2', 'General')),
  q('PERF-009', 'Recall takeoff distances', 'mc', 'At 25,200 lb, no wind, sea level, what is the minimum takeoff distance at 42 in. / 2550 RPM (1050 BHP)?',
    ['1070 ft', '890 ft', '1140 ft', '1370 ft'], 0,
    'GTM 19.2: 1050 BHP: 1070 ft (SL), 1370 ft (5000 ft DA). 1200 BHP: 890 ft (SL), 1140 ft (5000 ft DA).', S('19.2', 'Takeoff Performance')),
  q('PERF-010', 'Know single-engine climb', 'scenario', 'Standard day, 25,200 lb, one engine feathered, METO power. About what climb rate is available at 6,300 ft?',
    ['200 FPM', '425 FPM', '100 FPM', '50 FPM'], 0,
    'GTM 19.3: SL 425, 6,300 ft 200, 9,200 ft 100, 10,800 ft 50 FPM; absolute ceiling 12,500 ft.', S('19.3', 'Single Engine Operation')),
  q('PERF-011', 'State ceilings', 'limit', 'What is the single-engine absolute ceiling, and the two-engine service ceiling?',
    ['12,500 ft; 24,800 ft', '10,800 ft; 26,500 ft', '12,500 ft; 26,500 ft', '9,200 ft; 24,800 ft'], 0,
    'GTM 19.4: single-engine absolute ceiling 12,500 ft; two engines: service 24,800 ft, absolute 26,500 ft.', S('19.4', 'Operational Ceilings')),
  q('PERF-012', 'Manage descent power', 'mc', 'During a normal descent, how is power managed?',
    ['Keep cruise power; reduce throttle to hold cruise MP; AUTO LEAN until the Approach Checklist', 'Idle power, mixtures AUTO RICH at top of descent', 'Climb power with cowl flaps open', 'Reduce RPM to 1700 and hold 30 in.'], 0,
    'GTM 19.3: maintain cruise power; reduce throttles to keep cruise MP as altitude decreases; do not exceed normal cruise MP; AUTO LEAN until the Approach Checklist.', S('19.3', 'Descent')),
  q('PERF-013', 'State normal descent profile', 'mc', 'What is the normal descent rate and speed range?',
    ['About 300 FPM at 135–185 KIAS', 'About 1000 FPM at 120 KIAS', 'About 500 FPM at 105 KIAS', 'About 300 FPM at 105–120 KIAS'], 0,
    'GTM 19.3: descend at about 300 FPM; airspeeds normally 135–185 KIAS.', S('19.3', 'Descent')),
  q('PERF-014', 'Apply the rough-air procedure', 'scenario', 'Severe turbulence is forecast ahead. What does the manual say?',
    ['Slow to VA 120 kt; do not extend gear or flaps unless needed to keep minimum CHT', 'Slow to 99 kt and extend half flaps', 'Extend the gear to stabilize the airplane', 'Keep cruise speed; VA does not apply at cruise power'], 0,
    'GTM 19.3: reduce to VA (120 kt). Do not lower gear or flaps in severe turbulence unless needed to raise power for minimum CHT.', S('19.3', 'Rough Air Procedure')),
];

export const performanceCoverage = [
  C('19.2', 'General: R-1830-92 average fuel consumption', 'covered', ['perf-fuel']),
  C('19.2', 'Operation speeds', 'needs-review', ['gen-speeds'], 'Taught in Aircraft familiarization (same list as GTM 1.3). 1.3 VSO listed as 75 KIAS; 1.3 × 64 = 83.'),
  C('19.2', 'Takeoff performance', 'covered', ['perf-takeoff-climb']),
  C('19.2', 'Climb power and climb power chart', 'covered', ['perf-power']),
  C('19.2', 'Climb performance', 'covered', ['perf-takeoff-climb']),
  C('19.2', 'Cruise power and level-off', 'covered', ['perf-power']),
  C('19.3', 'Cruise power control chart', 'covered', ['perf-power']),
  C('19.3', 'Holding', 'covered', ['perf-fuel']),
  C('19.3', 'Fuel consumption', 'covered', ['perf-fuel']),
  C('19.3', 'Descent', 'covered', ['perf-descent']),
  C('19.3', 'Rough air procedure', 'covered', ['perf-descent']),
  C('19.3', 'Single engine operation', 'covered', ['perf-takeoff-climb']),
  C('19.3', 'Limitations: powerplant', 'covered', ['perf-power']),
  C('19.4', 'Operational ceilings', 'covered', ['perf-takeoff-climb']),
  C('19.4', 'Crosswind / tailwind limits', 'covered', ['gen-speeds'], 'Same as GTM 1.4; taught in Aircraft familiarization.'),
  C('19.4', 'V speeds', 'needs-review', ['gen-speeds'], 'VLO 84 here vs 126 in GTM 1.4. Others agree.'),
];
