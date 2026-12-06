import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';
import '../sims/deice';

const S = ref('GTM-10');
const V = 'gtm-r1830';
const q = makeQ('ice', V);
const C = cov('GTM-10');

export const iceChapter: Chapter = {
  id: 'ice',
  number: 0,
  title: 'Ice and rain protection',
  summary: 'Pneumatic de-ice boots, alcohol anti-ice for windshields and propellers, carburetor heat, windshield defrost and pitot heat. Includes the pneumatics system and a note on pressurization.',
  sourceDocs: ['GTM-10', 'GTM-09', 'GTM-12'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'ice-boots',
      title: 'Wing and empennage de-icing',
      pages: [
        {
          type: 'teach', id: 'ice-1', title: 'De-ice, not anti-ice',
          body: [
            'The wing and empennage de-icing system removes ice after it has formed. It does not prevent ice from forming.',
            'Rubber de-ice boots are on the leading edges of the inboard and outboard wing sections, the horizontal stabilizer sections and the vertical stabilizer.',
          ],
          sources: [S('10.2', 'Wing and Empennage De-Icing')],
        },
        {
          type: 'teach', id: 'ice-2', title: 'Boot sections and tubes',
          body: [
            'Each wing leading edge has two de-icing sections, inner and outer. Each wing section’s boot has three parallel tubes: upper, center and lower.',
            'The tail boots have a single tube.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-ice-boots', caption: 'Wing and Empennage De-Icing System (diagram)', source: S('10.4', undefined, 'Wing and Empennage De-Icing System'), status: 'missing-extract' },
          sources: [S('10.2', 'Wing and Empennage De-Icing'), S('10.4', undefined, 'Wing and Empennage De-Icing System')],
        },
        {
          type: 'teach', id: 'ice-3', title: 'Where the air comes from',
          body: [
            'The pneumatic system is used only for wing and empennage de-icing. Air pressure comes from the pressure port of each engine-driven vacuum pump.',
            'From the vacuum pump, the air passes through an oil separator, a check valve and an air filter, and then reaches the distributor valve.',
          ],
          bullets: ['Vacuum pump pressure port', 'Oil separator', 'Check valve', 'Air filter', 'Distributor valve → boots'],
          sources: [S('10.2', 'Wing and Empennage De-Icing'), { doc: 'GTM-09', page: '9.2', section: 'Introduction' }],
        },
        {
          type: 'teach', id: 'ice-4', title: 'The 40-second cycle',
          body: [
            'Once the pilot activates the system, the distributor valve works automatically. It sends air to each of five sets of boots for eight seconds. A full cycle of the whole airplane takes 40 seconds.',
            'Step through the order below.',
          ],
          sim: 'deiceCycle',
          facts: [
            { item: 'Interval per set of boots', value: '8 s', source: S('10.2', 'Wing and Empennage De-Icing') },
            { item: 'Complete cycle', value: '40 s', source: S('10.2', 'Wing and Empennage De-Icing') },
          ],
          sources: [S('10.2', 'Wing and Empennage De-Icing')],
        },
        {
          type: 'teach', id: 'ice-5', title: 'When to use the boots',
          body: [
            'Do not activate the boots until more than ¼ inch of ice has formed on any cockpit-representative surface. Activating them too early may make later selections ineffective.',
            'Do not delay once at least ¼ inch has accumulated: excessive build-up may prevent the boots from working properly.',
          ],
          review: 'GTM 10.3 says “more than ¼ inch” and then “at least ¼ inch”. Confirm the operator’s activation rule.',
          caution: 'Too early (under ¼ in.) or too late (excessive build-up) can both make the boots ineffective.',
          sources: [S('10.3', 'Operation · Wing and Empennage De-Icing')],
        },
        { type: 'check', id: 'ice-boots-check', title: 'Check: de-ice boots', questionIds: ['ICE-001', 'ICE-002', 'ICE-003', 'ICE-004', 'ICE-005', 'ICE-006'] },
      ],
    },
    {
      id: 'ice-alcohol',
      title: 'Windshield and propeller anti-icing',
      pages: [
        {
          type: 'teach', id: 'ice-6', title: 'Alcohol anti-ice',
          body: ['Isopropyl alcohol prevents ice from forming on each pilot’s windshield and on each propeller.'],
          bullets: ['Alcohol storage tank', 'System shutoff valve', 'Electric pump', 'Cockpit control switch', 'Variable output control'],
          sources: [S('10.2', 'Windshield and Propeller Anti-Icing')],
        },
        {
          type: 'teach', id: 'ice-7', title: 'Where the parts are',
          body: ['Locations from the manual:'],
          facts: [
            { item: 'Storage tank and shutoff valve', value: 'Companionway (tank ≈10 gal, vented overboard)', source: S('10.2', 'Windshield and Propeller Anti-Icing') },
            { item: 'Electric pump', value: 'Cockpit floor behind the Captain’s seat', source: S('10.2', 'Windshield and Propeller Anti-Icing') },
            { item: 'Pump circuit breaker', value: 'J-box in the companionway', source: S('10.2', 'Windshield and Propeller Anti-Icing') },
            { item: 'Control switch', value: 'Captain’s overhead panel', source: S('10.2', 'Windshield and Propeller Anti-Icing') },
            { item: 'Variable output control', value: 'Behind the Captain’s seat', source: S('10.2', 'Windshield and Propeller Anti-Icing') },
          ],
          sources: [S('10.2', 'Windshield and Propeller Anti-Icing')],
        },
        { type: 'check', id: 'ice-alc-check', title: 'Check: alcohol anti-ice', questionIds: ['ICE-007', 'ICE-008'] },
      ],
    },
    {
      id: 'ice-carb',
      title: 'Carburetor heat',
      pages: [
        {
          type: 'teach', id: 'ice-8', title: 'Carburetor heat is anti-ice',
          body: [
            'Carburetor heat is the primary way to avoid carburetor icing. It mixes engine heat with ram air to keep the carburetor air temperature above freezing.',
            'The carburetor heat control levers are on the right side of the control pedestal.',
            'Use it to prevent ice, not to remove it.',
          ],
          sources: [S('10.2', 'Carburetor Anti-Icing')],
        },
        {
          type: 'teach', id: 'ice-9', title: 'When and how much',
          body: [
            'Apply carburetor heat before operating in visible moisture when the OAT is 5 °C (40 °F) or below.',
            'If applied correctly before entering icing conditions, partial heat is enough to prevent ice in the carburetor throat and induction system. If ice is allowed to form, full heat may be needed to clear it.',
          ],
          facts: [{ item: 'Apply in visible moisture at OAT', value: '≤ 5 °C (40 °F)', source: S('10.2', 'Carburetor Anti-Icing') }],
          sources: [S('10.2', 'Carburetor Anti-Icing')],
        },
        {
          type: 'teach', id: 'ice-10', title: 'Mixture with carb heat',
          body: [
            'Place the mixtures in AUTO RICH before using carburetor heat. This is a limitation: AUTO RICH must be selected during carburetor heat operation.',
            'When heat is no longer needed, allow several minutes for the automatic mixture control to stabilize before returning the mixtures to AUTO LEAN.',
          ],
          caution: 'AUTO RICH must be selected during carburetor heat operation.',
          sources: [S('10.2', 'Carburetor Anti-Icing · Caution'), S('10.3', 'Limitations · Carburetor Heat')],
        },
        { type: 'check', id: 'ice-carb-check', title: 'Check: carburetor heat', questionIds: ['ICE-009', 'ICE-010', 'ICE-011'] },
      ],
    },
    {
      id: 'ice-defrost-pitot',
      title: 'Windshield defrost and pitot heat',
      pages: [
        {
          type: 'teach', id: 'ice-11', title: 'Windshield defrost',
          body: [
            'The windshield defrost valve is behind the First Officer’s seat. When opened, it sends heated air from the cabin heater system to the windshields. Each windshield duct has its own shutoff valve.',
          ],
          bullets: ['Cabin heater switch: ON', 'Defrost tube shutoff valve: OPEN'],
          sources: [S('10.2', 'Windshield Defrosting'), S('10.3', 'Operation · Windshield Defrosting')],
        },
        {
          type: 'teach', id: 'ice-12', title: 'Pitot heat',
          body: [
            'The pitot heads have electric heating elements controlled by two switches on the right overhead switch panel. An ammeter above each switch shows current flow.',
            'Use pitot heat in visible moisture, whatever the outside air temperature.',
          ],
          facts: [
            { item: 'Normal current, each heater', value: '2–5 A', source: S('10.3', 'Operation · Pitot/Static Anti-Icing') },
          ],
          sources: [S('10.2', 'Pitot/Static Anti-Icing'), S('10.3', 'Operation · Pitot/Static Anti-Icing')],
        },
        {
          type: 'teach', id: 'ice-13', title: 'Pitot heat indications and limits',
          body: [
            'In freezing temperatures or cold rain, the pitot heaters show slightly higher than normal current.',
            'Do not run the pitot/static heaters continuously on the ground unless needed to prevent ice formation.',
          ],
          sources: [S('10.3', 'Operation · Pitot/Static Anti-Icing'), S('10.3', 'Limitations · Pitot/Static Anti-Icing')],
        },
        {
          type: 'teach', id: 'ice-14', title: 'Pressurization',
          body: ['The DC-3 is unpressurized. The manual’s pressurization chapter has only that one statement.'],
          sources: [{ doc: 'GTM-12', page: '12.2', section: 'Introduction' }],
        },
        { type: 'check', id: 'ice-dp-check', title: 'Check: defrost and pitot heat', questionIds: ['ICE-012', 'ICE-013', 'ICE-014', 'ICE-015'] },
      ],
    },
  ],
};

