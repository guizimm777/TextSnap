import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';
import { defineStepSchematic } from '../sims/stepSchematic';

const S = ref('GTM-11');
const V = 'gtm-r1830';
const q = makeQ('environmental', V);
const C = cov('GTM-11');

// Heater protective logic from GTM 11.2, as switch states (not wiring).
defineStepSchematic({
  id: 'heaterLogic',
  title: 'Janitrol heater: what turns it off',
  caveat: 'Logic schematic built from the text. It shows which switch acts on fuel and ignition, not the wiring (see the manual’s heater electrical diagram, GTM 11.5).',
  source: { doc: 'GTM-11', page: '11.2', section: 'Heater Electrical System' },
  height: 420,
  nodes: [
    { id: 'sw', label: 'Heater ON/OFF switch', x: 130, y: 70, w: 200, h: 44 },
    { id: 'ram', label: 'Ram air safety switch', x: 380, y: 70, w: 210, h: 44 },
    { id: 'ovht', label: 'Overheat switch (177 °C)', x: 640, y: 70, w: 220, h: 44 },
    { id: 'cyc', label: 'Cycling switch (138 °C)', x: 640, y: 200, w: 220, h: 44 },
    { id: 'fuel', label: 'Heater fuel shutoff valve', x: 380, y: 320, w: 230, h: 44 },
    { id: 'ign', label: 'Heater ignition', x: 760, y: 320, w: 180, h: 44 },
    { id: 'mal', label: 'Amber MALFUNCTION light', x: 130, y: 320, w: 220, h: 44 },
  ],
  edges: [
    { id: 'e1', points: [[230, 70], [275, 70]] },
    { id: 'e2', points: [[485, 70], [530, 70]] },
    { id: 'e3', points: [[640, 92], [640, 178]] },
    { id: 'e4', points: [[640, 222], [495, 298]] },
    { id: 'e5', points: [[750, 92], [760, 298]] },
  ],
  steps: [
    { caption: 'In flight above about 74 KIAS: switch ON, ram air switch closed, duct cool. Fuel and ignition on; the heater runs.', active: ['sw', 'ram', 'ovht', 'cyc', 'fuel', 'ign', 'e1', 'e2', 'e3', 'e4', 'e5'], status: { ram: 'closed', cyc: 'closed', fuel: 'open', ign: 'on' } },
    { caption: 'Duct reaches 138 °C: the cycling switch shuts off heater FUEL only. Ignition stays on. When the duct cools, fuel returns. This is normal cycling.', active: ['sw', 'ram', 'ovht', 'ign', 'e1', 'e2', 'e5'], status: { cyc: 'open', fuel: 'closed', ign: 'on' } },
    { caption: 'Cycling switch fails and the duct reaches 177 °C: the overheat switch opens, shutting off fuel AND ignition and turning on the amber malfunction light.', active: ['sw', 'ram', 'mal'], alert: ['ovht', 'mal'], status: { ovht: 'open', fuel: 'closed', ign: 'off', mal: 'ON' } },
    { caption: 'Below about 52 KIAS (or on the ground): the ram air switch opens and the heater shuts down. With the heater switch ON, the amber malfunction light comes on.', active: ['sw', 'mal'], alert: ['ram', 'mal'], status: { ram: 'open', fuel: 'closed', ign: 'off', mal: 'ON' } },
  ],
});

