import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';
import '../sims/hydraulic';

const S = ref('GTM-13');
const V = 'gtm-r1830';
const q = makeQ('hydraulics', V);
const C = cov('GTM-13');

export const hydraulicsChapter: Chapter = {
  id: 'hydraulics',
  number: 0,
  title: 'Hydraulics',
  summary: 'Engine pumps, reservoir, accumulator, Star Valve, hand pump, gauges, shutoff valves, cowl flaps and wipers.',
  sourceDocs: ['GTM-13'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'hyd-overview',
      title: 'System overview',
      pages: [
        {
          type: 'teach', id: 'hyd-1', title: 'Five hydraulic users',
          body: [
            'The system uses 5606 hydraulic fluid. Two geared, positive-displacement pumps, one on each engine accessory case, can each deliver 2 gallons per minute at 1500 psi.',
            'Hydraulics operate five units:',
          ],
          bullets: ['Landing gear', 'Brakes', 'Wing flaps', 'Cowl flaps', 'Windshield wipers'],
          sources: [S('13.2', 'Introduction')],
        },
        {
          type: 'teach', id: 'hyd-2', title: 'Backup sources',
          body: [
            'The accumulator keeps reserve pressure. If either pump fails, the other provides enough pressure for all hydraulic units.',
            'If the engine pumps fail or cannot supply enough pressure, the Emergency Hand Pump is the emergency source.',
          ],
          sources: [S('13.2', 'Introduction')],
        },
        {
          type: 'teach', id: 'hyd-3', title: 'Pressure sources, step by step',
          body: ['Step through normal operation, a regulator failure, a pump failure, the accumulator, and hand-pump use.'],
          sim: 'hydSources',
          figure: { kind: 'manual-figure', id: 'mf-hyd-schem', caption: 'Hydraulic System Schematic; Hydraulic System Diagram', source: S('13.5', undefined, 'Hydraulic System Schematic'), status: 'missing-extract' },
          sources: [S('13.2'), S('13.4', 'Emergency Hand Pump Use'), S('13.5', undefined, 'Hydraulic System Schematic'), S('13.6', undefined, 'Hydraulic System Diagram')],
          narration: 'Pressure sources, step by step. Normally both engine pumps feed the system and the regulator holds 950 plus or minus 50 psi. If the regulator fails, the relief valve limits pressure to 1100 plus or minus 50. If one pump fails, the other operates everything. The nitrogen-charged accumulator gives reserve pressure and absorbs surges. With no engine pumps, set the gear and flap handles to neutral, open the Star Valve and use the hand pump, then close the Star Valve.',
        },
        { type: 'check', id: 'hyd-ov-check', title: 'Check: overview', questionIds: ['HYD-001', 'HYD-002', 'HYD-003'] },
      ],
    },
    {
      id: 'hyd-components',
      title: 'Components',
      pages: [
        {
          type: 'teach', id: 'hyd-4', title: 'Reservoir',
          body: [
            'The reservoir is on the aft side of the bulkhead behind the First Officer’s seat. A sight gauge, visible from either seat, is on the hydraulic control panel near the filler neck.',
            'It holds 13 quarts: 10 above a standpipe for the normal system and 3 below it for the Emergency Hand Pump. Total system capacity, including lines and accumulator, is 28 quarts.',
          ],
          sources: [S('13.2', 'Hydraulic Reservoir')],
        },
        {
          type: 'teach', id: 'hyd-5', title: 'Accumulator',
          body: ['The accumulator has a 250 psi dry nitrogen charge. It does three things:'],
          bullets: ['Provides reserve pressure when the engine pumps are not operating', 'Adds pressure when system demand exceeds pump output', 'Absorbs system pressure surges'],
          sources: [S('13.2', 'Accumulator')],
        },
        {
          type: 'teach', id: 'hyd-6', title: 'Hydraulic control panel',
          body: ['The hydraulic control panel is on the right side of the cockpit bulkhead. On it:'],
          bullets: ['Sight gauge', 'Star Valve', 'Wing flap selector', 'Landing gear selector', 'Emergency Hand Pump', 'Two hydraulic pressure gauges'],
          sources: [S('13.2', 'Hydraulic Control Panel')],
          review: 'GTM 13.2 lists the two pressure gauges on the hydraulic control panel; GTM 13.3 places them “on a panel on the outboard right hand side of the cockpit by the First Officer’s seat.” Confirm on the airplane.',
        },
        {
          type: 'teach', id: 'hyd-7', title: 'Emergency Hand Pump and Star Valve',
          body: [
            'The Emergency Hand Pump, at the bottom of the control panel next to the First Officer’s seat, is a double-action piston pump: every stroke delivers pressure. It can power all hydraulic systems.',
            'The Star Valve, near the center of the panel, is normally CLOSED (clockwise) so units are actuated directly without charging the accumulator. Opened, it sends hand-pump pressure to the accumulator and then to the system.',
          ],
          sources: [S('13.2', 'Emergency Hand Pump'), S('13.2', 'Hydraulic Star Valve')],
        },
        {
          type: 'teach', id: 'hyd-8',
          varies: 'Hydraulic pressures might differ between airplanes and manuals: the GTM regulator is 950 ± 50 psi, other manuals give 600–875 or 650–850 psi. Use the values of the airplane you fly.', title: 'Regulator and relief valve',
          body: ['The pressure regulator holds pump-supplied pressure at 950 ± 50 psi. If the regulator fails, the relief valve keeps pressure from exceeding 1100 ± 50 psi.'],
          sources: [S('13.2', 'Pressure Regulator'), S('13.2', 'System Relief Valve')],
        },
        {
          type: 'teach', id: 'hyd-9', title: 'Two pressure gauges',
          body: [
            'The aft gauge is System Pressure: it shows system pressure at all times and normally fluctuates during flap, gear or brake operation.',
            'The forward gauge is Landing Gear Pressure: pressure in the gear down line. Positive pressure there is one of three ways the gear is kept down and locked.',
          ],
          sources: [S('13.3', 'Pressure Gauges')],
        },
        {
          type: 'teach', id: 'hyd-10', title: 'Correcting gear line pressure',
          body: [
            'Gear down, and gear pressure abnormally high or low: put the gear handle full DOWN temporarily to restore normal pressure by combining the hydraulic manifolds.',
            'Gear up, and gear pressure indicated: put the handle to UP temporarily to make sure the gear is fully retracted.',
          ],
          sources: [S('13.3', 'Landing Gear Pressure Gauge')],
        },
        {
          type: 'teach', id: 'hyd-11', title: 'Hydraulic shutoff valves',
          body: [
            'A hydraulic shutoff valve in each nacelle, aft of the firewall, immediately cuts off hydraulic flow from that engine when closed. The selectors are on the left side of the throttle quadrant, latched OPEN by a slide latch. Leave them OPEN unless an emergency requires otherwise.',
            'Once closed for any reason, only maintenance may re-open the firewall shutoff valves.',
          ],
          sources: [S('13.3', 'Hydraulic Shutoff Valves'), { doc: 'GTM-06', page: '6.5', section: 'Oil Shutoff Valves' }],
        },
        { type: 'check', id: 'hyd-comp-check', title: 'Check: components', questionIds: ['HYD-004', 'HYD-005', 'HYD-006', 'HYD-007', 'HYD-008', 'HYD-009', 'HYD-010'] },
      ],
    },
    {
      id: 'hyd-units',
      title: 'Cowl flaps, wipers and hand pump use',
      pages: [
        {
          type: 'teach', id: 'hyd-12', title: 'Cowl flap valve positions',
          body: ['Cowl flap control valves are on the right side of the cockpit just below the First Officer’s sliding window. Each drives an actuating cylinder on the lower ring cowl.'],
          bullets: [
            'CLOSE or OPEN: one line gets system pressure, the other is open to return; the flaps move.',
            'OFF: both lines to the actuator are closed; the flaps hold position.',
            'TRAIL: both lines are open to return; air loads set the flap position.',
          ],
          sources: [S('13.3', 'Cowl Flaps')],
        },
        {
          type: 'teach', id: 'hyd-13', title: 'Cowl flaps at shutdown (a discrepancy)',
          body: ['The two chapters disagree on where to leave the cowl flap control at shutdown.'],
          facts: [
            { item: 'GTM 6.4 (Powerplant)', value: 'Termination checklist: control valve OPEN, for pressure relief if hydraulic lines expand with heat', source: { doc: 'GTM-06', page: '6.4', section: 'Cowl Flap Controls' } },
            { item: 'GTM 13.3 (Hydraulics)', value: 'Shutdown checklist: OPEN/OFF position. Do not leave the control valve in OPEN.', source: S('13.3', 'Cowl Flaps') },
          ],
          sources: [S('13.3', 'Cowl Flaps'), { doc: 'GTM-06', page: '6.4', section: 'Cowl Flap Controls' }],
          review: 'Discrepancy: GTM 6.4 says leave the cowl flap control OPEN at termination; GTM 13.3 says use OPEN/OFF and do not leave it OPEN. Follow the checklist for your aircraft.',
        },
        {
          type: 'teach', id: 'hyd-14', title: 'Windshield wipers',
          body: [
            'Each pilot has a hydraulic wiper. A speed control valve on the left side of the wiper motor, below the windshield “V”, meters fluid through the motor; one per pilot station. A wiper shutoff valve is on the bulkhead aft of the First Officer’s seat.',
            'To use: check system pressure, OPEN the shutoff valve, OPEN the speed control to the desired speed.',
          ],
          caution: 'Do not operate the windshield wipers on a dry windshield.',
          sources: [S('13.3', 'Windshield Wipers'), S('13.4', 'Windshield Wipers'), S('13.4', 'Limitations')],
        },
        {
          type: 'teach', id: 'hyd-15', title: 'Using the hand pump with engines stopped',
          body: ['To pressurize the system with the engines not running:'],
          bullets: ['Landing gear handle: NEUTRAL', 'Flap handle: NEUTRAL', 'Star Valve: OPEN', 'Pump: to the desired pressure', 'Star Valve: CLOSED'],
          sources: [S('13.4', 'Emergency Hand Pump Use')],
        },
        {
          type: 'teach', id: 'hyd-16',
          varies: 'Hydraulic limits might differ between airplanes and manuals. Use the values of the airplane you fly.', title: 'Hydraulic limits',
          body: ['Know these values:'],
          facts: [
            { item: 'Normal system pressure (max)', value: '950 ± 50 psi', source: S('13.4', 'Limitations') },
            { item: 'Pressure relief valve', value: '1100 ± 50 psi', source: S('13.4', 'Limitations') },
            { item: 'Accumulator air charge', value: '250 psi', source: S('13.4', 'Limitations') },
            { item: 'Reservoir capacity', value: '13 qt', source: S('13.4', 'Limitations') },
            { item: 'System capacity', value: '28 qt', source: S('13.4', 'Limitations') },
            { item: 'Emergency reserve', value: '3 qt', source: S('13.4', 'Limitations') },
            { item: 'Minimum system pressure for brakes', value: '500 psi', source: S('13.4', 'Limitations') },
          ],
          sources: [S('13.4', 'Limitations')],
        },
        { type: 'check', id: 'hyd-units-check', title: 'Chapter check: hydraulics', questionIds: ['HYD-011', 'HYD-012', 'HYD-013', 'HYD-014', 'HYD-015'] },
      ],
    },
  ],
};

