import { defineStepSchematic } from './stepSchematic';

// Sequence from GTM 7.2 (Feathering System). Layout is schematic only.
defineStepSchematic({
  id: 'featherSequence',
  title: 'Feathering sequence (one engine)',
  caveat: 'Animated schematic of the sequence described in the text. It does not show the actual valves, lines or wiring; see the feathering diagram and electrical schematic in the manual.',
  source: { doc: 'GTM-07', page: '7.2', section: 'Feathering System' },
  nodes: [
    { id: 'btn', label: 'Feather button (overhead)', x: 160, y: 80 },
    { id: 'sol', label: 'Holding solenoid', x: 160, y: 200 },
    { id: 'pump', label: 'Feathering pump (wheel well)', x: 500, y: 200 },
    { id: 'tank', label: 'Oil tank bottom (2.8 gal reserve)', x: 500, y: 60 },
    { id: 'gov', label: 'Propeller governor', x: 840, y: 200 },
    { id: 'prop', label: 'Propeller (Hydromatic)', x: 500, y: 360 },
    { id: 'psw', label: 'Pressure switch (~460 psi)', x: 160, y: 360 },
  ],
  edges: [
    { id: 'e-btn-sol', points: [[160, 102], [160, 178]] },
    { id: 'e-sol-pump', points: [[255, 200], [405, 200]] },
    { id: 'e-tank-pump', points: [[500, 82], [500, 178]] },
    { id: 'e-pump-prop', points: [[500, 222], [500, 338]] },
    { id: 'e-gov-prop', points: [[840, 222], [840, 360], [595, 360]] },
    { id: 'e-prop-psw', points: [[405, 360], [255, 360]] },
    { id: 'e-psw-sol', points: [[160, 338], [160, 222]] },
  ],
  steps: [
    { caption: 'Normal: the governor controls propeller pitch with oil pressure; the feather button is OUT (spring-loaded OFF).', active: ['gov', 'e-gov-prop'], status: { btn: 'OUT', pump: 'off', prop: 'governing 1200–2700 RPM' } },
    { caption: 'Push the red feather button. A solenoid holds it in and starts that engine’s feathering pump.', active: ['btn', 'e-btn-sol', 'sol', 'e-sol-pump', 'pump'], status: { btn: 'IN (held)', pump: 'running', prop: 'governing' } },
    { caption: 'The pump draws oil from the bottom of the oil tank. Normal pressure to the governor is removed and oil pressure goes to the feathering mechanism.', active: ['tank', 'e-tank-pump', 'pump', 'e-pump-prop', 'prop', 'btn', 'sol'], status: { btn: 'IN (held)', pump: 'running', gov: 'bypassed', prop: 'blades moving to feather' } },
    { caption: 'With the propeller fully feathered (high pitch, 88°), pressure in the feathering system rises.', active: ['pump', 'e-pump-prop', 'prop', 'e-prop-psw', 'psw'], status: { btn: 'IN (held)', pump: 'running', prop: 'FEATHERED (88°)', psw: 'pressure rising' } },
    { caption: 'At about 460 psi the pressure switch releases the solenoid. The button snaps out to OFF and the pump stops.', active: ['psw', 'e-psw-sol', 'sol', 'btn'], status: { btn: 'OUT', pump: 'off', prop: 'FEATHERED', psw: '≈460 psi: trips' } },
    { caption: 'If the button does not snap out, pull it out by hand: this stops the propeller from trying to unfeather. The pump’s maximum duty cycle is 60 seconds and it has no circuit protection.', active: ['btn'], alert: ['btn', 'pump'], status: { btn: 'pull OUT manually', pump: 'max 60 s, no circuit protection', prop: 'FEATHERED' } },
  ],
});

defineStepSchematic({
  id: 'unfeatherSequence',
  title: 'Unfeathering a stopped engine',
  caveat: 'Animated schematic of the text description only; the manual’s unfeathering diagram (GTM 7.5) was not extracted.',
  source: { doc: 'GTM-07', page: '7.2', section: 'Feathering System' },
  nodes: [
    { id: 'btn', label: 'Feather button (overhead)', x: 160, y: 80 },
    { id: 'pump', label: 'Feathering pump', x: 500, y: 80 },
    { id: 'prop', label: 'Propeller', x: 500, y: 240 },
    { id: 'eng', label: 'Engine', x: 840, y: 240 },
  ],
  edges: [
    { id: 'e1', points: [[255, 80], [405, 80]] },
    { id: 'e2', points: [[500, 102], [500, 218]] },
    { id: 'e3', points: [[595, 240], [745, 240]] },
  ],
  steps: [
    { caption: 'The engine is stopped with the propeller feathered.', active: [], status: { prop: 'FEATHERED', eng: 'not rotating' } },
    { caption: 'Push the feather button in and HOLD it.', active: ['btn', 'e1', 'pump'], status: { btn: 'held IN', pump: 'running', prop: 'feathered', eng: 'not rotating' } },
    { caption: 'Keep holding it in until the engine reaches enough RPM and begins to run on its own power. Remember the pump’s 60-second maximum duty cycle.', active: ['btn', 'e1', 'pump', 'e2', 'prop', 'e3', 'eng'], status: { btn: 'held IN', pump: 'running (max 60 s)', prop: 'unfeathering', eng: 'turning → running' } },
  ],
});
