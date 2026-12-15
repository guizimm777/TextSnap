import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';
import { defineStepSchematic } from '../sims/stepSchematic';

const S = ref('GTM-16');
const V = 'gtm-r1830';
const q = makeQ('instruments', V);
const C = cov('GTM-16');

defineStepSchematic({
  id: 'staticSelect',
  title: 'Static selector valves: NORMAL and ALT',
  caveat: 'Schematic of which static port each pilot’s system uses. Port positions are as described in the text; not physical routing.',
  source: { doc: 'GTM-16', page: '16.4', section: 'Static selector valves' },
  height: 420,
  nodes: [
    { id: 'top', label: 'Upper pitot head (nose)', x: 200, y: 80, w: 240, h: 44 },
    { id: 'bot', label: 'Lower pitot head + static port', x: 200, y: 170, w: 260, h: 44 },
    { id: 'aux', label: 'Static port, R aux tank bay', x: 200, y: 300, w: 260, h: 44 },
    { id: 'capP', label: 'Captain: airspeed (pitot)', x: 720, y: 60, w: 260, h: 40 },
    { id: 'capS', label: 'Captain: static (altimeter, VSI, ASI)', x: 720, y: 130, w: 260, h: 40 },
    { id: 'foP', label: 'F/O: airspeed (pitot)', x: 720, y: 230, w: 260, h: 40 },
    { id: 'foS', label: 'F/O: static (altimeter, VSI, ASI)', x: 720, y: 300, w: 260, h: 40 },
  ],
  edges: [
    { id: 'p1', points: [[320, 70], [590, 60]] },
    { id: 's1n', points: [[320, 90], [590, 130]] },
    { id: 'p2', points: [[330, 160], [590, 230]] },
    { id: 's2n', points: [[330, 180], [590, 300]] },
    { id: 's1a', points: [[330, 170], [590, 140]] },
    { id: 's2a', points: [[330, 300], [590, 305]] },
  ],
  steps: [
    { caption: 'Pitot: the TOP head feeds the Captain’s airspeed, the BOTTOM head the First Officer’s.', active: ['top', 'bot', 'capP', 'foP', 'p1', 'p2'] },
    { caption: 'Static, both selectors NORMAL: each system uses the static holes at the base of its own pitot-static head.', active: ['top', 'bot', 'capS', 'foS', 's1n', 's2n'], status: { capS: 'NORMAL', foS: 'NORMAL' } },
    { caption: 'Captain’s selector ALT: the Captain’s system uses the First Officer’s static port, at the base of the lower head.', active: ['bot', 'capS', 's1a'], status: { capS: 'ALT' } },
    { caption: 'First Officer’s selector ALT: the F/O system uses the static port in the right auxiliary fuel tank bay. Apply the ALT static corrections.', active: ['aux', 'foS', 's2a'], status: { foS: 'ALT' } },
  ],
});

defineStepSchematic({
  id: 'vacuumSys',
  title: 'Vacuum system: two pumps, one manifold',
  caveat: 'Schematic from the text. Pipe routing is not shown (see the manual’s vacuum system diagram, GTM 16.7).',
  source: { doc: 'GTM-16', page: '16.5', section: 'Vacuum System' },
  height: 400,
  nodes: [
    { id: 'lp', label: 'L engine vacuum pump', x: 160, y: 80, w: 220, h: 44 },
    { id: 'rp', label: 'R engine vacuum pump', x: 840, y: 80, w: 220, h: 44 },
    { id: 'lcv', label: 'Check valve', x: 160, y: 190, w: 150, h: 40 },
    { id: 'rcv', label: 'Check valve', x: 840, y: 190, w: 150, h: 40 },
    { id: 'man', label: 'Main vacuum manifold', x: 500, y: 190, w: 260, h: 48 },
    { id: 'cap', label: 'Captain’s gyros', x: 330, y: 320, w: 220, h: 44 },
    { id: 'fo', label: 'First Officer’s gyros', x: 670, y: 320, w: 220, h: 44 },
  ],
  edges: [
    { id: 'l1', points: [[160, 102], [160, 170]] },
    { id: 'l2', points: [[235, 190], [370, 190]] },
    { id: 'r1', points: [[840, 102], [840, 170]] },
    { id: 'r2', points: [[765, 190], [630, 190]] },
    { id: 'm1', points: [[450, 214], [360, 298]] },
    { id: 'm2', points: [[550, 214], [640, 298]] },
  ],
  steps: [
    { caption: 'Normal: each engine pump draws through its check valve on the main manifold. Both pilots’ gyros (attitude, turn and bank, DG) use the manifold. 5.0 ± ½ in. Hg.', active: ['lp', 'rp', 'lcv', 'rcv', 'man', 'cap', 'fo', 'l1', 'l2', 'r1', 'r2', 'm1', 'm2'], status: { lp: '5.0 in. Hg', rp: '5.0 in. Hg' } },
    { caption: 'Left engine or left pump fails: its check valve isolates it, and the right pump keeps BOTH pilots’ gyros running without interruption.', active: ['rp', 'rcv', 'man', 'cap', 'fo', 'r1', 'r2', 'm1', 'm2'], alert: ['lp'], status: { lp: 'failed', lcv: 'closed' } },
  ],
});