export const environmentalChapter: Chapter = {
  id: 'environmental',
  number: 0,
  title: 'Heating and ventilation',
  summary: 'Janitrol combustion heater: fuel, electrical protection and air; nose-air ventilation, cold air valves and cabin blowers; operating the controls.',
  sourceDocs: ['GTM-11'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'env-heater',
      title: 'Janitrol heater',
      pages: [
        {
          type: 'teach', id: 'env-1', title: 'What and where',
          body: [
            'Heat comes from a Janitrol heater in the heater compartment on the right side of the companionway. It is mounted upright, enclosed on three sides by fire-resistant material; the fourth side is the cockpit/cabin bulkhead.',
            'It burns 1.5 gallons of fuel per hour in normal operation, even in the coldest conditions.',
          ],
          sources: [S('11.2', 'Heating System')],
        },
        {
          type: 'teach', id: 'env-2', title: 'Heater control panel',
          body: ['The heater control panel is on the First Officer’s overhead panel.'],
          bullets: ['Heater ON/OFF switch', 'Duct temperature gauge (heater outlet duct temperature)', 'Amber malfunction light'],
          sources: [S('11.2', 'Heating System'), S('11.2', 'Heater Electrical System')],
        },
        {
          type: 'teach', id: 'env-3', title: 'Heater fuel',
          body: [
            'Heater fuel comes from the RIGHT engine fuel pressure gauge line, pressurized by the right engine-driven fuel pump or the right electric boost pump.',
            'A supply valve on the forward bulkhead of the heater compartment shuts off heater fuel. It is open when its handle is parallel to the fuel line.',
            'A pressure regulator, controlled by airflow through the heater inlet duct, and an electric shutoff valve, controlled by the thermal cycling switch, meter the fuel.',
          ],
          sources: [S('11.2', 'Heater Fuel System')],
        },
        {
          type: 'teach', id: 'env-4', title: 'Heater with the right engine shut down',
          body: [
            'If the right engine has been shut down and secured for a reason OTHER than fire, the heater can run normally on fuel pressure from the right electric boost pump.',
            'The right mixture can stay in idle cut-off. The right fuel selector must be on a tank that has fuel.',
          ],
          sources: [S('11.4', 'Heater Fuel Pressure')],
        },
        {
          type: 'teach', id: 'env-5', title: 'Flight only: the ram air switch',
          body: [
            'The heater is designed to run only in flight. A ram air safety switch, worked by inlet duct pressure, completes the heater circuit above about 74 KIAS and opens it below about 52 KIAS.',
            'A guarded ram air BYPASS switch on the heater J-box (forward bulkhead of the heater compartment) bypasses a failed ram air switch. An amber ram air switch light next to it shows the circuit is complete at the ram air switch.',
          ],
          facts: [
            { item: 'Ram air switch closes', value: '74 kt', source: S('11.4', 'Limitations') },
            { item: 'Ram air switch opens', value: '52 kt', source: S('11.4', 'Limitations') },
          ],
          sources: [S('11.2', 'Heater Electrical System'), S('11.4', 'Limitations')],
        },
        {
          type: 'teach', id: 'env-6', title: 'Cycling, overheat and malfunction',
          body: ['Step through what the protective switches do.'],
          sim: 'heaterLogic',
          facts: [
            { item: 'Cycling switch: heater fuel OFF at', value: '138 °C duct', source: S('11.4', 'Limitations') },
            { item: 'Overheat switch: fuel and ignition OFF at', value: '177 °C duct', source: S('11.2', 'Heater Electrical System') },
          ],
          sources: [S('11.2', 'Heater Electrical System')],
        },
        {
          type: 'teach', id: 'env-7', title: 'Other heater parts',
          body: [
            'A green cycling light, next to the heater fuel pressure gauge, is on when the cycling switch is closed and the heater may operate.',
            'The heater ignition unit, on the forward bulkhead of the heater compartment, has two sets of points. A toggle switch at the bottom of the unit selects the alternate set.',
            'Heater electrical power is protected by circuit breaker No. 30 in the main electrical J-box. Heater fire protection is in the Fire Protection chapter.',
          ],
          sources: [S('11.2', 'Heater Electrical System'), S('11.3', 'Heater Fire Protection')],
        },
        { type: 'check', id: 'env-heater-check', title: 'Check: the heater', questionIds: ['ENV-001', 'ENV-002', 'ENV-003', 'ENV-004', 'ENV-005', 'ENV-006', 'ENV-007'] },
      ],
    },
    {
      id: 'env-air',
      title: 'Heat and ventilation air',
      pages: [
        {
          type: 'teach', id: 'env-8', title: 'Heated air',
          body: [
            'The heater air scoop is above and aft of the First Officer’s sliding window.',
            'The cockpit heat control, aft of the Captain’s seat, controls heated air to the outlets between both sets of rudder pedals; it is open when pulled. The cabin heat control, on the aft bulkhead of the heater compartment, controls heated air to the cabin outlets.',
          ],
          sources: [S('11.3', 'Heater Air System')],
        },
        {
          type: 'teach', id: 'env-9', title: 'Ventilating air',
          body: [
            'A nose air valve lets outside air in through a scoop in the nose. Its control is beneath the First Officer’s instrument panel. The air flows through ducts under the floor.',
            'The cockpit cold air valve, under the floor of the forward baggage bin, is worked by a control aft of the Captain’s seat. All cockpit heating and ventilating air arrives through outlets between each set of rudder pedals.',
            'The cabin cold air valve, in the aft baggage bin, is safetied OPEN for summer and CLOSED for winter.',
          ],
          review: 'GTM 11.3 says cabin ventilating air from the nose air valve can be regulated from the cockpit, but the operating note on the same page says nose-air ventilation is “not available to the cabin on this aircraft.” Confirm for the airplane you fly.',
          sources: [S('11.3', 'Ventilating System'), S('11.3', 'Operation · Ventilation')],
        },
        {
          type: 'teach', id: 'env-10', title: 'Cabin blowers: ground only',
          body: [
            'Two electric blowers force air to the cabin outlets. They work only with the anti-collision light switch ON, the cabin fan switch ON and the ram air switch OPEN, so they are disabled in flight.',
            'When running, they draw some air from a small scoop on the fuselage side and the rest from the forward cabin through a flapper check valve. In flight, ram air holds that check valve closed.',
          ],
          bullets: ['Battery switch: BAT CART or BATTERY', 'Anti-collision light switch: ON', 'Cabin fan switch: ON'],
          sources: [S('11.3', 'Ventilating System'), S('11.4', 'Blowers')],
        },
        {
          type: 'teach', id: 'env-11', title: 'Splitting the heat',
          body: [
            'The cabin-cockpit heat control divides heater output between cabin and cockpit: push for more cabin heat (less cockpit), pull for less cabin heat (more cockpit). At most about two-thirds of the heat can go to the cabin.',
            'The heat-defrost control divides cockpit heat between the outlets forward of the rudder pedals and the windshield defrost outlets: push for more cockpit heat, less defrost.',
            'If excess heat has to go to the cockpit to keep the cabin warm, the heat spill valve dumps the excess overboard. Do not spill heat until the cabin is getting enough.',
          ],
          sources: [S('11.3', 'Heat'), S('11.4', 'Heat')],
        },
        {
          type: 'teach', id: 'env-12', title: 'Cockpit heat setup',
          body: ['For cockpit heat:'],
          bullets: [
            'Heater switch: ON',
            'Heater ram air control: OPEN (push)',
            'Cabin-cockpit heat control: pull / HEAT',
            'Heat-defrost control: push / HEAT',
            'Heat spill valve: pull / HEAT',
            'Cockpit cold air valve: CLOSED (push)',
          ],
          sources: [S('11.3', 'Heat · Cockpit heat')],
        },
        {
          type: 'teach', id: 'env-13', title: 'Cabin heat setup',
          body: ['For cabin heat:'],
          bullets: [
            'Heater switch: ON',
            'Heater ram air control: OPEN (push)',
            'Cabin-cockpit heat control: push / HEAT (push for more cabin heat)',
            'Fresh air controls: PULL',
          ],
          caution: 'The heater controls also give extra cooling with the heater off (see the ventilation setups in the manual).',
          sources: [S('11.3', 'Heat · Cabin heat'), S('11.3', 'Operation · Ventilation')],
        },
        { type: 'check', id: 'env-air-check', title: 'Chapter check: heating and ventilation', questionIds: ['ENV-008', 'ENV-009', 'ENV-010', 'ENV-011'] },
      ],
    },
  ],
};

