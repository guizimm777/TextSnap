import { defineStepSchematic } from './stepSchematic';

// Sequences from GTM 14.2 and 14.4. Schematic only.
const nodes = [
  { id: 'lever', label: 'Latch lever (cockpit)', x: 170, y: 70 },
  { id: 'handle', label: 'Landing gear handle', x: 500, y: 70 },
  { id: 'latch', label: 'Downlock latch (wheel well)', x: 170, y: 250 },
  { id: 'up', label: 'Actuator UP side', x: 500, y: 200 },
  { id: 'down', label: 'Actuator DOWN side', x: 500, y: 300 },
  { id: 'gauge', label: 'Gear pressure gauge (fwd)', x: 830, y: 300 },
  { id: 'lights', label: 'Gear lights', x: 830, y: 70 },
  { id: 'gear', label: 'Main gear', x: 500, y: 410 },
];
const edges = [
  { id: 'cable', points: [[170, 92], [170, 228]] as [number, number][] },
  { id: 'h-up', points: [[500, 92], [500, 178]] as [number, number][] },
  { id: 'h-down', points: [[595, 70], [650, 70], [650, 300], [595, 300]] as [number, number][] },
  { id: 'd-gauge', points: [[595, 300], [735, 300]] as [number, number][] },
  { id: 'act-gear', points: [[500, 322], [500, 388]] as [number, number][] },
];

defineStepSchematic({
  id: 'gearRetract',
  title: 'Gear retraction',
  caveat: 'Animated schematic of the retraction sequence in the text; the latch lever diagrams (GTM 14.5–14.6) were not extracted.',
  source: { doc: 'GTM-14', page: '14.4', section: 'Landing Gear Retraction' },
  height: 450, nodes, edges,
  steps: [
    { caption: 'Gear down and locked: the spring-loaded downlock latch holds the linkage; the latch lever is in Positive Lock with its retaining clip.', active: ['latch', 'lever', 'cable'], status: { lever: 'POSITIVE LOCK', handle: 'NEUTRAL', gear: 'DOWN & LOCKED', lights: 'green' } },
    { caption: 'Latch lever: Unlocked (fully raised). This releases the gear latches.', active: ['lever', 'cable', 'latch'], status: { lever: 'UNLOCKED', latch: 'released', handle: 'NEUTRAL', gear: 'down' } },
    { caption: 'Gear handle: out and UP. Hydraulic pressure goes to the up side of the actuator and the gear retracts. Check the warning light.', active: ['handle', 'h-up', 'up', 'act-gear', 'gear'], status: { lever: 'UNLOCKED', handle: 'UP', gear: 'retracting', lights: 'warning light on' } },
    { caption: 'Check landing gear pressure reads 0 (gear up).', active: ['gauge'], status: { handle: 'UP', gear: 'UP', gauge: '0 psi' } },
    { caption: 'Gear handle: NEUTRAL. All gear valves close; pressure is trapped in the up side, which alone holds the gear up. The latches drop to spring-loaded and the lever moves itself to Spring Lock.', active: ['handle', 'up', 'lever', 'latch'], status: { lever: 'SPRING LOCK', handle: 'NEUTRAL', up: 'trapped pressure', gear: 'UP', gauge: '0 psi' } },
    { caption: 'Monitor gear pressure. If it rises with the gear up, the gear is probably sagging: move the handle UP momentarily to retract it fully.', active: ['gauge', 'down'], alert: ['gauge'], status: { gauge: 'rising? → handle UP briefly', gear: 'UP' } },
  ],
});

defineStepSchematic({
  id: 'gearExtend',
  title: 'Gear extension',
  caveat: 'Animated schematic of the extension sequence in the text. Physical linkages are not shown.',
  source: { doc: 'GTM-14', page: '14.4', section: 'Landing Gear Extension' },
  height: 450, nodes, edges,
  steps: [
    { caption: 'Check the latch lever is in Spring Lock.', active: ['lever'], status: { lever: 'SPRING LOCK', handle: 'NEUTRAL', gear: 'UP' } },
    { caption: 'Gear handle: DOWN. Pressure goes to the down side of the actuator and the gear extends; the spring-loaded latch locks the linkage.', active: ['handle', 'h-down', 'down', 'act-gear', 'gear', 'latch'], status: { handle: 'DOWN', gear: 'extending', lever: 'SPRING LOCK' } },
    { caption: 'Wait until landing gear pressure equals system pressure.', active: ['down', 'd-gauge', 'gauge'], status: { handle: 'DOWN', gauge: '= system pressure', gear: 'DOWN' } },
    { caption: 'Gear handle: NEUTRAL. The green light shows the gear down and locked with the latches in place.', active: ['handle', 'lights'], status: { handle: 'NEUTRAL', lights: 'GREEN', gear: 'DOWN & LOCKED' } },
    { caption: 'Latch lever: Positive Lock — push it down level with the floor and fit the retaining clip. The green light does not show the latch lever position. Visually confirm the gear is down.', active: ['lever', 'cable', 'latch'], status: { lever: 'POSITIVE LOCK', handle: 'NEUTRAL', lights: 'GREEN', gear: 'DOWN & LOCKED' } },
    { caption: 'Before landing, confirm gear pressure is normal (minimum 500 psi). If not, move the handle DOWN momentarily to put positive pressure on the gear.', active: ['gauge', 'down', 'd-gauge'], status: { gauge: '≥ 500 psi', gear: 'DOWN & LOCKED' } },
  ],
});