export const hydraulicsQuestions = [
  q('HYD-001', 'List hydraulic users', 'mc', 'Which of these is NOT hydraulically operated?', ['Wing flaps', 'Windshield wipers', 'Cowl flaps', 'Propeller feathering'], 3, 'The five hydraulic units are landing gear, brakes, wing flaps, cowl flaps and windshield wipers. Feathering uses engine oil and an electric pump.', S('13.2', 'Introduction')),
  q('HYD-002', 'Predict single pump failure', 'scenario', 'The left engine-driven hydraulic pump fails. What happens?', ['Gear and flaps must be hand-pumped', 'The right pump provides sufficient pressure for all units', 'Only the brakes remain operative', 'System pressure drops to 250 psi'], 1, 'If either pump fails, the remaining pump provides sufficient pressure to operate all hydraulic units.', S('13.2', 'Introduction')),
  q('HYD-003', 'Explain the accumulator', 'mc', 'Which is NOT a function of the accumulator?', ['Reserve pressure with pumps stopped', 'Extra pressure when demand exceeds pump output', 'Damping pressure surges', 'Limiting pressure to 1100 psi'], 3, 'The accumulator gives reserve pressure, supplements pump output and absorbs surges. The relief valve limits pressure to 1100 ± 50 psi.', S('13.2', 'Accumulator')),
  q('HYD-004', 'State reservoir capacities', 'limit', 'How much fluid stays below the reservoir standpipe for the hand pump?', ['1 qt', '3 qt', '10 qt', '13 qt'], 1, 'Reservoir 13 quarts: 10 above the standpipe for the normal system, 3 below it for the Emergency Hand Pump.', S('13.2', 'Hydraulic Reservoir')),
  q('HYD-005', 'Locate the reservoir', 'identify', 'Where is the hydraulic reservoir?', ['In the left nacelle behind the firewall', 'Aft side of the bulkhead behind the First Officer’s seat', 'Under the cockpit floor beside the pedestal', 'Behind the Captain’s seat'], 1, 'On the aft side of the bulkhead behind the First Officer’s seat, with a sight gauge on the control panel.', S('13.2', 'Hydraulic Reservoir')),
  q('HYD-006', 'Explain the Star Valve', 'flow', 'In normal operation the Star Valve is…', ['OPEN, charging the accumulator', 'CLOSED (clockwise), so units are actuated directly without charging the accumulator', 'In NEUTRAL, isolating the accumulator', 'Removed and stowed with the safety pins'], 1, 'Normally CLOSED (turned clockwise). Opened, hand pump pressure goes to the accumulator and then the system.', S('13.2', 'Hydraulic Star Valve')),
  q('HYD-007', 'State regulator setting', 'limit', 'What pressure does the regulator maintain?', ['500 ± 50 psi', '950 ± 50 psi', '1100 ± 50 psi', '1500 psi'], 1, 'Regulator 950 ± 50 psi; relief valve 1100 ± 50 psi; pumps capable of 1500 psi.', S('13.2', 'Pressure Regulator')),
  q('HYD-008', 'Identify the gauges', 'identify', 'Which hydraulic gauge is the Landing Gear Pressure gauge?', ['The aft gauge', 'The forward gauge', 'The gauge on the center panel', 'There is none'], 1, 'Aft gauge: System Pressure. Forward gauge: Landing Gear Pressure (gear down line).', S('13.3', 'Pressure Gauges')),
  q('HYD-009', 'Correct gear line pressure', 'scenario', 'Gear down in flight, the Landing Gear Pressure gauge reads abnormally low. What does the manual say to do?', ['Pump the hand pump until pressure returns', 'Temporarily place the gear handle full DOWN to restore pressure', 'Close the hydraulic shutoff valves', 'Cycle the gear up and down once'], 1, 'Temporarily place the gear handle in the full DOWN position to restore normal pressure by combining the hydraulic manifolds.', S('13.3', 'Landing Gear Pressure Gauge')),
  q('HYD-010', 'Know shutoff valve rules', 'scenario', 'A hydraulic firewall shutoff valve was closed during a drill on the ground. Who may re-open it?', ['Either pilot', 'The Captain', 'Only maintenance personnel', 'Anyone after engine shutdown'], 2, 'Once closed for any reason, only maintenance personnel may re-open the firewall shutoff valves.', S('13.3', 'Hydraulic Shutoff Valves')),
  q('HYD-011', 'Explain TRAIL', 'flow', 'What does the TRAIL position of the cowl flap valve do?', ['Holds the flaps where they are', 'Opens both actuator lines to return so air loads set the flap position', 'Drives the flaps to a partly open position', 'Shuts off hydraulic pressure to the engine'], 1, 'TRAIL: both lines open to the return line, air loads determine position. OFF: both lines closed.', S('13.3', 'Cowl Flaps')),
  q('HYD-012', 'Operate wipers', 'scenario', 'Rain on the approach. After checking system pressure, what turns on the wipers?', ['An electric switch on the overhead panel', 'Open the wiper shutoff valve, then open the speed control valve', 'Pump the hand pump to the wiper manifold', 'Open the Star Valve'], 1, 'Check system pressure, OPEN the shutoff valve, OPEN the speed control to the desired speed. Never run them on a dry windshield.', S('13.4', 'Windshield Wipers')),
  q('HYD-013', 'Sequence hand pump use', 'scenario', 'Engines stopped, you need hydraulic pressure. After placing the gear and flap handles in NEUTRAL, what next?', ['Pump, then open the Star Valve', 'Open the Star Valve, pump to the desired pressure, close the Star Valve', 'Close the Star Valve and pump', 'Open the shutoff valves and pump'], 1, 'Gear NEUTRAL, flaps NEUTRAL, Star Valve OPEN, pump to desired pressure, Star Valve CLOSED.', S('13.4', 'Emergency Hand Pump Use')),
  q('HYD-014', 'State brake pressure minimum', 'limit', 'What is the minimum system pressure for brakes?', ['250 psi', '500 psi', '950 psi', '1100 psi'], 1, 'Minimum system pressure for brakes: 500 psi.', S('13.4', 'Limitations')),
  q('HYD-015', 'State accumulator charge', 'limit', 'What is the accumulator air (nitrogen) charge?', ['100 psi', '250 psi', '500 psi', '950 psi'], 1, 'Accumulator air charge 250 psi (dry nitrogen).', S('13.4', 'Limitations')),
];