export const environmentalQuestions = [
  q('ENV-001', 'Locate the heater', 'identify', 'Where is the Janitrol heater?',
    ['Heater compartment, right side of the companionway', 'Left engine nacelle', 'Under the cockpit floor', 'Aft baggage bin'], 0,
    'GTM 11.2: the Janitrol heater is in the heater compartment on the right side of the companionway.', S('11.2', 'Heating System')),
  q('ENV-002', 'Trace heater fuel', 'flow', 'Where does the heater get its fuel?',
    ['The right engine fuel pressure gauge line', 'A dedicated heater tank', 'The left auxiliary tank directly', 'The left engine fuel pressure gauge line'], 0,
    'GTM 11.2: from the right engine fuel pressure gauge line, pressurized by the right engine-driven pump or the right boost pump.', S('11.2', 'Heater Fuel System')),
  q('ENV-003', 'Use the heater after a right engine shutdown', 'scenario', 'The right engine was shut down and secured for a rough-running problem (no fire). Can the heater be used?',
    ['Yes, with the right boost pump on and the right selector on a tank with fuel; the mixture can stay in idle cut-off', 'No, the heater needs the right engine running', 'Yes, but only after moving the right mixture to AUTO RICH', 'Only if the left boost pump is on'], 0,
    'GTM 11.4: for reasons other than fire, the heater may run on right boost pump pressure; no need to move the right mixture out of idle/cutoff; right selector on a tank containing fuel.', S('11.4', 'Heater Fuel Pressure')),
  q('ENV-004', 'State the ram air switch speeds', 'limit', 'At about what airspeeds does the ram air safety switch close and open?',
    ['Closes about 74 KIAS; opens about 52 KIAS', 'Closes about 52; opens about 74', 'Closes about 84; opens about 64', 'Closes about 100; opens about 74'], 0,
    'GTM 11.2 / 11.4: closes (completes the circuit) at about 74 knots; opens at about 52 knots.', S('11.4', 'Limitations')),
  q('ENV-005', 'Distinguish cycling from overheat', 'flow', 'The heater outlet duct reaches 138 °C. What happens?',
    ['The cycling switch shuts off heater fuel; ignition stays on', 'The overheat switch shuts off fuel and ignition and the malfunction light comes on', 'The ram air switch opens', 'The heater fire extinguisher discharges'], 0,
    'GTM 11.2: the cycling switch cycles the heater off at 138 °C by controlling the fuel shutoff valve; it does not affect ignition. The overheat switch acts at 177 °C.', S('11.2', 'Heater Electrical System')),
  q('ENV-006', 'Interpret the malfunction light', 'indication', 'The heater switch is ON and the amber heater malfunction light is on. What does that mean?',
    ['The ram air switch or the overheat switch has opened the circuit and shut the heater down', 'The heater is cycling normally', 'The heater fuel supply valve is open', 'The cabin blowers are running'], 0,
    'GTM 11.2: the malfunction light comes on when the heater main switch is ON and either the ram air switch or the overheat switch has opened the circuit.', S('11.2', 'Heater Electrical System')),
  q('ENV-007', 'Know the heater fuel burn', 'mc', 'About how much fuel does the heater use?',
    ['1.5 gallons per hour', '5 gallons per hour', '0.5 gallons per hour', '15 pounds per minute'], 0,
    'GTM 11.2: 1.5 gallons per hour during normal operation, even in the coldest conditions.', S('11.2', 'Heating System')),
  q('ENV-008', 'Know when blowers work', 'scenario', 'In cruise, the cabin blowers are switched ON but do not run. Why?',
    ['Normal: they need the ram air switch open, so they are disabled in flight', 'The anti-collision light must be OFF', 'The heater must be ON', 'The cabin cold air valve is safetied open'], 0,
    'GTM 11.3: blowers need the anti-collision light switch ON, cabin fan switch ON and the ram air switch OPEN; thus they are disabled in flight.', S('11.3', 'Ventilating System')),
  q('ENV-009', 'Split heater output', 'mc', 'You push the cabin-cockpit heat control. What changes?',
    ['More heat to the cabin, less to the cockpit', 'More heat to the cockpit, less to the cabin', 'More heat to the windshield defrost', 'Excess heat is spilled overboard'], 0,
    'GTM 11.3: pushed to increase cabin heat, cockpit heat decreases; pulled, the reverse. At most about two-thirds can go to the cabin.', S('11.3', 'Heat')),
  q('ENV-010', 'Use the spill valve', 'mc', 'When should heat be spilled overboard with the heat spill valve?',
    ['Only after confirming the cabin is getting enough heat', 'Whenever the cockpit feels warm, first thing', 'Only on the ground', 'Never in flight'], 0,
    'GTM 11.4: do not spill heat until certain that satisfactory cabin heat is being provided.', S('11.4', 'Heat')),
  q('ENV-011', 'Locate the ventilation controls', 'identify', 'Where is the nose air valve control?',
    ['Beneath the First Officer’s instrument panel', 'Aft of the Captain’s seat', 'On the aft bulkhead of the heater compartment', 'In the aft baggage bin'], 0,
    'GTM 11.3: the nose air valve is regulated by a control beneath the First Officer’s instrument panel. The cockpit cold air control is aft of the Captain’s seat.', S('11.3', 'Ventilating System')),
];

