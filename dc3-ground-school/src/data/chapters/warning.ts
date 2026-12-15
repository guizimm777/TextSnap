import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';

const W = ref('GTM-04');
const F = ref('GTM-08');
const V = 'gtm-r1830';
const qw = makeQ('warning', V);
const qf = makeQ('fire', V);
const CW = cov('GTM-04');
const CF = cov('GTM-08');

export const warningChapter: Chapter = {
  id: 'warning',
  number: 0,
  title: 'Warning systems',
  summary: 'The twelve annunciator lamps: what turns each on and where it is.',
  sourceDocs: ['GTM-04'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'warn-lamps',
      title: 'The twelve warning lamps',
      pages: [
        {
          type: 'teach', id: 'warn-1', title: 'Find the warning lamps',
          body: ['There are twelve annunciator-type warning lamps. Tap each label to see what turns it on.'],
          figure: {
            kind: 'schematic', id: 'fig-annunc', title: 'Warning lamps by panel', drawing: 'annunciatorZones',
            caveat: 'Zone map. The text names the panel for each lamp, not its position on that panel.',
            hotspots: [
              { id: 'fuel-c', label: 'Low fuel press (amber)', x: 15, y: 52, info: 'Captain and First Officer each have one. Amber; on when the bus is powered and fuel pressure is below about 12 psi on either engine. Sensed just downstream of the engine-driven and/or boost pump.', source: W('4.2', 'General') },
              { id: 'oil-c', label: 'Low oil press (amber)', x: 15, y: 65, info: 'Captain and First Officer each have one. Amber; on when the bus is powered and oil pressure is below about 10 psi on either engine.', source: W('4.2', 'General') },
              { id: 'vac-c', label: 'Low vacuum (blue)', x: 15, y: 78, info: 'Captain and First Officer each have one. Blue; on when the bus is powered and vacuum is below about 3 psi on either engine.', source: W('4.2', 'General') },
              { id: 'door', label: 'Door (green)', x: 36, y: 78, info: 'Green “door” lamp near the low vacuum lamp on the Captain’s lower panel: unsafe rear cargo door.', source: W('4.2', 'General') },
              { id: 'fire', label: 'Fire warning (2)', x: 36, y: 55, info: 'Two engine fire warning lights on the Captain’s lower panel. On when the fire detectors sense a fire; each engine loop also rings the fire bell. The bell is silenced with the fire warning cut-out switch on the Captain’s lower panel.', source: W('4.2', 'General') },
              { id: 'gear', label: 'Gear unsafe (amber)', x: 86, y: 65, info: 'Amber gear unsafe light on the First Officer’s lower sub panel: on whenever the gear is unsafe for landing.', source: W('4.2', 'General') },
              { id: 'fuel-f', label: 'Low fuel / oil / vacuum', x: 70, y: 65, info: 'The First Officer’s set of low fuel pressure, low oil pressure and low vacuum lamps, same as the Captain’s.', source: W('4.2', 'General') },
              { id: 'oilq', label: 'Low oil quantity (red, 2)', x: 50, y: 20, info: 'Two red low oil quantity lights on the overhead panel near the ignition master switch (above each prop feather button, per GTM 6.6). On below about 13 gal.', source: W('4.2', 'General') },
            ],
          },
          sources: [W('4.2', 'General'), W('4.3', undefined, 'Engine Warning Lights')],
        },
        {
          type: 'teach', id: 'warn-2', title: 'Pressure lamps: thresholds',
          body: ['The low fuel, oil and vacuum lamps need main DC bus power and come on when either engine drops below:'],
          facts: [
            { item: 'Low fuel pressure (amber)', value: '≈ 12 psi', source: W('4.2', 'General') },
            { item: 'Low oil pressure (amber)', value: '≈ 10 psi', source: W('4.2', 'General') },
            { item: 'Low vacuum (blue)', value: '≈ 3 psi', source: W('4.2', 'General') },
          ],
          sources: [W('4.2', 'General')],
          review: 'Thresholds differ between chapters: low fuel pressure light 12 psi here and on GTM 6.7, but 10 psi on GTM 5.3/5.4; low oil pressure light 10 psi here and on GTM 6.7, but 40 psi on GTM 6.6. GTM 4.2 also describes one lamp per pilot covering either engine, while GTM 5.3 and 6.6 describe one light per engine.',
        },
        {
          type: 'teach', id: 'warn-3', title: 'Gear, door and fire lamps',
          body: [
            'Gear unsafe (amber, First Officer’s lower panel) is on whenever the gear is unsafe for landing. A horn also sounds when the throttles are below 17 in. MP and the gear is not down and locked (see the Landing gear chapter for the full logic).',
            'Door (green) shows an unsafe rear cargo door. The two fire warning lights come on when the engine fire detectors sense a fire, and the fire bell rings.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-warn-lights', caption: 'Engine Warning Lights, Cargo Door Unsafe Light, Gear Lights, Low Oil Quantity Light, Fire Warning Lights (photos)', source: W('4.3', undefined, 'Engine Warning Lights'), status: 'missing-extract' },
          sources: [W('4.2', 'General'), W('4.3')],
        },
        {
          type: 'teach', id: 'warn-4', title: 'Using the lamps',
          body: ['Check the annunciators as every checklist directs, and periodically in flight. The manual publishes no limitations for the warning systems.'],
          sources: [W('4.2', 'Operation'), W('4.2', 'Limitations')],
        },
        { type: 'check', id: 'warn-check', title: 'Chapter check: warning systems', questionIds: ['WARN-001', 'WARN-002', 'WARN-003', 'WARN-004', 'WARN-005'] },
      ],
    },
  ],
};

