import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';

const S = ref('GTM-18');
const V = 'gtm-r1830';
const q = makeQ('weight', V);
const C = cov('GTM-18');

export const weightChapter: Chapter = {
  id: 'weight',
  number: 0,
  title: 'Weight and balance',
  summary: 'Loading objectives, structural and gross takeoff weight limits, CG limits in % MAC, compartment limits, ballast and the %MAC calculation.',
  sourceDocs: ['GTM-18'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'wb-limits',
      title: 'Weight limits',
      pages: [
        {
          type: 'teach', id: 'wb-1', title: 'Why load planning matters',
          body: ['Before every flight, loading must make sure that:'],
          bullets: [
            'The airplane is within the approved center of gravity limits.',
            'Maximum operating weights are not exceeded.',
            'Compartment maximum weights are not exceeded.',
            'All cargo is properly secured.',
          ],
          sources: [S('18.2', 'Introduction')],
        },
        {
          type: 'teach', id: 'wb-2', title: 'The weight and balance form',
          body: [
            'A Weight and Balance Form must be completed before takeoff on every flight. The Pilot in Command, or a designated agent, prepares it, completes every entry and verifies that all limitations are met.',
            'The manual’s operation is under Transport Category (SR-407) limitations, Aircraft Specification A-669 as amended, and the applicable FARs.',
          ],
          sources: [S('18.2', 'Operation'), S('18.2', 'Limitations')],
        },
        {
          type: 'teach', id: 'wb-3',
          varies: 'Structural weights might differ between airplanes and manuals (for example 24,400 lb maximum landing weight in one airline guide, 26,000 lb design gross weight in the C-47 manual). Use the limits of the airplane you fly.', title: 'Structural weight limits',
          body: ['Both structural limits are the same weight.'],
          facts: [
            { item: 'Maximum takeoff weight', value: '25,200 lb', source: S('18.2', 'Structural Weight Limits') },
            { item: 'Maximum landing weight', value: '25,200 lb', source: S('18.2', 'Structural Weight Limits') },
          ],
          sources: [S('18.2', 'Structural Weight Limits')],
        },
        {
          type: 'teach', id: 'wb-4', title: 'Maximum allowable takeoff weight',
          body: ['The maximum allowable gross takeoff weight for each flight is always the LOWEST of four:'],
          bullets: [
            'The structural weight limit.',
            'The maximum takeoff weight for the departure airport (runway and climb performance).',
            'The maximum landing weight for the destination, plus normal fuel and oil burned en route.',
            'The maximum climb/en-route weight that still gives the minimum rate of climb and en-route terrain clearance.',
          ],
          sources: [S('18.2', 'Gross Takeoff Weight Limitations')],
        },
        { type: 'check', id: 'wb-limits-check', title: 'Check: weight limits', questionIds: ['WB-001', 'WB-002', 'WB-003'] },
      ],
    },
    {
      id: 'wb-balance',
      title: 'Balance',
      pages: [
        {
          type: 'teach', id: 'wb-5',
          varies: 'CG limits might differ between airplanes, operators and manuals (11–28 % MAC in the GTM, 20–26.5 % in one airline guide). Use the limits of the airplane you fly.', title: 'CG limits',
          body: ['Center of gravity limits are given in percent of mean aerodynamic chord (% MAC).'],
          facts: [
            { item: 'Forward CG limit', value: '11.0 % MAC', source: S('18.2', 'Balance Limitations') },
            { item: 'Aft CG limit', value: '28.0 % MAC', source: S('18.2', 'Balance Limitations') },
          ],
          sources: [S('18.2', 'Balance Limitations')],
        },
        {
          type: 'teach', id: 'wb-6', title: 'Compartment limits',
          body: ['Maximum weight in each lettered compartment:'],
          facts: [
            { item: 'A', value: '600 lb', source: S('18.2', 'Weight Limitations') },
            { item: 'B', value: '800 lb', source: S('18.2', 'Weight Limitations') },
            { item: 'C', value: '1,000 lb', source: S('18.2', 'Weight Limitations') },
            { item: 'D & E', value: '3,000 lb', source: S('18.2', 'Weight Limitations') },
            { item: 'F', value: '2,300 lb', source: S('18.2', 'Weight Limitations') },
            { item: 'G', value: '1,300 lb', source: S('18.2', 'Weight Limitations') },
            { item: 'H', value: '520 lb', source: S('18.2', 'Weight Limitations') },
          ],
          review: 'GTM 18.2 lists “D & E” as 3,000 lb together; the compartment moment table on GTM 18.3 shows a 3,000 lb maximum for D and for E separately. Confirm whether 3,000 lb is a combined or per-compartment limit.',
          sources: [S('18.2', 'Weight Limitations'), S('18.3', undefined, 'DC-3 Compartment Moments')],
        },
        {
          type: 'teach', id: 'wb-7', title: 'Equipment and ballast',
          body: [
            'The manual’s airplane carries 220 lb of “justifiable aircraft equipment” at station 580.0: support equipment, tie-downs, a tow bar, tools and extra fluids.',
            'Ballast may be needed for an acceptable CG. A 55-gallon plastic drum in compartment H (station 580.0), not part of the 220 lb, can be filled with water on flights with no cargo or payload.',
          ],
          variant: V,
          sources: [S('18.2', 'Basic Empty Weight'), S('18.2', 'Ballast Requirements')],
        },
        {
          type: 'teach', id: 'wb-8', title: 'Moment limits',
          body: [
            'The manual gives the CG limits as moments (× 1000 in.-lb) that depend on gross weight (GWT):',
            'Aft limit = (0.263222 × GWT) − 3. Forward limit = (0.23955 × GWT) + 31.',
            'At 25,200 lb that gives an aft limit of 6,630 and a forward limit of 6,068, matching the quick-reference table. Verify actual limits in the AFM.',
          ],
          review: 'The formulas are labeled “CG Limit” but give moments (× 1000 in.-lb), matching the GTM 18.6 table. The table is titled for one registration; confirm the formulas apply to the airplane you fly.',
          sources: [S('18.2', 'Aft and Fwd Limits'), S('18.6', undefined, 'Aft & Fwd. CG Limits')],
        },
        {
          type: 'teach', id: 'wb-9', title: 'Turning moment into % MAC',
          body: [
            'X = actual loaded moment − forward limit moment. Y = aft limit moment − forward limit moment.',
            '% MAC = (X × 17 ÷ Y) + 11. The 17 is the span from 11 % to 28 %.',
            'Example at 25,200 lb: loaded moment 6,349. X = 6,349 − 6,068 = 281. Y = 6,630 − 6,068 = 562. % MAC = (281 × 17 ÷ 562) + 11 = 19.5 %.',
          ],
          sources: [S('18.5', undefined, '% MAC Worksheet')],
        },
        {
          type: 'teach', id: 'wb-10', title: 'Elevator trim from CG',
          body: ['The manual’s elevator trim table gives a takeoff trim setting for each CG: 0.5 unit per 1 % MAC, balanced (0.0) at 19 %.'],
          facts: [
            { item: '11 % MAC', value: '−4.0 ANU', source: S('18.5', undefined, 'Elevator Trim Table') },
            { item: '15 % MAC', value: '−2.0 ANU', source: S('18.5', undefined, 'Elevator Trim Table') },
            { item: '19 % MAC', value: '0.0 (balanced)', source: S('18.5', undefined, 'Elevator Trim Table') },
            { item: '23 % MAC', value: '2.0 AND', source: S('18.5', undefined, 'Elevator Trim Table') },
            { item: '28 % MAC', value: '4.5 AND', source: S('18.5', undefined, 'Elevator Trim Table') },
          ],
          review: 'ANU/AND are not defined in the extracted text (presumably airplane nose up/down), and the table is listed in the contents under one registration. Confirm before use.',
          sources: [S('18.5', undefined, 'Elevator Trim Table')],
        },
        { type: 'check', id: 'wb-bal-check', title: 'Chapter check: weight and balance', questionIds: ['WB-004', 'WB-005', 'WB-006', 'WB-007', 'WB-008'] },
      ],
    },
  ],
};

