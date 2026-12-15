import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';

const S = ref('GTM-01');
const V = 'gtm-r1830';
const q = makeQ('general', V);
const C = cov('GTM-01');

export const generalChapter: Chapter = {
  id: 'general',
  number: 1,
  title: 'Aircraft familiarization',
  summary: 'The airplane, its structure, dimensions, flight characteristics, speeds and airframe limits.',
  sourceDocs: ['GTM-01'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'gen-airplane',
      title: 'The airplane',
      pages: [
        {
          type: 'teach', id: 'gen-1',
          varies: 'Engine model differs between DC-3s and C-47s: the R-1830-92 here is the GTM configuration. Other C-47 airplanes use the -90C (two-speed supercharger) or -90D, and some airline airplanes have S1C3G engines. Check the airplane you fly.', title: 'Douglas DC-3 at a glance',
          body: [
            'The DC-3 is an all-metal, low-wing twin. This course follows the configuration in the Ground Training Manual: two Pratt & Whitney R-1830-92 engines, each rated by the manual at 1200 shaft horsepower.',
            'It is certified for day and night operations under VFR or IFR.',
          ],
          sources: [S('1.2', 'Airplane')],
        },
        {
          type: 'teach', id: 'gen-1b', title: 'Known icing: only some aircraft',
          body: ['Some DC-3 aircraft are also certified for flight in known icing conditions. Check the certification of the airplane you fly; do not assume it.'],
          variant: 'gtm-icing',
          sources: [S('1.2', 'Airplane')],
        },
        {
          type: 'teach', id: 'gen-2', title: 'Fuselage compartments',
          body: ['The fuselage is semi-monocoque, 64 feet 5 inches long, and divided into lettered compartments:'],
          bullets: ['Cockpit: compartments A–B', 'Forward cargo: compartment C', 'Main cabin: compartments D–G', 'Rear cargo: compartment H'],
          figure: { kind: 'manual-figure', id: 'mf-gen-cargo', caption: 'Cargo Compartment Sections (diagram)', source: S('1.8', undefined, 'Cargo Compartment Sections'), status: 'missing-extract' },
          sources: [S('1.2', 'Fuselage'), S('1.8', undefined, 'Cargo Compartment Sections')],
          review: 'Discrepancy: the text gives the fuselage length as 64 ft 5 in (GTM 1.2, 1.3); the side-profile diagram is labeled 64′ 5½″ (GTM 1.5).',
        },
        {
          type: 'teach', id: 'gen-3', title: 'Wing',
          body: [
            'The wing is all aluminum: a center section and two outer panels. The center section is attached to the fuselage by eight vertical fittings and has three main spars and an auxiliary spar. The outer panels have three spars.',
            'Outer panels bolt to the center section with steel bolts and elastic stop nuts; a floating rib between them spreads the stresses evenly. The tips are attached with machine screws.',
          ],
          sources: [S('1.2', 'Wing')],
        },
        {
          type: 'teach', id: 'gen-4', title: 'Nacelles and gear-up protection',
          body: [
            'The two nacelles are permanently attached to the wing center section.',
            'Each nacelle has two rubber fittings that the landing gear axle rests against when retracted. They support the gear and protect the nacelle structure if the airplane lands with the gear retracted.',
          ],
          sources: [S('1.2', 'Wing')],
        },
        {
          type: 'teach', id: 'gen-5', title: 'Fabric-covered control surfaces',
          body: ['The primary flight controls (ailerons, elevators and rudder) are aluminum alloy frames covered with treated poly-fiber fabric.'],
          sources: [S('1.2', 'Wing')],
        },
        {
          type: 'teach', id: 'gen-6', title: 'Tail',
          body: [
            'The empennage is the vertical and horizontal stabilizers, the elevators and the rudder. With the tail on the ground and normal strut extension, the tail assembly is 14 ft 11 in tall.',
            'The horizontal stabilizer is two interchangeable aluminum halves, each with a removable tip; the elevators bolt to it with four hinge brackets. The vertical stabilizer has a removable tip; the rudder is bolted to it with two hinged fittings.',
          ],
          sources: [S('1.2', 'Tail')],
        },
        { type: 'check', id: 'gen-air-check', title: 'Check: the airplane', questionIds: ['GEN-001', 'GEN-002', 'GEN-003', 'GEN-004', 'GEN-005'] },
      ],
    },
    {
      id: 'gen-dims',
      title: 'Dimensions and ground clearances',
      pages: [
        {
          type: 'teach', id: 'gen-7', title: 'Main dimensions',
          body: ['Key dimensions and areas from the manual:'],
          facts: [
            { item: 'Wing span', value: '95 ft', source: S('1.3', 'Dimensions and Areas') },
            { item: 'Fuselage length', value: '64 ft 5 in', source: S('1.3', 'Dimensions and Areas') },
            { item: 'Tail height', value: '14 ft 11 in', source: S('1.3', 'Dimensions and Areas') },
            { item: 'Fuselage height (tail down)', value: '16 ft 11½ in', source: S('1.3', 'Dimensions and Areas') },
            { item: 'Total wing area (incl. ailerons)', value: '987 sq ft', source: S('1.3', 'Dimensions and Areas') },
            { item: 'MAC', value: '138.1 in', source: S('1.3', 'Dimensions and Areas') },
            { item: 'Wing flap area (total)', value: '83.5 sq ft', source: S('1.3', 'Dimensions and Areas') },
            { item: 'Wing loading at MTOW', value: '25.5 lb/sq ft', source: S('1.3', 'Dimensions and Areas') },
            { item: 'T/O power loading at MTOW', value: '12.9 lb per HP', source: S('1.3', 'Dimensions and Areas') },
          ],
          figure: { kind: 'manual-figure', id: 'mf-gen-profile', caption: 'DC-3 Side Profile and Front Profile (diagrams)', source: S('1.5', undefined, 'DC-3 Side Profile'), status: 'missing-extract' },
          sources: [S('1.3', 'Dimensions and Areas'), S('1.5', undefined, 'DC-3 Side Profile'), S('1.6', undefined, 'DC-3 Front Profile')],
        },
        {
          type: 'teach', id: 'gen-8', title: 'Prop clearance, struts and tires',
          body: ['Propeller tip clearance is only about 16 inches with normal tire pressures and strut extension. Check struts and tires on the walkaround.'],
          facts: [
            { item: 'Propeller tip to ground', value: '≈ 16 in', source: S('1.2', 'Propeller Tip Clearance') },
            { item: 'Main gear strut extension', value: '≈ 8 in', source: S('1.2', 'Normal Landing Gear Strut Extension') },
            { item: 'Tail wheel strut (fuselage bottom to top of tire)', value: '≈ 4½ in', source: S('1.2', 'Normal Landing Gear Strut Extension') },
            { item: 'Main gear tire pressure', value: '55–60 psi', source: S('1.3', 'Dimensions and Areas') },
            { item: 'Tail wheel tire pressure', value: '45–50 psi', source: S('1.3', 'Dimensions and Areas') },
          ],
          sources: [S('1.2'), S('1.3', 'Dimensions and Areas')],
        },
        {
          type: 'teach', id: 'gen-8b', title: 'Turning radius',
          body: ['The manual includes a turning radius diagram. Its values are not in the extracted text; open the source page to study it.'],
          figure: { kind: 'manual-figure', id: 'mf-gen-turn', caption: 'Turning Radius Diagram', source: S('1.7', 'Turning Radius Diagram'), status: 'missing-extract' },
          sources: [S('1.7', 'Turning Radius Diagram')],
        },
        { type: 'check', id: 'gen-dims-check', title: 'Check: dimensions', questionIds: ['GEN-006', 'GEN-007', 'GEN-008'] },
      ],
    },
    {
      id: 'gen-handling',
      title: 'Flight characteristics',
      pages: [
        {
          type: 'teach', id: 'gen-9', title: 'Stability and trim',
          body: ['The airplane is stable under all loading conditions. Elevator trim is sensitive: use it with caution.', 'These make the airplane nose heavy:'],
          bullets: ['Flaps down', 'Landing gear down', 'Cowl flaps OPEN', 'Single-engine operation (also needs 2½ to 3 degrees of rudder trim)'],
          sources: [S('1.3', 'Trim')],
        },
        {
          type: 'teach', id: 'gen-10', title: 'Stalls',
          body: ['General buffeting warns of an impending stall. Power-off, the airplane has no tendency to roll when stalled and recovery is normal; holding it in the stall causes severe tail buffeting.'],
          bullets: [
            'Power on, it stalls at speeds well below the stall chart values, with a definite tendency to roll or snap roll.',
            'With cowl flaps OPEN, early buffeting from cowl flap drag can be confused with stall buffet.',
            'Recover with normal stall recovery procedures, gently but firmly.',
          ],
          sources: [S('1.3', 'Stalls')],
        },
        {
          type: 'teach', id: 'gen-11', title: 'Spins, acrobatics, diving',
          body: ['If an inadvertent spin occurs, recovery is normal.', 'Acrobatics are prohibited. Diving is prohibited. Do not load the airplane with high acceleration in steep turns.'],
          sources: [S('1.3', 'Spins'), S('1.4', 'Limitations')],
        },
        { type: 'check', id: 'gen-hand-check', title: 'Check: flight characteristics', questionIds: ['GEN-009', 'GEN-010', 'GEN-011'] },
      ],
    },
    {
      id: 'gen-speeds',
      title: 'Speeds and limits',
      pages: [
        {
          type: 'teach', id: 'gen-12', title: 'Normal operating speeds',
          body: ['Speeds the manual gives for normal operations (KIAS):'],
          facts: [
            { item: 'Normal climb', value: '115', source: S('1.3', 'Speeds') },
            { item: 'Single-engine cruise', value: '115–120', source: S('1.3', 'Speeds') },
            { item: 'Instrument holding', value: '105–120', source: S('1.3', 'Speeds') },
            { item: 'Instrument approach', value: '105', source: S('1.3', 'Speeds') },
            { item: 'Instrument final approach', value: '88–100', source: S('1.3', 'Speeds') },
            { item: 'Over the fence', value: '84', source: S('1.3', 'Speeds') },
            { item: '1.3 VSO (short-field landing)', value: '75', source: S('1.3', 'Speeds') },
          ],
          sources: [S('1.3', 'Operations — Speeds'), { doc: 'GTM-19', page: '19.2', section: 'Speeds' }],
          review: 'The manual lists 1.3 VSO (short-field landing) as 75 KIAS in GTM 1.3 and GTM 19.2, but 1.3 × VSO 64 = 83 KIAS, which is close to the 84 KIAS over-the-fence speed. Confirm the short-field figure against the AFM.',
        },
        {
          type: 'teach', id: 'gen-13', title: 'V-speeds: stall, control and takeoff',
          body: ['Limitation speeds (KIAS):'],
          facts: [
            { item: 'VSO', value: '64', source: S('1.4', 'Speeds') },
            { item: 'VS1', value: '68', source: S('1.4', 'Speeds') },
            { item: 'VMC', value: '76', source: S('1.4', 'Speeds') },
            { item: 'V1 / V2', value: '84', source: S('1.4', 'Speeds') },
            { item: 'VR', value: '84', source: S('1.4', 'Speeds') },
            { item: 'VX and VXSE', value: '84', source: S('1.4', 'Speeds') },
            { item: 'VY', value: '91', source: S('1.4', 'Speeds') },
            { item: 'VYSE', value: '95', source: S('1.4', 'Speeds') },
          ],
          sources: [S('1.4', 'Speeds')],
        },
        {
          type: 'teach', id: 'gen-14', title: 'V-speeds: structural, gear and flaps',
          body: ['Limitation speeds (KIAS):'],
          facts: [
            { item: 'VA', value: '120', source: S('1.4', 'Speeds') },
            { item: 'VNO', value: '158', source: S('1.4', 'Speeds') },
            { item: 'VNE', value: '190', source: S('1.4', 'Speeds') },
            { item: 'VLO', value: '126 (GTM 19.4 lists 84; see note)', source: S('1.4', 'Speeds') },
            { item: 'VLE', value: '148', source: S('1.4', 'Speeds') },
            { item: 'VF ¼ flaps', value: '135', source: S('1.4', 'Speeds') },
            { item: 'VF ½ flaps', value: '99', source: S('1.4', 'Speeds') },
            { item: 'VF full flaps', value: '97', source: S('1.4', 'Speeds') },
          ],
          sources: [S('1.4', 'Speeds'), { doc: 'GTM-19', page: '19.4', section: 'Speeds' }],
          review: 'VLO is 126 KIAS in GTM 1.4 but 84 KIAS in GTM 19.4; every other speed in the two lists agrees. Confirm VLO against the AFM.',
        },
        {
          type: 'teach', id: 'gen-15', title: 'Load limits',
          body: ['Maneuvering load limits:'],
          facts: [
            { item: 'Flaps up', value: '+2.83 G / −0.83 G', source: S('1.4', 'Load Limits') },
            { item: 'Flaps down', value: '+1.58 G / −0.44 G', source: S('1.4', 'Load Limits') },
          ],
          sources: [S('1.4', 'Load Limits')],
        },
        {
          type: 'teach', id: 'gen-16', title: 'Crosswind and tailwind',
          body: [
            'The critical crosswind component has not been determined. The maximum crosswind component under normal conditions is 13 knots.',
            'Landings have been demonstrated and approved with tailwind components up to 9 knots.',
          ],
          sources: [S('1.4', 'Crosswind Limits'), S('1.4', 'Tailwind Limits')],
        },
        { type: 'check', id: 'gen-spd-check', title: 'Chapter check: aircraft familiarization', questionIds: ['GEN-012', 'GEN-013', 'GEN-014', 'GEN-015', 'GEN-016', 'GEN-017', 'GEN-018', 'GEN-019'] },
      ],
    },
  ],
};

