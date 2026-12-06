import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';

const S = ref('GTM-15');
const V = 'gtm-r1830';
const q = makeQ('controls', V);
const C = cov('GTM-15');

export const controlsChapter: Chapter = {
  id: 'controls',
  number: 0,
  title: 'Flight controls',
  summary: 'Primary controls, trim tabs, control locks, split flaps, flap relief valve and indicator.',
  sourceDocs: ['GTM-15'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'fc-primary',
      title: 'Primary controls and trim',
      pages: [
        {
          type: 'teach', id: 'fc-1', title: 'What moves, and how',
          body: [
            'The movable surfaces are two ailerons, the right aileron trim tab, two elevators, two elevator trim tabs, the rudder, the rudder trim tab and the wing flaps.',
            'All except the flaps are worked manually by conventional controls and cables. The flaps are controlled from the cockpit but actuated hydraulically.',
          ],
          sources: [S('15.2', 'Introduction')],
        },
        {
          type: 'teach', id: 'fc-2', title: 'Control surfaces',
          body: [
            'Ailerons, elevators and rudder are aluminum alloy frames covered with treated poly-fiber fabric, each counterbalanced by weights built into its structure.',
            'Each elevator and the rudder attach to their stabilizer at two points. Each aileron is 24 feet long and attaches to its wing at six points.',
          ],
          sources: [S('15.2', 'Primary Control Systems')],
        },
        {
          type: 'teach', id: 'fc-3', title: 'Find the trim controls',
          body: ['Metal trim tabs are on the right aileron, the rudder and each elevator. Each control has a graduated dial showing tab deflection. Tap the labels.'],
          figure: {
            kind: 'schematic', id: 'fig-pedestal-trim', title: 'Trim and pedestal controls by area', drawing: 'pedestalZones',
            caveat: 'Zone map only. The manual names which side or panel of the pedestal each control is on, not its exact position.',
            hotspots: [
              { id: 'elev', label: 'Elevator trim wheel', x: 27, y: 33, info: 'Elevator trim wheel: left side of the control pedestal. Forward rotation trims nose down.', source: S('15.2', 'Trim Tab Systems') },
              { id: 'rud', label: 'Rudder trim crank', x: 40, y: 68, info: 'Rudder trim crank: left side of the lower panel. Clockwise corrects yaw to the left; counter-clockwise corrects yaw to the right.', source: S('15.2', 'Trim Tab Systems') },
              { id: 'ail', label: 'Aileron trim crank', x: 60, y: 68, info: 'Aileron trim crank: right side of the lower panel. Clockwise corrects a low left wing; counter-clockwise a low right wing. Tab on the right aileron only.', source: S('15.2', 'Trim Tab Systems') },
              { id: 'pb', label: 'Parking brake knob', x: 50, y: 84, info: 'Parking brake control knob: lower panel of the control pedestal (side not stated).', source: { doc: 'GTM-14', page: '14.3', section: 'Parking Brakes' } },
              { id: 'prop', label: 'Propeller levers', x: 27, y: 45, info: 'Propeller (governor) levers: left side of the control pedestal.', source: { doc: 'GTM-07', page: '7.2', section: 'Propeller Governor' } },
              { id: 'shut', label: 'Oil & hyd shutoff handles', x: 27, y: 21, info: 'Oil and hydraulic shutoff selectors: left side of the throttle quadrant, next to the left engine fuel tank selector, latched OPEN.', source: { doc: 'GTM-13', page: '13.3', section: 'Hydraulic Shutoff Valves' } },
            ],
          },
          sources: [S('15.2', 'Trim Tab Systems')],
        },
        {
          type: 'teach', id: 'fc-4', title: 'Which way to turn',
          body: ['Trim directions:'],
          bullets: [
            'Elevator trim wheel: forward = nose down.',
            'Aileron trim crank: clockwise corrects a low LEFT wing; counter-clockwise corrects a low RIGHT wing.',
            'Rudder trim crank: clockwise corrects yaw to the LEFT; counter-clockwise corrects yaw to the RIGHT.',
          ],
          facts: [{ item: 'Maximum allowable aileron trim', value: '4°', source: S('15.3', 'Limitations') }],
          sources: [S('15.2', 'Trim Tab Systems'), S('15.3', 'Limitations')],
        },
        {
          type: 'teach', id: 'fc-5', title: 'Control locks',
          body: ['Removable control locks secure the controls when parked. Per the Termination Checklist they go at the inboard ends of the ailerons and elevator, and at the base of the rudder.'],
          sources: [S('15.2', 'Control Locks')],
        },
        { type: 'check', id: 'fc-prim-check', title: 'Check: primary controls and trim', questionIds: ['FC-001', 'FC-002', 'FC-003', 'FC-004', 'FC-005', 'FC-006'] },
      ],
    },
    {
      id: 'fc-flaps',
      title: 'Wing flaps',
      pages: [
        {
          type: 'teach', id: 'fc-6', title: 'Split flaps',
          body: [
            'A single cable system moves four flap sections together, two on each side, at the wing trailing edge and under the fuselage. They are split flaps: only a hinged part of the lower wing surface moves.',
            'The manual notes split flaps cause little pitch change, giving some lift but much more drag. Full flaps are 45°, adding about 35% lift and about 250% parasite drag.',
          ],
          sources: [S('15.2', 'Wing Flaps')],
        },
        {
          type: 'teach', id: 'fc-7', title: 'Flap selector',
          body: [
            'The flap selector valve is on the hydraulic control panel: DOWN, NEUTRAL, UP. A slot in a lock ring holds the handle in NEUTRAL; move it left out of the slot, then UP or DOWN.',
            'To operate: handle left and UP or DOWN, watch the flap position indicator, return to NEUTRAL at the desired position.',
          ],
          sources: [S('15.2', 'Wing Flap Selector'), S('15.3', 'Wing Flap Extension or Retraction')],
        },
        {
          type: 'teach', id: 'fc-8', title: 'Flap relief valve',
          body: [
            'A relief valve in the flap down line reduces pressure so the flaps extend only when air loads are below about 97 KIAS.',
            'But once extended, flaps stay put regardless of speed. If the airplane then accelerates past the flap limits with the handle in NEUTRAL, structural damage can result.',
          ],
          sources: [S('15.3', 'Flap Relief Valve')],
          review: 'GTM 15.3 says the relief valve lets the flaps extend only below about 97 KIAS, but GTM 1.4 lists VF ¼ flaps 135 and ½ flaps 99 KIAS. Clarify how partial flaps are set above 97 KIAS.',
        },
        {
          type: 'teach', id: 'fc-9', title: 'Flap indicator and shutdown',
          body: [
            'An electrical transmitter on the left inboard flap section drives an indicator on the First Officer’s instrument panel, marked 0, ¼, ½ and full.',
            'At shutdown, the Shutdown Checklist puts the flap handle UP to prevent pressure build-up from thermal expansion.',
          ],
          sources: [S('15.3', 'Flap Position Indicator'), S('15.2', 'Wing Flap Selector')],
        },
        {
          type: 'teach', id: 'fc-10', title: 'Load limits',
          body: ['Flaps reduce the allowable load factor:'],
          facts: [
            { item: 'Flaps up', value: '+2.83 G / −0.83 G', source: S('15.3', 'Limitations') },
            { item: 'Flaps down', value: '+1.58 G / −0.44 G', source: S('15.3', 'Limitations') },
          ],
          sources: [S('15.3', 'Limitations')],
        },
        { type: 'check', id: 'fc-flap-check', title: 'Chapter check: flight controls', questionIds: ['FC-007', 'FC-008', 'FC-009', 'FC-010', 'FC-011', 'FC-012'] },
      ],
    },
  ],
};