export const fireChapter: Chapter = {
  id: 'fire',
  number: 0,
  title: 'Fire protection',
  summary: 'Fire zones, detection, the engine CO₂ bottle, heater extinguisher and portable extinguishers.',
  sourceDocs: ['GTM-08'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'fire-detect',
      title: 'Detection',
      pages: [
        {
          type: 'teach', id: 'fire-1', title: 'What the system includes',
          body: ['Fire protection is an Edison fire warning system, a CO₂ engine fire extinguisher bottle, a CO₂ Janitrol heater extinguisher bottle, and portable dry-chemical extinguishers.'],
          bullets: ['Engine fire detector loop in each engine', 'Fire warning light for each engine', 'Fire warning bell and bell cut-out switch', 'Extinguisher T-handle, engine selector valve and CO₂ bottle'],
          sources: [F('8.2', 'Introduction'), F('8.2', 'Engine Fire Detection and Suppression')],
        },
        {
          type: 'teach', id: 'fire-2', title: 'Three fire zones',
          body: ['Each engine/nacelle area has three zones:'],
          facts: [
            { item: 'Zone 1: power section', value: 'no detection, no CO₂', source: F('8.2', 'Engine Fire Zone Areas') },
            { item: 'Zone 2: accessory section', value: 'detection and CO₂', source: F('8.2', 'Engine Fire Zone Areas') },
            { item: 'Zone 3: wheel well', value: 'detection only', source: F('8.2', 'Engine Fire Zone Areas') },
          ],
          sources: [F('8.2', 'Engine Fire Zone Areas')],
        },
        {
          type: 'teach', id: 'fire-3', title: 'Rate-of-rise detection',
          body: [
            'Thermal detectors throughout zones 2 and 3 light that engine’s fire warning light on the Captain’s instrument panel if temperature rises rapidly.',
            'A gradual temperature rise will not trigger the warning.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-fire-det', caption: 'Fire Detection System (diagram)', source: F('8.4', undefined, 'Fire Detection System'), status: 'missing-extract' },
          sources: [F('8.2', 'Fire Warning System'), F('8.4')],
        },
        {
          type: 'teach', id: 'fire-4', title: 'Fire warning test',
          body: ['A single push-button above the fire warning lights tests both detector circuits and the bell together. A valid engine fire test is required before each flight.'],
          bullets: ['Main DC bus: powered', 'Test switch: push and hold', 'Bell and both lights: ON', 'Bell cut-out switch: check', 'Test switch: release'],
          sources: [F('8.2', 'Fire Warning System'), F('8.3', 'Fire Warning Test'), F('8.3', 'Limitations')],
        },
        { type: 'check', id: 'fire-det-check', title: 'Check: detection', questionIds: ['FIRE-001', 'FIRE-002', 'FIRE-003', 'FIRE-004'] },
      ],
    },
    {
      id: 'fire-ext',
      title: 'Extinguishing',
      pages: [
        {
          type: 'teach', id: 'fire-5', title: 'Engine CO₂ bottle',
          body: [
            'The engine bottle holds 5 lb of CO₂ (7.25 lb fully charged) and is behind and to the right of the First Officer’s seat. A cable joins its discharge valve to the T-handle.',
            'The T-handle and engine selector valve are in a recessed floor panel between the pilots’ seats, under a removable red cover. The selector sends CO₂ to the chosen engine’s accessory section.',
          ],
          caution: 'Only one discharge is available. Once the T-handle is pulled, discharge cannot be stopped.',
          sources: [F('8.2', 'Engine Fire Extinguisher')],
        },
        {
          type: 'teach', id: 'fire-6', title: 'Discharging the engine bottle',
          body: ['Engine fire bottle selection and discharge:'],
          bullets: [
            'Confirm all engine rotation has stopped.',
            'Remove the red floor panel cover.',
            'Set the engine selector valve to the affected engine.',
            'Pull the T-handle to its full travel.',
            'Verify discharge. If it did not discharge, rotate the T-handle on top of the CO₂ bottle.',
          ],
          sources: [F('8.3', 'Engine Fire Bottle Selection and Discharge')],
          review: 'This is the system operation from the GTM. The engine fire emergency checklist (feathering, shutoff valves, etc.) is in the emergency checklist, which this course has not yet read.',
        },
        {
          type: 'teach', id: 'fire-7', title: 'The red disc',
          body: ['An overboard discharge line protects the bottle against high pressure from thermal expansion. Its exit, on the side of the fuselage below the First Officer’s window, is covered by a red disc. If the disc is missing, the bottle has discharged.'],
          sources: [F('8.2', 'Engine Fire Extinguisher')],
        },
        {
          type: 'teach', id: 'fire-8', title: 'Oil shutoff valves',
          body: ['Closing an oil shutoff valve (in each nacelle, aft of the firewall) stops oil to that engine. The fire chapter places the selector on the left side of the control pedestal, blocked in ON by a slide lock.'],
          sources: [F('8.2', 'Oil Shutoff Valves'), { doc: 'GTM-06', page: '6.5', section: 'Oil Shutoff Valves' }],
          review: 'GTM 8.2 says the selectors are blocked in the “ON” position; GTM 6.5 and 13.3 say “OPEN”. Same meaning, different placard wording — confirm the placard.',
        },
        {
          type: 'teach', id: 'fire-9', title: 'Heater and portable extinguishers',
          body: [
            'The Janitrol heater has its own CO₂ bottle (7.25 lb, 5 lb of CO₂) on the aft bulkhead of the companionway. Its T-handle is on the aft bulkhead above the First Officer’s seat; it discharges through a flexible tube into the heater jacket around the combustion chamber.',
            'Three 3-lb dry-chemical portables: two in the forward baggage area, one in the aft cabin. Pull the locking ring, squeeze the handle, and sweep side to side at the base of the flames. The agent is mainly sodium bicarbonate powder propelled by nitrogen.',
          ],
          sources: [F('8.2', 'Janitrol Heater Fire Extinguisher'), F('8.2', 'Portable Fire Extinguisher'), F('8.3', 'Portable Fire Extinguisher')],
          review: 'GTM 8.2 describes a heater discharge T-handle; GTM 8.3 says “Pull trigger to discharge.”',
        },
        { type: 'check', id: 'fire-ext-check', title: 'Chapter check: fire protection', questionIds: ['FIRE-005', 'FIRE-006', 'FIRE-007', 'FIRE-008', 'FIRE-009', 'FIRE-010'] },
      ],
    },
  ],
};