export const generalQuestions = [
  q('GEN-001', 'Identify the engines', 'mc', 'Which engines does the GTM configuration use?', ['Wright R-1820', 'Pratt & Whitney R-1830-92', 'Pratt & Whitney R-2800', 'Pratt & Whitney PT6A'], 1, 'GTM 1.2: two Pratt & Whitney 1830-92 engines, 1200 shaft horsepower each.', S('1.2', 'Airplane')),
  q('GEN-002', 'Name the fuselage compartments', 'identify', 'Which compartment is the rear cargo compartment?', ['C', 'D', 'G', 'H'], 3, 'Cockpit A–B, forward cargo C, main cabin D–G, rear cargo H.', S('1.2', 'Fuselage')),
  q('GEN-003', 'Describe wing construction', 'mc', 'How many spars does the wing center section have?', ['Two main spars and two auxiliary spars', 'Three main spars and an auxiliary spar', 'Three main spars with no auxiliary spar', 'A single box spar with stringers'], 1, 'The center section has three main spars and an auxiliary spar; the outboard panels have three spars.', S('1.2', 'Wing')),
  q('GEN-004', 'Explain gear-up protection', 'mc', 'What protects the nacelle structure in a gear-up landing?', ['Steel skid plates bolted under each nacelle', 'Two rubber fittings in each nacelle that the gear axle rests against', 'Reinforced skin panels with crush ribs behind the cowling', 'The partially exposed propeller hub and cowl ring'], 1, 'Each nacelle has two rubber fittings the axle rests on when retracted; they support the gear and protect the nacelle if landed gear-up.', S('1.2', 'Wing')),
  q('GEN-005', 'Describe control surfaces', 'mc', 'What are the primary flight control surfaces made of?', ['All-aluminum skin riveted to light alloy ribs', 'Aluminum alloy frames covered with treated poly-fiber fabric', 'Wooden frames covered with doped linen', 'Steel tube frames with an aluminum skin'], 1, 'Ailerons, elevators and rudder are aluminum alloy frames covered with treated poly-fiber fabric.', S('1.2', 'Wing')),
  q('GEN-006', 'State wing span', 'limit', 'What is the DC-3 wing span?', ['64 ft 5 in', '87 ft', '95 ft', '105 ft'], 2, 'Wing span 95 feet; fuselage length 64 ft 5 in.', S('1.3', 'Dimensions and Areas')),
  q('GEN-007', 'State prop clearance', 'limit', 'Approximately how much propeller tip clearance is there with normal tires and struts?', ['8 in', '16 in', '24 in', '36 in'], 1, 'About 16 inches. Normal main strut extension is about 8 inches.', S('1.2', 'Propeller Tip Clearance')),
  q('GEN-008', 'State tire pressures', 'limit', 'What is the main gear tire pressure range?', ['45–50 psi', '55–60 psi', '70–75 psi', '30–35 psi'], 1, 'Main gear 55–60 psi; tail wheel 45–50 psi.', S('1.3', 'Dimensions and Areas')),
  q('GEN-009', 'Predict trim changes', 'scenario', 'Which of these does NOT create a nose-heavy tendency?', ['Lowering the flaps', 'Extending the landing gear', 'Closing the cowl flaps', 'Single-engine operation'], 2, 'Flaps down, gear down, cowl flaps OPEN and single-engine operation all make it nose heavy. Closing cowl flaps is not listed.', S('1.3', 'Trim')),
  q('GEN-010', 'Recognize power-on stall behavior', 'scenario', 'What does the manual warn about power-on stalls?', ['No tendency to roll', 'They occur above chart speeds', 'They occur well below chart speeds with a definite tendency to roll or snap roll', 'They cannot occur'], 2, 'With power on it stalls considerably below the stall chart speeds and has a definite tendency to roll or snap roll.', S('1.3', 'Stalls')),
  q('GEN-011', 'Distinguish stall buffet', 'indication', 'What can be confused with stall buffet?', ['Propeller overspeed vibration at high RPM', 'Early buffeting from open cowl flaps', 'Gear warning horn resonance in the cockpit', 'Aileron flutter near VNE'], 1, 'With cowl flaps OPEN, early buffeting due to cowl flap drag may be confused with the stall buffet.', S('1.3', 'Stalls')),
  q('GEN-012', 'State VMC', 'limit', 'What is VMC?', ['64 KIAS', '76 KIAS', '84 KIAS', '95 KIAS'], 1, 'VMC 76 KIAS (GTM 1.4).', S('1.4', 'Speeds')),
  q('GEN-013', 'State VYSE', 'limit', 'What is VYSE?', ['84 KIAS', '91 KIAS', '95 KIAS', '115 KIAS'], 2, 'VYSE 95 KIAS; VY 91; VX and VXSE 84.', S('1.4', 'Speeds')),
  q('GEN-014', 'State VLE', 'limit', 'What is VLE, the maximum speed with the landing gear extended?', ['126 KIAS', '135 KIAS', '148 KIAS', '158 KIAS'], 2, 'VLE 148 KIAS (GTM 1.4 and GTM 19.4 agree). VLO is not asked here because the two lists disagree (126 vs 84).', S('1.4', 'Speeds')),
  q('GEN-015', 'State flap speeds', 'limit', 'What is the maximum speed with one-quarter flaps?', ['97 KIAS', '99 KIAS', '126 KIAS', '135 KIAS'], 3, 'VF: ¼ flaps 135, ½ flaps 99, full flaps 97 KIAS.', S('1.4', 'Speeds')),
  q('GEN-016', 'State VNE', 'limit', 'What is VNE?', ['158 KIAS', '175 KIAS', '190 KIAS', '210 KIAS'], 2, 'VNE 190 KIAS; VNO 158 KIAS.', S('1.4', 'Speeds')),
  q('GEN-017', 'State load limits', 'limit', 'What is the positive load limit with flaps up?', ['+1.58 G', '+2.83 G', '+3.8 G', '+2.0 G'], 1, 'Flaps up +2.83 / −0.83 G; flaps down +1.58 / −0.44 G.', S('1.4', 'Load Limits')),
  q('GEN-018', 'Apply wind limits', 'scenario', 'The crosswind component is 15 knots. What does the manual say?', ['Within limits: the critical component is 20 kt', 'Above the 13 kt maximum crosswind component under normal conditions', 'Allowed with full flaps', 'No crosswind limit exists'], 1, 'The critical crosswind component is not determined; the maximum under normal conditions is 13 knots.', S('1.4', 'Crosswind Limits')),
  q('GEN-019', 'State tailwind limit', 'limit', 'Landings are demonstrated and approved with tailwind components up to…', ['5 kt', '9 kt', '10 kt', '13 kt'], 1, 'Tailwind landings are demonstrated and approved up to 9 knots.', S('1.4', 'Tailwind Limits')),
];

