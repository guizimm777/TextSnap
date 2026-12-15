import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';

const S = ref('GTM-02');
const V = 'gtm-r1830';
const q = makeQ('electrical', V);
const C = cov('GTM-02');

export const electricalChapter: Chapter = {
  id: 'electrical',
  number: 0,
  title: 'Electrical system',
  summary: 'Single 24-volt DC bus, batteries, generators, controls, protection and limits.',
  sourceDocs: ['GTM-02'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'elec-overview',
      title: 'System overview',
      pages: [
        {
          type: 'teach', id: 'elec-1', title: 'One DC bus',
          body: [
            'The DC-3 has a single-bus, 24-volt DC system. The bus is called the Main DC Bus or Ship’s Bus. The airplane structure is the electrical ground.',
            'Two engine-driven generators and two batteries in series supply the bus.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-elec-schem', caption: 'DC-3 Electrical System (schematic)', source: S('2.4', undefined, 'DC-3 Electrical System'), status: 'missing-extract' },
          sources: [S('2.2', 'Introduction')],
        },
        {
          type: 'teach', id: 'elec-2', title: 'AC: radios only',
          body: ['AC power comes from one 115-volt, 400 Hz inverter and is used for radio equipment only. The inverter has been deactivated on some DC-3 aircraft.'],
          sources: [S('2.2', 'Introduction')],
          review: 'Whether the inverter is active depends on the individual airplane.',
        },
        {
          type: 'teach', id: 'elec-3', title: 'Batteries and external power',
          body: [
            'Two 14-volt, 88 ampere-hour batteries in series give 28 volts to the main DC bus. Each sits on a tray in a box below the companionway floor.',
            'The external power receptacle is in the bottom of the fuselage, forward of the wing leading edges.',
          ],
          sources: [S('2.2', 'Aircraft Batteries')],
          review: 'Discrepancy on the same page: the introduction says “two 12 Volt batteries connected in series”; the Aircraft Batteries paragraph says two 14-volt, 88 Ah batteries providing 28 volts.',
        },
        {
          type: 'teach', id: 'elec-4', title: 'Battery switch',
          body: [
            'The three-position Battery Switch on the left overhead switch panel powers the main bus from the ship’s batteries (BATT), external power (BATT CART), or OFF.',
            'The bus is powered whenever that source is available and the switch is in the matching position.',
          ],
          bullets: ['BATT: aircraft batteries', 'BATT CART: external power', 'OFF'],
          figure: { kind: 'manual-figure', id: 'mf-elec-battsw', caption: 'Battery Switch (photo)', source: S('2.2', 'Aircraft Batteries', 'Battery Switch'), status: 'missing-extract' },
          sources: [S('2.2', 'Aircraft Batteries')],
        },
        { type: 'check', id: 'elec-ov-check', title: 'Check: overview', questionIds: ['ELEC-001', 'ELEC-002', 'ELEC-003', 'ELEC-004'] },
      ],
    },
    {
      id: 'elec-gens',
      title: 'Generators',
      pages: [
        {
          type: 'teach', id: 'elec-5', title: 'P-1 generators',
          body: ['A P-1 generator rated at 75 amps continuous is on each engine accessory section. One generator plus the batteries provides ample power for all required equipment.'],
          sources: [S('2.2', 'Generators')],
        },
        {
          type: 'teach', id: 'elec-6', title: 'Generator switch and voltage regulator',
          body: [
            'Each generator circuit has a switch relay operated by bus voltage through the generator switch. With the switch OFF, the equalizer and field circuits are open and output drops to residual voltage (0.5–2 volts).',
            'A voltage regulator holds output within limits regardless of RPM or load. A generator supplies the bus once its engine is at or above about 950 RPM with the switch ON.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-elec-gensw', caption: 'Generator Control Switch (photo)', source: S('2.2', 'Generator Controls and Indicators', 'Generator Control Switch'), status: 'missing-extract' },
          sources: [S('2.2', 'Generator Controls and Indicators')],
        },
        {
          type: 'teach', id: 'elec-7', title: 'Reverse current relay',
          body: ['The reverse current relay connects the generator to the bus when its output is normal, and disconnects it if current flows backward from the bus into the generator. It works only with that generator switch ON.'],
          sources: [S('2.2', 'Generator Controls and Indicators')],
        },
        {
          type: 'teach', id: 'elec-8', title: 'Try it: powering the bus',
          body: ['Choose the battery switch position, plug in external power, turn on generator switches and bring up engine RPM. See which sources power the bus.'],
          sim: 'electricalBus',
          sources: [S('2.2'), S('2.4', undefined, 'DC-3 Electrical System')],
          narration: 'Try it. Choose a battery switch position, plug in external power, then turn on the generator switches and raise engine RPM. A generator comes on line at about 950 RPM with its switch on, connected by the reverse current relay.',
        },
        {
          type: 'teach', id: 'elec-9', title: 'Generator fuse and field flashing',
          body: [
            'Each generator is protected by a 200-amp fuse on the circuit breaker panel in the companionway.',
            'Field flashing switches on the circuit breaker panel can flash a generator field if no voltage output is indicated. Press them only momentarily.',
          ],
          caution: 'Do not actuate a generator flashing switch if voltage is indicated.',
          sources: [S('2.2', 'Generator Fuse'), S('2.2', 'Generator Field Flashing Switches')],
        },
        { type: 'check', id: 'elec-gen-check', title: 'Check: generators', questionIds: ['ELEC-005', 'ELEC-006', 'ELEC-007', 'ELEC-008', 'ELEC-009'] },
      ],
    },
    {
      id: 'elec-ind',
      title: 'Indications, protection and operation',
      pages: [
        {
          type: 'teach', id: 'elec-10', title: 'Voltmeter and ammeters',
          body: [
            'The voltmeter, on the Captain’s overhead panel, shows main DC bus voltage.',
            'There is one ammeter per generator on the right overhead switch panel, showing the load each generator is carrying.',
          ],
          sources: [S('2.3', 'Voltmeter'), S('2.3', 'Ammeters')],
        },
        {
          type: 'teach', id: 'elec-11', title: 'Control panels and circuit protection',
          body: [
            'Electrical control panels are above the windshields in front of each pilot. The circuit breaker panel is in the companionway below the radio rack.',
            'Every system has circuit breaker protection except the generators (fused) and the feather pump motors, which have no fuse or breaker at all.',
          ],
          sources: [S('2.3', 'Electrical Control & Protection')],
        },
        {
          type: 'teach', id: 'elec-12', title: 'Starting and after start',
          body: [
            'Use an external battery cart when available. Starting on ship’s batteries, have at least 25 volts before the start; voltage should not fall below 22 volts during the start.',
            'After start, confirm external power is disconnected (no voltage on the overhead voltmeter), select ship’s batteries, and check each generator’s amperage and operation per the After Start checklist before connecting it to the bus.',
          ],
          sources: [S('2.3', 'Before Starting Engines'), S('2.3', 'After Starting Engines')],
        },
        {
          type: 'teach', id: 'elec-13', title: 'In flight and limits',
          body: ['In flight, check the ammeters periodically to confirm the generators are paralleling and working properly.'],
          facts: [
            { item: 'Normal generator voltage', value: '27.7 ± 0.1 V', source: S('2.3', 'Limitations') },
            { item: 'Max parallel generator differential', value: '20 A', source: S('2.3', 'Limitations') },
            { item: 'Max continuous generator load', value: '75 A', source: S('2.3', 'Limitations') },
            { item: 'Minimum voltage before start', value: '25 V', source: S('2.3', 'Limitations') },
            { item: 'Minimum voltage during start', value: '22 V', source: S('2.3', 'Limitations') },
          ],
          sources: [S('2.3', 'In Flight'), S('2.3', 'Limitations')],
        },
        { type: 'check', id: 'elec-ind-check', title: 'Chapter check: electrical', questionIds: ['ELEC-010', 'ELEC-011', 'ELEC-012', 'ELEC-013', 'ELEC-014', 'ELEC-015'] },
      ],
    },
  ],
};