export const weightQuestions = [
  q('WB-001', 'State structural weights', 'limit', 'What are the maximum takeoff and landing weights?',
    ['25,200 lb and 25,200 lb', '26,900 lb and 25,200 lb', '25,200 lb and 24,400 lb', '28,000 lb and 26,000 lb'], 0,
    'GTM 18.2: maximum takeoff weight 25,200 lb; maximum landing weight 25,200 lb.', S('18.2', 'Structural Weight Limits')),
  q('WB-002', 'Determine allowable takeoff weight', 'scenario', 'Structural limit 25,200 lb; runway/climb limit 24,600 lb; destination landing limit plus burn 25,800 lb; en-route climb limit 25,000 lb. What is the maximum allowable takeoff weight?',
    ['24,600 lb', '25,000 lb', '25,200 lb', '25,800 lb'], 0,
    'GTM 18.2: the maximum allowable gross takeoff weight is always the lowest of the four conditions: here 24,600 lb.', S('18.2', 'Gross Takeoff Weight Limitations')),
  q('WB-003', 'Know who prepares the form', 'mc', 'When and by whom must the Weight and Balance Form be completed?',
    ['Before takeoff on every flight, by the PIC or a designated agent', 'Once a day, by maintenance', 'Only when cargo is carried, by the loadmaster', 'Only above 24,000 lb, by the First Officer'], 0,
    'GTM 18.2: a Weight and Balance Form must be completed prior to takeoff for each flight, prepared by the PIC or designated agent.', S('18.2', 'Operation')),
  q('WB-004', 'State CG limits', 'limit', 'What are the CG limits?',
    ['11.0 % to 28.0 % MAC', '15.0 % to 30.0 % MAC', '11.0 % to 32.0 % MAC', '19.0 % to 28.0 % MAC'], 0,
    'GTM 18.2: forward 11.0 % MAC, aft 28.0 % MAC.', S('18.2', 'Balance Limitations')),
  q('WB-005', 'Apply compartment limits', 'limit', 'What is the maximum weight in compartment H?',
    ['520 lb', '600 lb', '1,300 lb', '800 lb'], 0,
    'GTM 18.2: compartment H 520 lb (A 600, B 800, C 1,000, D&E 3,000, F 2,300, G 1,300).', S('18.2', 'Weight Limitations')),
  q('WB-006', 'Calculate % MAC', 'scenario', 'Forward limit moment 6,068, aft limit moment 6,630, actual loaded moment 6,349 (all × 1000 in.-lb). What is the CG?',
    ['19.5 % MAC', '17.5 % MAC', '22.0 % MAC', '8.5 % MAC'], 0,
    'GTM 18.5: % MAC = (X × 17 / Y) + 11, X = 6,349 − 6,068 = 281, Y = 6,630 − 6,068 = 562 → 8.5 + 11 = 19.5 %.', S('18.5', undefined, '% MAC Worksheet')),
  q('WB-007', 'Use ballast correctly', 'scenario', 'A ferry flight carries no cargo or payload and the CG is unacceptable. What does the manual provide?',
    ['Fill the 55-gal plastic drum in compartment H with water as ballast', 'Load sandbags in compartment A', 'Carry extra fuel in the auxiliary tanks only', 'Move the 220 lb equipment to compartment C'], 0,
    'GTM 18.2: a 55-gallon plastic drum in compartment H (station 580.0) can be filled with water when no cargo or payload is carried.', S('18.2', 'Ballast Requirements')),
  q('WB-008', 'Read the trim table', 'indication', 'With the CG at 19 % MAC, what does the elevator trim table give?',
    ['0.0 (balanced)', '−4.0 ANU', '4.5 AND', '2.0 AND'], 0,
    'GTM 18.5 elevator trim table: 19 % = 0.0 balanced; 11 % = −4.0 ANU; 28 % = 4.5 AND.', S('18.5', undefined, 'Elevator Trim Table')),
];