export const iceQuestions = [
  q('ICE-001', 'State the purpose of the boots', 'mc', 'What does the wing and empennage boot system do?',
    ['Removes ice after it has formed', 'Prevents ice from forming on the leading edges', 'Heats the leading edges with engine exhaust', 'Sprays alcohol on the leading edges'], 0,
    'GTM 10.2: the system is installed “for the purpose of removing ice after it has been formed.”', S('10.2', 'Wing and Empennage De-Icing')),
  q('ICE-002', 'Identify the pneumatic air source', 'flow', 'Where does the air that inflates the de-ice boots come from?',
    ['The pressure port of each engine-driven vacuum pump', 'An engine bleed-air port on the supercharger', 'An electric air compressor in the companionway', 'The hydraulic accumulator'], 0,
    'GTM 10.2: air pressure is supplied from the pressure port of each engine-driven vacuum pump. GTM 9.2: the pneumatic system is used solely for de-icing.', S('10.2', 'Wing and Empennage De-Icing')),
  q('ICE-003', 'Trace the de-ice air path', 'flow', 'In what order does de-ice air pass through these components on its way to the distributor valve?',
    ['Oil separator → check valve → air filter', 'Air filter → check valve → oil separator', 'Check valve → oil separator → air filter', 'Oil separator → air filter → check valve'], 0,
    'GTM 10.2: from the vacuum pump through an oil separator, a check valve, an air filter, and finally to the distributor valve.', S('10.2', 'Wing and Empennage De-Icing')),
  q('ICE-004', 'State the de-ice cycle timing', 'limit', 'How long does each set of boots receive air, and how long is the complete cycle?',
    ['8 s each; 40 s total', '5 s each; 25 s total', '10 s each; 50 s total', '8 s each; 32 s total'], 0,
    'GTM 10.2: eight-second intervals to each of five sets of boots; complete cycle 40 seconds.', S('10.2', 'Wing and Empennage De-Icing')),
  q('ICE-005', 'Recall the boot inflation order', 'flow', 'Which boots inflate first in the de-ice cycle?',
    ['Center tubes of the outer wing sections', 'Center tubes of the inner wing sections', 'The three tail sections', 'Upper and lower tubes of the outer wing sections'], 0,
    'GTM 10.2 table: cycle 1 = center tubes, outer wings (L&R). The tail sections are last (cycle 5).', S('10.2', 'Wing and Empennage De-Icing')),
  q('ICE-006', 'Apply the ¼ inch rule', 'scenario', 'In cruise, a thin film of ice (well under ¼ in.) is forming on the cockpit-representative surface. What does the manual say about the boots?',
    ['Do not activate yet; wait for more than ¼ inch', 'Activate now to keep the leading edges clean', 'Activate and leave running continuously', 'The boots cannot be used once any ice has formed'], 0,
    'GTM 10.3: do not activate until more than ¼ inch of ice has formed; activating too early may make later selections ineffective. Do not delay once ¼ inch has accumulated.', S('10.3', 'Operation · Wing and Empennage De-Icing')),
  q('ICE-007', 'Identify the windshield and prop anti-ice fluid', 'mc', 'What protects the pilots’ windshields and the propellers from ice?',
    ['Isopropyl alcohol from a tank in the companionway', 'Heated air from the cabin heater only', 'Electric heating elements in the glass and blades', 'Pneumatic boots on the blades'], 0,
    'GTM 10.2: isopropyl alcohol prevents ice on each pilot’s windshield and each propeller; the tank (≈10 gal) and shutoff valve are in the companionway.', S('10.2', 'Windshield and Propeller Anti-Icing')),
  q('ICE-008', 'Locate alcohol system controls', 'identify', 'Where are the alcohol pump and the variable output control?',
    ['Pump on the floor behind the Captain’s seat; output control behind the Captain’s seat', 'Both on the right overhead switch panel', 'Pump in the companionway; output control on the pedestal', 'Pump behind the First Officer’s seat; output control on the Captain’s overhead'], 0,
    'GTM 10.2: pump on the cockpit floor behind the Captain’s seat (breaker in the companionway J-box); switch on the Captain’s overhead panel; variable output control behind the Captain’s seat.', S('10.2', 'Windshield and Propeller Anti-Icing')),
  q('ICE-009', 'State when to apply carburetor heat', 'limit', 'When should carburetor heat be applied?',
    ['Before operating in visible moisture with OAT 5 °C (40 °F) or below', 'Only after a drop in manifold pressure shows ice has formed', 'Whenever OAT is below 0 °C, moisture or not', 'Only on the ground before takeoff'], 0,
    'GTM 10.2: apply prior to operating in visible moisture when the OAT is 5 °C (40 °F) or below. It is an anti-icing system, not a de-icer.', S('10.2', 'Carburetor Anti-Icing')),
  q('ICE-010', 'Apply the carb heat mixture limitation', 'limit', 'What mixture setting must be used during carburetor heat operation?',
    ['AUTO RICH', 'AUTO LEAN', 'IDLE CUT-OFF', 'Any setting, as long as CHT stays in limits'], 0,
    'GTM 10.3 limitation: AUTO RICH must be selected during carburetor heat operation (also the caution on GTM 10.2).', S('10.3', 'Limitations · Carburetor Heat')),
  q('ICE-011', 'Return from carb heat correctly', 'scenario', 'You leave icing conditions and turn off carburetor heat. When may you return the mixtures to AUTO LEAN?',
    ['After several minutes, once the automatic mixture control has stabilized', 'Immediately, at the same time as the heat', 'Before turning off the heat', 'Only after landing'], 0,
    'GTM 10.2 caution: allow several minutes for the automatic mixture control to stabilize before resetting the mixtures to AUTO LEAN.', S('10.2', 'Carburetor Anti-Icing · Caution')),
  q('ICE-012', 'Set up windshield defrost', 'mc', 'Which actions provide windshield defrost?',
    ['Cabin heater switch ON; defrost tube shutoff valve OPEN', 'Alcohol pump ON; variable control to maximum', 'Pitot heater switches ON', 'Carburetor heat to full'], 0,
    'GTM 10.3: cabin heater switch ON, defrost tube shutoff valve OPEN. The valve, behind the F/O seat, sends heated cabin-heater air to the windshields (GTM 10.2).', S('10.3', 'Operation · Windshield Defrosting')),
  q('ICE-013', 'Know when pitot heat is required', 'mc', 'When should pitot heat be used?',
    ['In visible moisture, regardless of outside air temperature', 'Only below 5 °C OAT', 'Only on the ground before takeoff', 'Only after the airspeed indicator fails'], 0,
    'GTM 10.2: use pitot heat in visible moisture regardless of ambient outside air temperature.', S('10.2', 'Pitot/Static Anti-Icing')),
  q('ICE-014', 'Read pitot heat indications', 'indication', 'What is the normal current for each pitot heater, and what is expected in cold rain?',
    ['2–5 A; slightly higher in freezing temperatures or cold rain', '2–5 A; zero in cold rain', '10–15 A; slightly lower in cold rain', '0.5–1 A; unchanged in any conditions'], 0,
    'GTM 10.3: normal 2–5 amps each; in freezing temperatures or cold rain the heaters show slightly higher than normal amperage.', S('10.3', 'Operation · Pitot/Static Anti-Icing')),
  q('ICE-015', 'Apply the pitot heat ground limitation', 'limit', 'What is the limitation on pitot/static heat on the ground?',
    ['Do not operate continuously on the ground unless needed to prevent ice', 'Must be ON for all ground operations', 'May not be used at all on the ground', 'Limited to 5 minutes, then 10 minutes off'], 0,
    'GTM 10.3 limitation: do not operate the pitot/static heater continuously on the ground unless required to prevent ice formation.', S('10.3', 'Limitations · Pitot/Static Anti-Icing')),
];