export const electricalQuestions = [
  q('ELEC-001', 'Describe the bus', 'mc', 'How is the DC-3 DC system organized?', ['Two split buses with a bus tie', 'A single 24-volt Main DC Bus (Ship’s Bus)', 'A 115-volt AC bus with transformer-rectifiers', 'Separate essential and non-essential buses'], 1, 'A single-bus 24-volt DC system called the Main DC Bus or Ship’s Bus; the structure is the ground.', S('2.2', 'Introduction')),
  q('ELEC-002', 'State AC use', 'mc', 'What is AC power (115 V, 400 Hz) used for?', ['Fuel boost pumps', 'Radio equipment only', 'Instrument lighting', 'Hydraulic pump'], 1, 'One 115-volt 400 Hz inverter supplies AC for radio equipment only (deactivated on some aircraft).', S('2.2', 'Introduction')),
  q('ELEC-003', 'Locate external power', 'identify', 'Where is the external power receptacle?', ['Left nacelle', 'Bottom of the fuselage, forward of the wing leading edges', 'Tail cone', 'Right wing root top'], 1, 'In the bottom of the fuselage forward of the wing leading edges.', S('2.2', 'Aircraft Batteries')),
  q('ELEC-004', 'Use the battery switch', 'scenario', 'An external power cart is plugged in. Which battery switch position powers the bus from it?', ['BATT, with the cart connected', 'BATT CART', 'OFF, so the cart feeds the bus directly', 'EXT ON'], 1, 'Battery switch positions: BATT (ship’s batteries), BATT CART (external power), OFF.', S('2.2', 'Aircraft Batteries')),
  q('ELEC-005', 'State generator rating', 'limit', 'What is each generator’s continuous rating?', ['50 A', '75 A', '100 A', '200 A'], 1, 'P-1 generator, 75 amps continuous. The 200-amp value is its fuse.', S('2.2', 'Generators')),
  q('ELEC-006', 'Predict generator cut-in', 'indication', 'With the generator switch ON, at about what engine RPM does the generator start supplying the bus?', ['550 RPM', '950 RPM', '1200 RPM', '1700 RPM'], 1, 'At or above approximately 950 RPM with the switch ON.', S('2.2', 'Generator Controls and Indicators')),
  q('ELEC-007', 'Explain generator switch OFF', 'indication', 'With a generator switch OFF, what does that generator’s output drop to?', ['0 V exactly, since the field is open', 'Residual voltage, 0.5–2 V', '24 V battery voltage', '14 V as the regulator holds it'], 1, 'Switch OFF interrupts the equalizer and field circuits; output drops to residual voltage, 0.5 to 2 volts.', S('2.2', 'Generator Controls and Indicators')),
  q('ELEC-008', 'Explain the reverse current relay', 'flow', 'What does the reverse current relay do?', ['Limits generator voltage to a set value', 'Connects the generator when output is normal and disconnects it on reverse current', 'Flashes the field to restore residual magnetism', 'Parallels the batteries when the bus is low'], 1, 'It connects the generator to the bus when output is normal and disconnects it on reverse current flow; operative only with the generator switch ON.', S('2.2', 'Generator Controls and Indicators')),
  q('ELEC-009', 'Use field flashing correctly', 'scenario', 'A generator shows voltage but low amps. Should you use its field flashing switch?', ['Yes, hold it 5 seconds', 'Yes, momentarily', 'No: never flash a field if voltage is indicated', 'Only with external power'], 2, 'Flashing switches are for when voltage output is not indicated, pressed momentarily. Do not actuate them if voltage is indicated.', S('2.2', 'Generator Field Flashing Switches')),
  q('ELEC-010', 'Locate the voltmeter', 'identify', 'Where is the voltmeter?', ['Center instrument panel', 'Captain’s overhead panel', 'Circuit breaker panel', 'Right overhead switch panel'], 1, 'The voltmeter is on the Captain’s overhead panel; the ammeters are on the right overhead switch panel.', S('2.3', 'Voltmeter')),
  q('ELEC-011', 'Identify unprotected circuits', 'mc', 'Which circuits have no fuse or circuit breaker protection at all?', ['Generators', 'Feather pump motors', 'Fuel boost pumps', 'Starter'], 1, 'All systems have breakers except the generators (200-amp fuses) and the feather pump motors, which are not protected in any way.', S('2.3', 'Electrical Control & Protection')),
  q('ELEC-012', 'Apply start voltage limits', 'scenario', 'No external power is available. The voltmeter shows 24 volts. May you start on ship’s batteries?', ['Yes, 24 volts is enough', 'No: at least 25 volts is required before start', 'Yes, if it stays above 22 V during the start', 'Only the left engine may be started'], 1, 'Minimum voltage before start 25 V; minimum during start 22 V.', S('2.3', 'Before Starting Engines')),
  q('ELEC-013', 'Verify external power removal', 'indication', 'After start, how do you verify external power has been disconnected?', ['Both ammeters read zero', 'No voltage indication on the overhead voltmeter', 'The battery switch springs to BATT on its own', 'The cart operator signals disconnect'], 1, 'Verify by noting no voltage indication on the overhead voltmeter, then select ship’s batteries.', S('2.3', 'After Starting Engines')),
  q('ELEC-014', 'State normal voltage', 'limit', 'What is normal generator voltage?', ['24.0 ± 0.5 V', '27.7 ± 0.1 V', '28.5 ± 0.5 V', '25 V minimum'], 1, 'Normal generator voltage 27.7 ± 0.1 volts.', S('2.3', 'Limitations')),
  q('ELEC-015', 'Monitor paralleling', 'indication', 'In cruise, left ammeter 60 A, right 35 A. What limit applies?', ['No limit applies to unequal ammeter readings', 'Max parallel generator differential 20 A: this exceeds it', 'Max continuous 75 A: exceeded', 'Min bus 25 V: not met'], 1, 'Maximum parallel generator differential is 20 amps; 60 − 35 = 25 A exceeds it. Check the ammeters periodically in flight.', S('2.3', 'Limitations')),
];

export const electricalCoverage = [
  C('2.2', 'Introduction', 'needs-review', ['elec-overview'], '12 V vs 14 V battery wording on the same page.'),
  C('2.2', 'Aircraft batteries / battery switch', 'covered', ['elec-overview']),
  C('2.2', 'Generators', 'covered', ['elec-gens']),
  C('2.2', 'Generator controls and indicators', 'covered', ['elec-gens']),
  C('2.2', 'Generator fuse and field flashing', 'covered', ['elec-gens']),
  C('2.3', 'Voltmeter and ammeters', 'covered', ['elec-ind']),
  C('2.3', 'Electrical control and protection', 'covered', ['elec-ind']),
  C('2.3', 'Operation', 'covered', ['elec-ind']),
  C('2.3', 'Limitations', 'covered', ['elec-ind']),
  C('2.4', 'Electrical system schematic', 'covered', ['elec-overview'], 'Schematic shown; bus logic also built as an interactive simulator.'),
];