export const weightCoverage = [
  C('18.2', 'Introduction: loading objectives', 'covered', ['wb-limits']),
  C('18.2', 'Basic empty weight; 220 lb equipment', 'covered', ['wb-balance']),
  C('18.2', 'W&B form; aft/fwd limit formulas', 'needs-review', ['wb-limits', 'wb-balance'], 'Formulas labeled “CG limit” give moments (× 1000 in.-lb).'),
  C('18.2', 'Structural and gross takeoff weight limits', 'covered', ['wb-limits']),
  C('18.2', 'Balance limitations, ballast, compartment limits', 'needs-review', ['wb-balance'], 'D & E listed together as 3,000 lb on 18.2; separate 3,000 lb maxima on 18.3.'),
  C('18.3', 'Compartment moments table', 'needs-review', [], 'Not taught as a lookup. Header says “x1000 ft.-lbs.” but the values are inch-pounds ÷ 1000 (e.g. 100 lb × 70 in = 7). Arms: A 70, B 115, C 154, D 226, E 323, F 411, G 493, H 569 in.'),
  C('18.4', 'Weight & balance worksheet (one registration)', 'not-applicable', [], 'Tail-number specific (basic empty weight and moment of one airplane). Excluded: the course covers the generic DC-3.'),
  C('18.5', '% MAC worksheet and elevator trim table', 'needs-review', ['wb-balance'], 'Listed under one registration; ANU/AND not defined in the text.'),
  C('18.6', 'Aft & forward CG limit moments table', 'covered', ['wb-balance'], 'Used only to check the formula values at 25,200 lb.'),
];