export const iceCoverage = [
  C('10.2', 'Wing and empennage de-icing: boots, tubes, air source, 8 s / 40 s cycle and order', 'covered', ['ice-boots']),
  C('10.2', 'Windshield and propeller alcohol anti-icing', 'covered', ['ice-alcohol']),
  C('10.2', 'Carburetor anti-icing', 'covered', ['ice-carb']),
  C('10.2', 'Windshield defrosting', 'covered', ['ice-defrost-pitot']),
  C('10.2', 'Pitot/static anti-icing', 'covered', ['ice-defrost-pitot']),
  C('10.3', 'Operation: when to activate boots (¼ in.)', 'needs-review', ['ice-boots'], 'Text says “more than ¼ inch” in one sentence and “at least ¼ inch” in the next. The course teaches both as written; an instructor should confirm the operator’s rule.'),
  C('10.3', 'Operation: defrost, pitot heat amperage', 'covered', ['ice-defrost-pitot']),
  C('10.3', 'Limitations: carb heat AUTO RICH; pitot heat on ground', 'covered', ['ice-carb', 'ice-defrost-pitot']),
  C('10.4', 'Diagram: Wing and Empennage De-Icing System', 'partial', ['ice-boots'], 'Diagram not extracted (image only). The course uses a labeled schematic of the documented order; the manual figure is recorded as a missing asset.'),
  cov('GTM-09')('9.2', 'Pneumatics: used solely for wing and empennage de-icing', 'covered', ['ice-boots']),
  cov('GTM-12')('12.2', 'Pressurization: the DC-3 is unpressurized', 'covered', ['ice-defrost-pitot']),
];