export const instrumentsChapter: Chapter = {
  id: 'instruments',
  number: 0,
  title: 'Instruments and avionics',
  summary: 'Instrument types, pitot-static system and alternate static, vacuum system, avionics power, radios, marker beacons, and the altimeter and VOR checks.',
  sourceDocs: ['GTM-16'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'ins-types',
      title: 'Instrument types',
      pages: [
        {
          type: 'teach', id: 'ins-1', title: 'Panel layout',
          body: [
            'The instrument panel has five sections: a sub panel on each side, a flight instrument panel for each pilot, and a center panel. Each instrument has its own eyebrow light with a rheostat.',
            'There are two kinds of instruments: direct reading (worked by vacuum or pressure changes) and remote electrical (24 V DC powered, or self-energized).',
          ],
          sources: [S('16.3', 'Instruments')],
        },
        {
          type: 'teach', id: 'ins-2', title: 'Direct reading instruments',
          body: ['Grouped as in the manual:'],
          facts: [
            { item: 'Vacuum', value: 'Directional gyros, gyro horizons, turn and bank', source: S('16.4', 'Direct Reading Instruments') },
            { item: 'System pressure', value: 'Alcohol, engine fuel, heater fuel, hydraulic, landing gear, oil, oxygen', source: S('16.4', 'Direct Reading Instruments') },
            { item: 'Absolute pressure', value: 'Manifold pressure, altimeters, oxygen flow', source: S('16.4', 'Direct Reading Instruments') },
            { item: 'Differential pressure', value: 'Airspeed, rate of climb, vacuum gauge', source: S('16.4', 'Direct Reading Instruments') },
          ],
          sources: [S('16.4', 'Direct Reading Instruments')],
        },
        {
          type: 'teach', id: 'ins-3', title: 'Remote electrical instruments',
          body: ['Self-energized instruments generate their own current, so they need no aircraft power.'],
          facts: [
            { item: 'Self-energized', value: 'Cylinder head temperature, tachometers', source: S('16.4', 'Remote Electrical Instruments') },
            { item: '24 V DC', value: 'Ammeters (generator, pitot heat), CAT, heater duct temp, fuel quantity, oil temp, OAT, voltmeter, flap position', source: S('16.4', 'Remote Electrical Instruments') },
          ],
          sources: [S('16.4', 'Remote Electrical Instruments')],
        },
        { type: 'check', id: 'ins-types-check', title: 'Check: instrument types', questionIds: ['INS-001', 'INS-002'] },
      ],
    },
    {
      id: 'ins-pitot',
      title: 'Pitot-static and vacuum',
      pages: [
        {
          type: 'teach', id: 'ins-4', title: 'Two pitot-static systems',
          body: [
            'Two independent pitot heads are on the lower nose, one directly above the other. The TOP head feeds the Captain’s system, the BOTTOM head the First Officer’s.',
            'Static pressure for each system comes from small holes at the base of its own pitot-static head, and feeds the altimeters and vertical speed indicators.',
            'Pitot heat (DC bus) heats both the pitot head and its static port. It is anti-ice: ON in flight before entering visible moisture, whatever the OAT.',
          ],
          sources: [S('16.4', 'Pitot Static System')],
        },
        {
          type: 'teach', id: 'ins-5', title: 'Alternate static',
          body: ['Each instrument sub panel has an identical two-position static selector, NORMAL and ALT. Step through what ALT does.'],
          sim: 'staticSelect',
          sources: [S('16.4', 'Static selector valves')],
        },
        {
          type: 'teach', id: 'ins-6', title: 'ALT static corrections',
          body: ['With ALT static selected, apply the approximate corrections (cockpit windows closed). Examples from the table:'],
          facts: [
            { item: '69 KIAS', value: 'A/S +7 · Alt +45 ft', source: S('16.4', 'Static selector valves') },
            { item: '96 KIAS', value: 'A/S −3 · Alt −60 ft', source: S('16.4', 'Static selector valves') },
            { item: '139 KIAS', value: 'A/S −8 · Alt −50 ft', source: S('16.4', 'Static selector valves') },
            { item: '182 KIAS', value: 'A/S −13 · Alt −208 ft', source: S('16.4', 'Static selector valves') },
          ],
          review: 'The table does not say which system (Captain’s or First Officer’s) ALT position it applies to. The 69 KIAS row is +7 while all the others are negative, and the 156 KIAS row (−5) breaks the trend. Check against the original page or the AFM.',
          sources: [S('16.4', 'Static selector valves')],
        },
        {
          type: 'teach', id: 'ins-7', title: 'Vacuum system',
          body: ['One vacuum pump on each engine supplies the gyro instruments through a common manifold. Step through a pump failure.'],
          sim: 'vacuumSys',
          facts: [
            { item: 'Normal vacuum (relief valve setting)', value: '5.0 ± ½ in. Hg', source: S('16.5', 'Relief valves') },
            { item: 'Alternate vacuum selector out of NORM', value: '≈ 2.5 in. Hg (maintenance use)', source: S('16.5', 'Alternate vacuum') },
          ],
          sources: [S('16.5', 'Vacuum System')],
        },
        {
          type: 'teach', id: 'ins-8', title: 'Suction gauges and alternate vacuum',
          body: [
            'Each engine pump has a suction gauge on its pilot’s instrument panel.',
            'Two identical alternate vacuum selectors are on the instrument sub panels. Moving one out of NORM reduces that system’s vacuum to about 2.5 in. Hg. They are normally used for maintenance only.',
          ],
          sources: [S('16.5', 'Suction Gauges'), S('16.5', 'Alternate vacuum')],
        },
        { type: 'check', id: 'ins-pitot-check', title: 'Check: pitot-static and vacuum', questionIds: ['INS-003', 'INS-004', 'INS-005', 'INS-006', 'INS-007'] },
      ],
    },
    {
      id: 'ins-avionics',
      title: 'Avionics',
      pages: [
        {
          type: 'teach', id: 'ins-9', title: 'Avionics power',
          body: [
            'Avionics power comes from the ship’s batteries to the radio bus through a remote relay. After a dual generator failure, avionics should keep working until ship’s power is depleted.',
            'The avionics master switch, on the Captain’s side of the overhead panel, energizes the relay through a 5 A breaker. If the relay or that breaker fails, a switch near the companionway circuit breakers powers the radio bus directly from the main DC bus.',
            'Avionics circuit breakers are in the companionway just above the main junction box.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-radio-power', caption: 'Radio Power Distribution – Schematic', source: S('16.6', undefined, 'Radio Power Distribution'), status: 'missing-extract' },
          sources: [S('16.3', 'Power Distribution'), S('16.6', undefined, 'Radio Power Distribution')],
        },
        {
          type: 'teach', id: 'ins-10', title: 'The installed radios',
          body: [
            'The manual lists its airplane’s fit: a Garmin 340 audio panel with intercom and 3-light marker receiver; a Garmin GNS 430 GPS/COM/NAV; a Narco Mark 12-E COM/NAV; two glideslope receivers; Garmin 320A and King KT-76A Mode C transponders; three OBS indicators.',
            'This equipment is specific to that installation. Learn the radios actually fitted to your airplane from their own manuals.',
          ],
          review: 'Installation-specific. The GTM also describes GPS satellites as “geosynchronous”, which is incorrect (GPS satellites are in medium Earth orbit). That paragraph is not taught.',
          sources: [S('16.2', 'VHF Communications'), S('16.2', 'Navigation Equipment')],
        },
        {
          type: 'teach', id: 'ins-11', title: 'Intercom and audio',
          body: [
            'The audio panel in the center avionics stack selects what is heard on the overhead speaker and headsets, and which transmitter (No. 1 or No. 2) the microphone uses.',
            'The intercom needs both the battery bus and the radio bus powered. The jump seat headset gives 3-way intercom but no transmitter access; its jacks are on top of the hydraulic control panel, right of the jump seat.',
          ],
          sources: [S('16.2', 'VHF Communications')],
        },
        {
          type: 'teach', id: 'ins-12', title: 'Marker beacons',
          body: ['The marker receiver is part of the audio panel. HIGH sensitivity gives a wider reception area than LOW. The audio switch does not control the lights.'],
          facts: [
            { item: 'Outer marker', value: '400 Hz · blue light', source: S('16.3', 'Marker Receiver') },
            { item: 'Middle marker', value: '1300 Hz · amber light', source: S('16.3', 'Marker Receiver') },
            { item: 'Inner marker', value: '3000 Hz · white light', source: S('16.3', 'Marker Receiver') },
          ],
          sources: [S('16.3', 'Marker Receiver')],
        },
        {
          type: 'teach', id: 'ins-13', title: 'Glideslope and VHF range',
          body: [
            'Tuning the Captain’s (No. 1) VOR receiver to a localizer frequency selects the paired glideslope automatically; that glideslope shows on both pilots’ deviation indicators. The glideslope antenna is on the nose.',
            'VHF is line of sight: approximate range over level terrain is 35 NM at 1,000 ft AGL, 75 NM at 5,000 ft and 110 NM at 10,000 ft.',
          ],
          review: 'GTM 16.2 lists two independent glideslope receivers, yet 16.2–16.3 say only the No. 1 radio pairs the glideslope and that it shows on both CDIs. Confirm the actual glideslope arrangement.',
          sources: [S('16.3', 'Glide Slope Receiver'), S('16.2', 'Navigation Equipment')],
        },
        { type: 'check', id: 'ins-av-check', title: 'Check: avionics', questionIds: ['INS-008', 'INS-009', 'INS-010'] },
      ],
    },
    {
      id: 'ins-checks',
      title: 'Altimeter and VOR checks',
      pages: [
        {
          type: 'teach', id: 'ins-14', title: 'Altimeter ground check',
          body: ['Set both altimeters to the current local setting and tap each lightly so it settles.'],
          facts: [
            { item: 'Each altimeter vs field elevation', value: '± 50 ft', source: S('16.5', 'Limitations') },
            { item: 'Between the two altimeters', value: '100 ft max', source: S('16.5', 'Limitations') },
          ],
          sources: [S('16.5', 'Operation'), S('16.5', 'Limitations')],
        },
        {
          type: 'teach', id: 'ins-15', title: 'VOR checks',
          body: [
            'VOR test facility: tune and identify, set OBS 180°, expect TO; center the needle with no more than ± 4° OBS adjustment. Then set OBS 10° either side: the needle should deflect 2 dots or more.',
            'Certified ground check point: tune the designated facility, center the needle; OBS should read the certified bearing ± 4°.',
            'Crossing an ILS runway while taxiing, the needle should center as a localizer check.',
          ],
          facts: [
            { item: 'Captain vs F/O VOR, ground check', value: '± 4°', source: S('16.5', 'Limitations') },
            { item: 'Captain vs F/O VOR, air check', value: '± 6°', source: S('16.5', 'Limitations') },
            { item: 'Captain vs F/O on same ILS', value: '2 needle widths', source: S('16.5', 'Limitations') },
          ],
          sources: [S('16.5', 'VHF Navigation Receiver Check'), S('16.5', 'Limitations')],
        },
        { type: 'check', id: 'ins-checks-check', title: 'Chapter check: instruments and avionics', questionIds: ['INS-011', 'INS-012', 'INS-013'] },
      ],
    },
  ],
};