export const warningQuestions = [
  qw('WARN-001', 'Count warning lamps', 'mc', 'How many annunciator-type warning lamps does the manual describe?', ['8', '10', '12', '14'], 2, 'Twelve: low fuel, oil and vacuum for each pilot (6), door, gear unsafe, two low oil quantity and two fire warning lights.', W('4.2', 'General')),
  qw('WARN-002', 'Interpret the blue lamp', 'indication', 'A blue annunciator illuminates. What is it?', ['Low fuel pressure', 'Low vacuum (below about 3 psi on either engine)', 'Door unsafe', 'Low oil quantity'], 1, 'The blue lamps are low vacuum pressure: below about 3 psi on either engine.', W('4.2', 'General')),
  qw('WARN-003', 'Interpret the green door lamp', 'indication', 'What does the green “door” lamp indicate?', ['Cockpit door open', 'Unsafe rear cargo door', 'Main cabin door closed and locked', 'Gear doors closed'], 1, 'The green door annunciator near the low vacuum lamp on the Captain’s lower panel shows an unsafe cargo door condition in the rear of the aircraft.', W('4.2', 'General')),
  qw('WARN-004', 'Know lamp power', 'mc', 'What do the low fuel, oil and vacuum annunciators need to work?', ['Generator on line', 'Main DC bus power', 'AC inverter', 'Nothing: they are mechanical'], 1, 'Each illuminates “any time that the main DC bus is powered” and the pressure is low.', W('4.2', 'General')),
  qw('WARN-005', 'Silence the fire bell', 'identify', 'Where is the fire warning bell cut-out switch?', ['Overhead panel', 'Captain’s lower instrument panel', 'F/O panel', 'Floor panel between the seats'], 1, 'The aural warning may be silenced with the fire warning cut-out switch on the Captain’s lower instrument panel.', W('4.2', 'General')),
];