export const controlsQuestions = [
  q('FC-001', 'Identify trim tabs', 'mc', 'Which aileron has a trim tab?', ['Left only', 'Right only', 'Both', 'Neither'], 1, 'Trim tabs are on the right aileron, the rudder and each elevator.', S('15.2', 'Trim Tab Systems')),
  q('FC-002', 'Use aileron trim', 'scenario', 'The left wing is low in cruise. Which way do you turn the aileron trim crank?', ['Clockwise', 'Counter-clockwise', 'Forward', 'Aft'], 0, 'Clockwise corrects a low left wing; counter-clockwise corrects a low right wing.', S('15.2', 'Trim Tab Systems')),
  q('FC-003', 'Use rudder trim', 'scenario', 'The airplane yaws to the left. Which way do you turn the rudder trim crank?', ['Counter-clockwise', 'Clockwise', 'It cannot be trimmed', 'Forward'], 1, 'Clockwise rotation corrects yaw to the left.', S('15.2', 'Trim Tab Systems')),
  q('FC-004', 'Locate the elevator trim', 'identify', 'Where is the elevator trim wheel and which way is nose down?', ['Right side of pedestal; aft', 'Left side of pedestal; forward', 'Overhead; clockwise', 'Lower panel; aft'], 1, 'Elevator trim wheel on the left side of the pedestal; forward rotation trims nose down.', S('15.2', 'Trim Tab Systems')),
  q('FC-005', 'State aileron trim limit', 'limit', 'What is the maximum allowable aileron trim?', ['2°', '4°', '6°', '10°'], 1, 'Maximum allowable aileron trim 4°.', S('15.3', 'Limitations')),
  q('FC-006', 'Describe control surfaces', 'mc', 'How long is each aileron and how many attach points does it have?', ['18 ft, 4 points', '24 ft, 6 points', '24 ft, 2 points', '30 ft, 6 points'], 1, 'Each aileron is 24 feet long and attached to its wing at six points.', S('15.2', 'Primary Control Systems')),
  q('FC-007', 'Describe split flaps', 'mc', 'What type of flaps does the DC-3 have?', ['Fowler', 'Split', 'Slotted', 'Plain'], 1, 'Split flaps: a hinged portion of the lower wing surface only, four sections moved by a single cable system.', S('15.2', 'Wing Flaps')),
  q('FC-008', 'State full flap deflection', 'limit', 'What is full flap deflection?', ['30°', '40°', '45°', '60°'], 2, 'Full flaps: 45°, about +35% lift and +250% parasite drag.', S('15.2', 'Wing Flaps')),
  q('FC-009', 'Operate the flap handle', 'mc', 'How do you move the flap handle out of NEUTRAL?', ['Pull it straight up', 'Move it left out of the lock ring slot, then UP or DOWN', 'Press a release button on the handle', 'Push it right out of the slot'], 1, 'Move it first to the left out of the slot, then UP or DOWN; return to NEUTRAL at the desired position.', S('15.2', 'Wing Flap Selector')),
  q('FC-010', 'Explain the flap relief valve', 'scenario', 'Flaps extended at 95 KIAS, handle back in NEUTRAL, and the airplane accelerates to 130 KIAS. What happens?', ['The relief valve retracts the flaps', 'The flaps stay extended; structural damage could result', 'The flaps blow up to ¼', 'A warning horn sounds'], 1, 'Once extended, flaps stay in position regardless of speed. Accelerating past the flap limits with the handle in NEUTRAL can cause structural damage.', S('15.3', 'Flap Relief Valve')),
  q('FC-011', 'Locate the flap indicator', 'identify', 'Where is the flap position indicator?', ['Captain’s panel', 'First Officer’s instrument panel', 'Hydraulic control panel', 'Overhead'], 1, 'Indicator on the First Officer’s panel, driven by a transmitter on the left inboard flap; marked 0, ¼, ½, full.', S('15.3', 'Flap Position Indicator')),
  q('FC-012', 'Know shutdown handle positions', 'scenario', 'At shutdown, where does the flap handle go, and why?', ['NEUTRAL, to lock the flaps', 'UP, to prevent pressure build-up from thermal expansion', 'DOWN, to drain the lines', 'It is not touched'], 1, 'Placing the flap handle UP per the Shutdown Checklist prevents excessive pressure build-up from thermal expansion.', S('15.2', 'Wing Flap Selector')),
];

export const controlsCoverage = [
  C('15.2', 'Introduction', 'covered', ['fc-primary']),
  C('15.2', 'Primary control systems', 'covered', ['fc-primary']),
  C('15.2', 'Trim tab systems', 'covered', ['fc-primary']),
  C('15.2', 'Control locks', 'covered', ['fc-primary']),
  C('15.2', 'Wing flaps / selector', 'covered', ['fc-flaps']),
  C('15.3', 'Flap relief valve', 'needs-review', ['fc-flaps'], '≈97 KIAS vs VF ¼ 135 (GTM 1.4).'),
  C('15.3', 'Flap position indicator', 'covered', ['fc-flaps']),
  C('15.3', 'Flap operation', 'covered', ['fc-flaps']),
  C('15.3', 'Limitations', 'covered', ['fc-primary', 'fc-flaps']),
];