export const hydraulicsCoverage = [
  C('13.2', 'Introduction', 'covered', ['hyd-overview']),
  C('13.2', 'Hydraulic reservoir', 'covered', ['hyd-components']),
  C('13.2', 'Accumulator', 'covered', ['hyd-components']),
  C('13.2', 'Hydraulic control panel', 'needs-review', ['hyd-components'], 'Gauge location described differently on 13.2 and 13.3.'),
  C('13.2', 'Emergency hand pump', 'covered', ['hyd-components']),
  C('13.2', 'Hydraulic Star Valve', 'covered', ['hyd-components']),
  C('13.2', 'Pressure regulator / relief valve', 'covered', ['hyd-components']),
  C('13.3', 'Pressure gauges', 'covered', ['hyd-components']),
  C('13.3', 'Hydraulic shutoff valves', 'covered', ['hyd-components']),
  C('13.3', 'Landing gear, flaps, brakes', 'covered', [], 'Taught in Landing gear and Flight controls chapters.'),
  C('13.3', 'Windshield wipers', 'covered', ['hyd-units']),
  C('13.3', 'Cowl flaps', 'needs-review', ['hyd-units'], 'Shutdown position conflicts with GTM 6.4.'),
  C('13.4', 'Emergency hand pump use', 'covered', ['hyd-units']),
  C('13.4', 'Limitations', 'covered', ['hyd-units']),
  C('13.5', 'Hydraulic system schematic', 'covered', ['hyd-overview'], 'Schematic shown; pressure sources also built as a step schematic.'),
  C('13.6', 'Hydraulic system diagram', 'covered', ['hyd-overview'], 'Diagram shown.'),
];
