import { defineStepSchematic } from './stepSchematic';

// Pressure sources of the hydraulic system as described in GTM 13.2–13.4.
defineStepSchematic({
  id: 'hydSources',
  title: 'Where hydraulic pressure comes from',
  caveat: 'Animated schematic of the relationships stated in the text (pumps, regulator, relief valve, accumulator, Star Valve, hand pump, reservoir standpipe). Physical routing and valve positions are not shown; see the hydraulic schematic and diagram in the manual.',
  source: { doc: 'GTM-13', page: '13.2', section: 'Hydraulic System Components' },
  height: 460,
  nodes: [
    { id: 'res', label: 'Reservoir (13 qt)', x: 500, y: 50 },
    { id: 'lp', label: 'Left engine pump', x: 170, y: 160 },
    { id: 'rp', label: 'Right engine pump', x: 830, y: 160 },
    { id: 'reg', label: 'Pressure regulator', x: 500, y: 160 },
    { id: 'rel', label: 'Relief valve', x: 500, y: 250 },
    { id: 'sys', label: 'Gear · flaps · brakes · cowl flaps · wipers', x: 500, y: 400, w: 440 },
    { id: 'acc', label: 'Accumulator (N₂ 250 psi)', x: 830, y: 320 },
    { id: 'star', label: 'Star Valve', x: 170, y: 320 },
    { id: 'hp', label: 'Emergency hand pump', x: 170, y: 420 },
  ],
  edges: [
    { id: 'e-res-lp', points: [[405, 50], [170, 50], [170, 138]] },
    { id: 'e-res-rp', points: [[595, 50], [830, 50], [830, 138]] },
    { id: 'e-lp-reg', points: [[265, 160], [405, 160]] },
    { id: 'e-rp-reg', points: [[735, 160], [595, 160]] },
    { id: 'e-reg-sys', points: [[500, 182], [500, 228], [500, 272], [500, 378]] },
    { id: 'e-acc-sys', points: [[830, 342], [830, 400], [720, 400]] },
    { id: 'e-sys-acc', points: [[595, 300], [830, 300], [830, 298]] },
    { id: 'e-hp-star', points: [[170, 398], [170, 342]] },
    { id: 'e-star-acc', points: [[265, 320], [735, 320]] },
    { id: 'e-res-hp', points: [[405, 60], [60, 60], [60, 420], [75, 420]] },
  ],
  steps: [
    { caption: 'Normal: each engine-driven pump (2 gpm at 1500 psi capability) draws from the reservoir standpipe. The regulator holds system pressure at 950 ± 50 psi.', active: ['res', 'lp', 'rp', 'e-res-lp', 'e-res-rp', 'e-lp-reg', 'e-rp-reg', 'reg', 'e-reg-sys', 'sys'], status: { reg: '950 ± 50 psi', star: 'CLOSED', lp: 'running', rp: 'running' } },
    { caption: 'If the regulator fails, the relief valve keeps pressure from exceeding 1100 ± 50 psi.', active: ['rel', 'reg', 'e-reg-sys'], alert: ['reg'], status: { reg: 'failed', rel: 'limits 1100 ± 50 psi' } },
    { caption: 'One pump fails: the remaining pump provides enough pressure to operate all hydraulic units.', active: ['res', 'rp', 'e-res-rp', 'e-rp-reg', 'reg', 'e-reg-sys', 'sys'], alert: ['lp'], status: { lp: 'failed', rp: 'running', reg: '950 ± 50 psi' } },
    { caption: 'The accumulator (dry nitrogen, 250 psi) gives reserve pressure when the pumps are not running, adds pressure when demand exceeds pump output, and absorbs surges.', active: ['acc', 'e-acc-sys', 'sys', 'e-sys-acc'], status: { acc: 'reserve / surge damping' } },
    { caption: 'Engines not running or pumps failed: handles NEUTRAL, Star Valve OPEN, pump the hand pump to the desired pressure. Hand-pump pressure goes to the accumulator and then to the system.', active: ['hp', 'e-hp-star', 'star', 'e-star-acc', 'acc', 'e-acc-sys', 'sys', 'e-res-hp'], alert: ['lp', 'rp'], status: { star: 'OPEN', hp: 'pumping', lp: 'off', rp: 'off' } },
    { caption: 'Then close the Star Valve (clockwise). In normal operation it stays CLOSED so the units are actuated directly without charging the accumulator.', active: ['star'], status: { star: 'CLOSED' } },
    { caption: 'Leak: the normal system draws from a standpipe, so 3 quarts stay below it for the hand pump (10 qt above the standpipe for the normal system).', active: ['res', 'e-res-hp', 'hp'], alert: ['lp', 'rp'], status: { res: '3 qt emergency reserve' } },
  ],
});