export const fireQuestions = [
  qf('FIRE-001', 'Know fire zones', 'mc', 'Which fire zone has detection but no CO₂ extinguishing?', ['Zone 1, power section', 'Zone 2, accessory section', 'Zone 3, wheel well', 'None'], 2, 'Zone 1 power section: no detection or CO₂. Zone 2 accessory: detection and CO₂. Zone 3 wheel well: detection only.', F('8.2', 'Engine Fire Zone Areas')),
  qf('FIRE-002', 'Know fire zones (2)', 'mc', 'Where does the engine CO₂ go when discharged?', ['Power section', 'The selected engine’s accessory section', 'Both wheel wells', 'The whole nacelle'], 1, 'The selector valve controls CO₂ flow to the selected engine accessory section (zone 2).', F('8.2', 'Engine Fire Extinguisher')),
  qf('FIRE-003', 'Understand detector type', 'scenario', 'An engine nacelle temperature rises slowly over 20 minutes. Will the fire warning activate?', ['Yes, at a set temperature', 'No: a gradual rise will not actuate the system', 'Only in zone 1', 'Only with the test switch held'], 1, 'The thermal detectors respond to a rapid rise; a gradual rise in temperature will not actuate the warning.', F('8.2', 'Fire Warning System')),
  qf('FIRE-004', 'Know the test requirement', 'limit', 'How often is a valid engine fire test required?', ['Daily', 'Before each flight', 'Weekly', 'Only after maintenance'], 1, 'Limitation: a valid engine fire test is required prior to each flight.', F('8.3', 'Limitations')),
  qf('FIRE-005', 'Know discharge limits', 'mc', 'How many engine fire bottle discharges are available?', ['One per engine', 'One in total', 'Two in total', 'Unlimited with recharge'], 1, 'Only one discharge is available, and once the T-handle is pulled discharging cannot be stopped.', F('8.2', 'Engine Fire Extinguisher')),
  qf('FIRE-006', 'Sequence bottle discharge', 'scenario', 'Engine fire on the ground. Before pulling the T-handle, what must you confirm first?', ['Generator OFF', 'All engine rotation has stopped', 'Fire bell silenced', 'Doors open'], 1, 'First step: confirm all engine rotation has stopped; then remove the red cover, select the engine, pull the T-handle fully, verify discharge.', F('8.3', 'Engine Fire Bottle Selection and Discharge')),
  qf('FIRE-007', 'Handle a failed discharge', 'scenario', 'You pulled the T-handle but the bottle did not discharge. What next?', ['Pull it again', 'Rotate the T-handle on top of the CO₂ bottle', 'Use the heater bottle', 'Nothing more can be done'], 1, 'If it has not discharged, rotate the T-handle on top of the CO₂ bottle.', F('8.3', 'Engine Fire Bottle Selection and Discharge')),
  qf('FIRE-008', 'Read the red disc', 'indication', 'On the walkaround, the red disc below the First Officer’s window is missing. What does it mean?', ['Normal', 'The engine fire bottle has discharged', 'The heater bottle is empty', 'A static port is open'], 1, 'The red disc covers the overboard discharge line; if missing, the bottle has been discharged.', F('8.2', 'Engine Fire Extinguisher')),
  qf('FIRE-009', 'Locate the T-handle', 'identify', 'Where are the engine fire T-handle and selector valve?', ['Overhead panel', 'Recessed floor panel between the pilots’ seats under a red cover', 'Behind the F/O seat on the bottle', 'Captain’s lower panel'], 1, 'In a recessed floor panel between the pilots’ seats with a removable red cover. The bottle itself is behind and right of the F/O seat.', F('8.2', 'Engine Fire Extinguisher')),
  qf('FIRE-010', 'Use a portable extinguisher', 'scenario', 'Cabin fire. How do you aim the dry-chemical extinguisher?', ['At the top of the flames', 'At the base of the flames with a side-to-side sweep', 'Into the air above', 'Short bursts at the smoke'], 1, 'Pull the ring, squeeze the handle, direct the stream at the base of the flames with a side-to-side sweeping motion.', F('8.3', 'Portable Fire Extinguisher')),
];