export const instrumentsQuestions = [
  q('INS-001', 'Classify vacuum instruments', 'mc', 'Which instruments are vacuum-driven?',
    ['Directional gyros, gyro horizons, turn and bank indicators', 'Airspeed, altimeter, VSI', 'Tachometers and CHT', 'Fuel quantity and oil temperature'], 0,
    'GTM 16.4: vacuum instruments are the directional gyros, gyro horizons and turn and bank indicators.', S('16.4', 'Direct Reading Instruments')),
  q('INS-002', 'Identify self-energized instruments', 'scenario', 'With all electrical power lost, which engine instruments keep working because they are self-energized?',
    ['Cylinder head temperature and tachometers', 'Fuel quantity and oil temperature', 'Carburetor air temperature and OAT', 'Voltmeter and generator ammeters'], 0,
    'GTM 16.4: CHT and tachometers are self-energized; the others listed need 24 V DC.', S('16.4', 'Remote Electrical Instruments')),
  q('INS-003', 'Know which pitot feeds whom', 'identify', 'Which pitot head feeds the Captain’s airspeed indicator?',
    ['The top (upper) head', 'The bottom (lower) head', 'A head on the vertical fin', 'Both heads through a common line'], 0,
    'GTM 16.4: the top pitot head connects to the Captain’s system; the bottom to the First Officer’s.', S('16.4', 'Pitot Static System')),
  q('INS-004', 'Trace alternate static', 'flow', 'The First Officer selects ALT static. Where does the F/O system now sense static pressure?',
    ['A static port in the right auxiliary fuel tank bay', 'The Captain’s static port on the upper head', 'Inside the cockpit', 'The base of the lower pitot head'], 0,
    'GTM 16.4: in ALT the F/O system uses the static port in the right auxiliary fuel tank bay; the Captain’s ALT uses the F/O’s port at the base of the lower head.', S('16.4', 'Static selector valves')),
  q('INS-005', 'State normal vacuum', 'limit', 'What is the normal operating vacuum?',
    ['5.0 ± ½ in. Hg', '2.5 ± ½ in. Hg', '4.0 to 6.0 psi', '3.5 in. Hg minimum'], 0,
    'GTM 16.5: relief valves regulate 5.0 ± ½ in. Hg; normal operating vacuum is 5.0 ± ½ in. Hg.', S('16.5', 'Suction Gauges')),
  q('INS-006', 'Predict a vacuum pump failure', 'scenario', 'The left engine fails. What happens to the Captain’s attitude indicator?',
    ['It keeps working: the right pump supplies the common manifold, and a check valve isolates the left pump', 'It fails; only the F/O’s gyros remain', 'It switches to the alternate vacuum, about 2.5 in. Hg', 'It needs the alternate vacuum selector moved to ALT'], 0,
    'GTM 16.5: both pilots’ instruments use the main manifold, allowing continuous operation after an engine or pump failure; a check valve isolates the failed pump.', S('16.5', 'Vacuum System')),
  q('INS-007', 'Know the alternate vacuum selector', 'mc', 'What does moving an alternate vacuum selector out of NORM do?',
    ['Reduces that system’s vacuum to about 2.5 in. Hg; maintenance use', 'Connects a standby electric vacuum pump', 'Isolates a failed engine pump in flight', 'Raises vacuum to 6 in. Hg for cold starts'], 0,
    'GTM 16.5: out of NORM, system vacuum is reduced to about 2.5 in. Hg; normally used for maintenance only.', S('16.5', 'Alternate vacuum')),
  q('INS-008', 'Know avionics power after generator loss', 'scenario', 'Both generators fail. What happens to the avionics?',
    ['They keep working normally until ship’s battery power is depleted', 'They fail immediately', 'Only the No. 2 radios remain', 'They switch to a separate avionics battery'], 0,
    'GTM 16.3: avionics power comes directly from the ship’s batteries to the radio bus; after a dual generator failure they continue until ship’s power is depleted.', S('16.3', 'Power Distribution')),
  q('INS-009', 'Recover a failed radio bus relay', 'scenario', 'The radio bus relay fails. How can the radio bus be powered?',
    ['Use the switch near the companionway circuit breakers to power it from the main DC bus', 'Reset the avionics master switch three times', 'Select BAT CART', 'It cannot be powered until landing'], 0,
    'GTM 16.3: if the relay or its 5 A breaker fails, the radio bus may be powered directly from the main DC bus by a switch near the companionway circuit breakers.', S('16.3', 'Power Distribution')),
  q('INS-010', 'Identify marker signals', 'indication', 'A 1300 Hz tone and an amber light. Which marker?',
    ['Middle marker', 'Outer marker', 'Inner marker', 'Fan marker'], 0,
    'GTM 16.3: outer 400 Hz blue; middle 1300 Hz amber; inner 3000 Hz white.', S('16.3', 'Marker Receiver')),
  q('INS-011', 'Apply the altimeter check', 'limit', 'Altimeters set to local: Captain reads field +40 ft, F/O reads field −70 ft. Result?',
    ['Fails: the F/O altimeter exceeds ±50 ft and the difference (110 ft) exceeds 100 ft', 'Passes: both within ±75 ft', 'Passes: the difference is under 150 ft', 'Fails only the between-altimeters check'], 0,
    'GTM 16.5: each altimeter within ±50 ft of field elevation; maximum 100 ft between them. −70 ft and a 110 ft spread both fail.', S('16.5', 'Limitations')),
  q('INS-012', 'Apply VOR tolerances', 'limit', 'What is the allowable difference between the Captain’s and First Officer’s VOR bearings on an airborne check?',
    ['± 6°', '± 4°', '± 2°', '± 10°'], 0,
    'GTM 16.5: ground test check ± 4°; air test check ± 6°.', S('16.5', 'Limitations')),
  q('INS-013', 'Run a VOR test facility check', 'mc', 'At a VOR test facility with OBS set to 180°, what should you see?',
    ['TO, with the needle centered within ± 4° of OBS adjustment', 'FROM, needle centered within ± 6°', 'TO, needle full scale', 'FROM, needle centered within ± 4°'], 0,
    'GTM 16.5: set OBS to 180°, the TO-FROM indicator should show TO, and the needle should center with no more than ± 4° adjustment.', S('16.5', 'VHF Navigation Receiver Check')),
];