export const generalCoverage = [
  C('1.2', 'Airplane (engines, certification)', 'covered', ['gen-airplane']),
  C('1.2', 'Fuselage', 'needs-review', ['gen-airplane'], 'Length 64′5″ in text vs 64′5½″ on side profile (1.5).'),
  C('1.2', 'Wing', 'covered', ['gen-airplane']),
  C('1.2', 'Tail', 'covered', ['gen-airplane']),
  C('1.2', 'Propeller tip clearance', 'covered', ['gen-dims']),
  C('1.2', 'Landing gear strut extension', 'covered', ['gen-dims']),
  C('1.3', 'Flight characteristics', 'covered', ['gen-handling']),
  C('1.3', 'Dimensions and areas', 'covered', ['gen-dims']),
  C('1.3', 'Operations speeds', 'needs-review', ['gen-speeds'], '1.3 VSO listed as 75 KIAS (also GTM 19.2); 1.3 × 64 = 83.'),
  C('1.3', 'Maximum endurance speed', 'covered', ['fuel-abnormal'], 'Taught in the Fuel chapter.'),
  C('1.4', 'Limitation speeds', 'needs-review', ['gen-speeds'], 'VLO 126 (GTM 1.4) vs 84 (GTM 19.4).'),
  C('1.4', 'Load limits', 'covered', ['gen-speeds']),
  C('1.4', 'Crosswind / tailwind limits', 'covered', ['gen-speeds']),
  C('1.5', 'Side profile', 'covered', ['gen-dims'], 'Figure shown.'),
  C('1.6', 'Front profile', 'covered', ['gen-dims'], 'Figure shown.'),
  C('1.7', 'Turning radius diagram', 'partial', ['gen-dims'], 'Diagram shown; its values are not quizzed.'),
  C('1.8', 'Cargo compartments', 'covered', ['gen-airplane'], 'Figure shown.'),
];