export const warningCoverage = [
  CW('4.2', 'Annunciator lamps (twelve)', 'needs-review', ['warn-lamps'], 'Thresholds and per-pilot vs per-engine lamps differ from GTM 5.3, 6.6.'),
  CW('4.2', 'Operation', 'covered', ['warn-lamps']),
  CW('4.2', 'Limitations (none published)', 'covered', ['warn-lamps']),
  CW('4.3', 'Warning light photos', 'partial', ['warn-lamps'], 'Photos not extracted.'),
];

export const fireCoverage = [
  CF('8.2', 'Detection and suppression components', 'covered', ['fire-detect']),
  CF('8.2', 'Engine fire zone areas', 'covered', ['fire-detect']),
  CF('8.2', 'Fire warning system', 'covered', ['fire-detect']),
  CF('8.2', 'Engine fire extinguisher', 'covered', ['fire-ext']),
  CF('8.2', 'Oil shutoff valves', 'needs-review', ['fire-ext'], '“ON” vs “OPEN” wording.'),
  CF('8.2', 'Janitrol heater fire extinguisher', 'needs-review', ['fire-ext'], 'T-handle vs trigger.'),
  CF('8.2', 'Portable fire extinguishers', 'covered', ['fire-ext']),
  CF('8.3', 'Engine fire bottle selection and discharge', 'covered', ['fire-ext']),
  CF('8.3', 'Fire warning test', 'covered', ['fire-detect']),
  CF('8.3', 'Limitations', 'covered', ['fire-detect']),
  CF('8.4', 'Fire detection system diagram', 'partial', ['fire-detect'], 'Figure not extracted.'),
];