export const instrumentsCoverage = [
  C('16.2', 'VHF communications, audio panel, intercom', 'partial', ['ins-avionics'], 'Installation-specific equipment summarized, not drilled.'),
  C('16.2', 'Navigation equipment, VOR/LOC, VHF range table', 'needs-review', ['ins-avionics'], 'Two glideslope receivers vs. single paired glideslope on both CDIs.'),
  C('16.2', 'GPS system description', 'needs-review', [], 'Not taught: states GPS satellites are geosynchronous (incorrect) and is installation-specific (GNS 430).'),
  C('16.3', 'Marker receiver', 'covered', ['ins-avionics']),
  C('16.3', 'Glide slope receiver', 'needs-review', ['ins-avionics']),
  C('16.3', 'ATC transponders', 'partial', ['ins-avionics'], 'Installation-specific; listed only.'),
  C('16.3', 'Power distribution', 'covered', ['ins-avionics']),
  C('16.3', 'Instruments: panel layout and types', 'covered', ['ins-types']),
  C('16.4', 'Direct reading and remote electrical instruments', 'covered', ['ins-types']),
  C('16.4', 'Pitot-static system, pitot heat, static selectors', 'covered', ['ins-pitot']),
  C('16.4', 'ALT static correction table', 'needs-review', ['ins-pitot'], 'System not stated; sign/trend anomalies at 69 and 156 KIAS.'),
  C('16.5', 'Vacuum system', 'covered', ['ins-pitot']),
  C('16.5', 'Altimeter and VOR checks; limitations', 'covered', ['ins-checks']),
  C('16.6', 'Radio Power Distribution schematic', 'partial', ['ins-avionics'], 'Image/labels only; recorded as a missing asset.'),
  C('16.7', 'Vacuum System diagram', 'covered', ['ins-pitot'], 'Diagram shown; flow also built as a step schematic.'),
];