export const environmentalCoverage = [
  C('11.2', 'Janitrol heating system: location, fuel burn, control panel', 'covered', ['env-heater']),
  C('11.2', 'Heater fuel system', 'covered', ['env-heater']),
  C('11.2', 'Heater electrical system: ram air, bypass, ignition, cycling, overheat, malfunction', 'covered', ['env-heater']),
  C('11.3', 'Heater air system', 'covered', ['env-air']),
  C('11.3', 'Heater fire protection (reference to Fire chapter)', 'covered', ['env-heater']),
  C('11.3', 'Ventilating system and blowers', 'needs-review', ['env-air'], 'Cabin nose-air ventilation described, then stated “not available to the cabin on this aircraft.”'),
  C('11.3', 'Operation: ventilation setups', 'partial', ['env-air'], 'Cockpit/cabin ventilation control positions summarized, not drilled (control names differ between the description and the procedure).'),
  C('11.3', 'Operation: cockpit and cabin heat', 'covered', ['env-air']),
  C('11.4', 'Spill valve, heat-defrost, blowers, heater fuel pressure', 'covered', ['env-heater', 'env-air']),
  C('11.4', 'Limitations: cycling 138 °C; ram air 74/52 kt', 'covered', ['env-heater']),
  C('11.4', 'Diagram: Heating and Cooling System', 'partial', [], 'Image only; not extracted. Recorded as a missing asset.'),
  C('11.5', 'Diagram: Janitrol Heater Electrical System', 'partial', ['env-heater'], 'Image only; logic schematic built from text instead.'),
];
