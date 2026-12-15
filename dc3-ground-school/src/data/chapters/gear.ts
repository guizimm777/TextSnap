import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';
import '../sims/gear';

const S = ref('GTM-14');
const V = 'gtm-r1830';
const q = makeQ('gear', V);
const C = cov('GTM-14');

export const gearChapter: Chapter = {
  id: 'gear',
  number: 0,
  title: 'Landing gear and brakes',
  summary: 'Main gear, latch lever and handle, warnings, safety pins, tail wheel lock, brakes and parking brake.',
  sourceDocs: ['GTM-14'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'gear-main',
      title: 'Main landing gear',
      pages: [
        {
          type: 'teach', id: 'gear-1', title: 'Conventional gear',
          body: [
            'The DC-3 has conventional landing gear: retractable main wheels and a lockable tail wheel. The brakes are expander-tube type, controlled by the rudder pedals.',
            'Hydraulic pressure raises and lowers the main gear. Trapped pressure in the up lines holds it retracted; a spring-loaded latch locks the linkage when extended.',
          ],
          sources: [S('14.2', 'General'), S('14.2', 'Main Landing Gear')],
        },
        {
          type: 'teach', id: 'gear-2', title: 'Latch lever and gear handle',
          body: [
            'Two controls work the gear: the Landing Gear Latch Lever and the Landing Gear Handle.',
            'The latch lever has three positions: Positive Lock, Unlocked and Spring Lock. A cable connects it to the spring-loaded downlock latch in the wheel well. A retaining clip on the floor locks it in Positive Lock, where it also holds the downlock latch in place.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-gear-latch', caption: 'Landing Gear Latch Lever Operation / Details', source: S('14.5', undefined, 'Landing Gear Latch Lever Operation'), status: 'missing-extract' },
          sources: [S('14.2', 'Landing Gear Latch Lever and Handle'), S('14.5'), S('14.6')],
        },
        {
          type: 'teach', id: 'gear-3', title: 'Retraction, step by step',
          body: ['Step through the retraction. Note what holds the gear up afterwards.'],
          sim: 'gearRetract',
          sources: [S('14.2', 'Landing Gear Latch Lever and Handle'), S('14.4', 'Landing Gear Retraction')],
          narration: 'Retraction. Latch lever to unlocked, which releases the gear latches. Gear handle out and up. Check the warning light and that gear pressure reads zero. Gear handle to neutral: all gear valves close and pressure trapped in the up side of the actuator is the only thing holding the gear up. The latch lever moves itself to spring lock. Monitor gear pressure: if it rises, the gear is sagging, so move the handle up momentarily.',
        },
        {
          type: 'teach', id: 'gear-4', title: 'Extension, step by step',
          body: ['Step through the extension and the after-extension checks.'],
          sim: 'gearExtend',
          sources: [S('14.2'), S('14.4', 'Landing Gear Extension')],
          narration: 'Extension. Check the latch lever in spring lock. Gear handle down. Wait until gear pressure equals system pressure. Handle to neutral and check the green light. Latch lever to positive lock with the retaining clip; the green light does not show the latch lever position. Visually confirm the gear is down. Before landing, confirm gear pressure is normal.',
        },
        {
          type: 'teach', id: 'gear-5', title: 'Three things keep the gear down',
          body: [
            'Positive pressure in the gear down line is one of the three ways the gear is kept down and locked during taxi, takeoff and landing. The other two are the spring-loaded downlock latch and the latch lever in Positive Lock holding that latch.',
            'At shutdown, the Shutdown Checklist puts the gear handle DOWN to prevent excessive pressure from thermal expansion of the fluid.',
          ],
          sources: [S('14.2', 'Landing Gear Pressure Gauge'), S('14.2', 'Landing Gear Latch Lever and Handle')],
          review: 'The text says positive down-line pressure is “one of the three methods”; it does not list the other two explicitly. The latch and the latch lever in Positive Lock are inferred from the same page. Confirm with an instructor.',
        },
        { type: 'check', id: 'gear-main-check', title: 'Check: main gear', questionIds: ['GEAR-001', 'GEAR-002', 'GEAR-003', 'GEAR-004', 'GEAR-005', 'GEAR-006'] },
      ],
    },
    {
      id: 'gear-warn',
      title: 'Gear warnings and safety pins',
      pages: [
        {
          type: 'teach', id: 'gear-6', title: 'Warning horn and light',
          body: [
            'The warning horn, on the bulkhead above the First Officer’s seat, sounds when the main DC bus is powered, either throttle is below 17 in. MP (about ¼ throttle travel), and either gear is not locked down or the gear handle is not in Neutral.',
            'The amber gear warning light, on the First Officer’s instrument panel, comes on when the bus is powered and either gear is not locked down or the handle is not in Neutral.',
          ],
          sim: 'gearWarning',
          sources: [S('14.3', 'Landing Gear Warning Horn'), S('14.3', 'Landing Gear Warning Light')],
        },
        {
          type: 'teach', id: 'gear-7', title: 'Warning system check',
          body: ['Done on the interior preflight:'],
          bullets: [
            'Battery switch: EXT CART or BATT',
            'Gear indicator: GREEN',
            'Gear handle: DOWN → indicator ORANGE, warning ON',
            'Throttles: ADVANCE → warning OFF',
            'Right throttle: IDLE → warning ON',
            'Gear handle: NEUTRAL → warning OFF',
          ],
          sources: [S('14.4', 'Landing Gear Warning System Check')],
          review: 'Wording differs across the manual: the battery switch position is “BATT CART” in GTM 2.2 but “EXT CART” here; the warning light is “amber” on 14.3, “ORANGE” in this check and “Red” in the retraction procedure (14.4).',
        },
        {
          type: 'teach', id: 'gear-8', title: 'Safety pins',
          body: [
            'Landing gear safety pins lock the gear truss to the front spar while the airplane is parked or towed. Red flags show they are installed.',
            'Install them per the Termination Checklist and remove them per the Preflight Checklist. Store them in the cockpit on the bulkhead behind the Captain’s seat.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-gear-pin', caption: 'Landing Gear Safety Pin (installing)', source: S('14.7', undefined, 'Landing Gear Safety Pin'), status: 'missing-extract' },
          sources: [S('14.3', 'Landing Gear Safety Pins'), S('14.7')],
        },
        { type: 'check', id: 'gear-warn-check', title: 'Check: warnings', questionIds: ['GEAR-007', 'GEAR-008', 'GEAR-009'] },
      ],
    },
    {
      id: 'gear-tail',
      title: 'Tail wheel',
      pages: [
        {
          type: 'teach', id: 'gear-9', title: 'Lockable, free-castering tail wheel',
          body: [
            'The handle below the control pedestal is cable-connected to a locking pin at the tail wheel. It is spring-loaded forward and has a detent to hold it aft.',
            'Released forward, the spring-loaded pin engages a hole in a disk on the tail wheel, but only once the wheel is aligned with the airplane’s centerline. Pulled aft, the pin comes out and the wheel casters freely through 360°.',
          ],
          sources: [S('14.3', 'Tail Wheel')],
          review: 'The source labels the forward position “(unlocked)” but describes the pin engaging there; it also labels the aft position “(unlocked)”. By the mechanism described, forward = locked, aft = unlocked. Confirm on the airplane.',
        },
        {
          type: 'teach', id: 'gear-10', title: 'When to lock it',
          body: [
            'The tail wheel must be locked for all takeoffs and landings. Typically lock it while turning onto the runway for takeoff and leave it locked until taxi speed on the rollout.',
          ],
          caution: 'Do not tow the aircraft with the tail wheel locked.',
          sources: [S('14.3', 'Tail Wheel'), S('14.4', 'Tail Wheel Locking and Unlocking')],
        },
        { type: 'check', id: 'gear-tail-check', title: 'Check: tail wheel', questionIds: ['GEAR-010', 'GEAR-011'] },
      ],
    },
    {
      id: 'gear-brakes',
      title: 'Brakes',
      pages: [
        {
          type: 'teach', id: 'gear-11', title: 'Expander-tube brakes',
          body: [
            'Pressing the tops of the rudder pedals applies hydraulic system pressure to the inboard and outboard brakes on each main wheel.',
            'A pressure limiter caps brake pressure at 350 psi to reduce sensitivity. Hot brakes stop less well.',
          ],
          sources: [S('14.3', 'Brakes')],
        },
        {
          type: 'teach', id: 'gear-12', title: 'Brakes with and without engines',
          body: ['With either or both engines running: check system pressure (500 psi minimum), then use the pedals.', 'With both engines inoperative: press the pedals, open the Star Valve, and work the hand pump as needed.'],
          sources: [S('14.4', 'Brakes')],
        },
        {
          type: 'teach', id: 'gear-13', title: 'Parking brake',
          body: ['The parking brake knob is on the lower panel of the control pedestal. System pressure should be at least 500 psi; if lower, use the Emergency Hand Pump.'],
          bullets: [
            'Set: press both pedals fully, pull the knob full aft, release the pedals, then release the knob.',
            'Release: press both pedals firmly and confirm the knob has released.',
          ],
          sources: [S('14.3', 'Parking Brakes'), S('14.4', 'Parking Brake')],
        },
        {
          type: 'teach', id: 'gear-14',
          varies: 'Minimum brake pressure might differ between airplanes and manuals: 500 psi in the GTM, 450 psi in a 1952 airline guide. Use the values of the airplane you fly.', title: 'Gear and brake limits',
          body: ['Two 500 psi minimums:'],
          facts: [
            { item: 'Minimum landing gear pressure for landing', value: '500 psi', source: S('14.4', 'Limitations') },
            { item: 'Minimum system pressure for brakes', value: '500 psi', source: S('14.4', 'Limitations') },
            { item: 'Brake pressure limiter', value: '350 psi', source: S('14.3', 'Brakes') },
          ],
          sources: [S('14.4', 'Limitations')],
        },
        { type: 'check', id: 'gear-brk-check', title: 'Chapter check: landing gear and brakes', questionIds: ['GEAR-012', 'GEAR-013', 'GEAR-014', 'GEAR-015'] },
      ],
    },
  ],
};

export const gearQuestions = [
  q('GEAR-001', 'Explain what holds the gear up', 'flow', 'With the gear up and the handle in NEUTRAL, what holds the gear up?', ['A mechanical uplock hook', 'Pressure trapped in the up side of the actuator', 'The accumulator', 'The latch lever in Spring Lock'], 1, 'In NEUTRAL all gear valves close, trapping pressure in the up side; the gear is held up only by this trapped pressure.', S('14.2', 'Landing Gear Latch Lever and Handle')),
  q('GEAR-002', 'Know latch lever positions', 'mc', 'What are the latch lever’s three positions?', ['Up, Neutral, Down', 'Positive Lock, Unlocked, Spring Lock', 'Locked, Free, Park', 'Open, Trail, Close'], 1, 'Positive Lock, Unlocked and Spring Lock.', S('14.2', 'Landing Gear Latch Lever and Handle')),
  q('GEAR-003', 'Sequence retraction', 'scenario', 'After takeoff, what must you do before the gear handle can raise the gear?', ['Pump the hand pump to build pressure', 'Place the latch lever in Unlocked (fully raised)', 'Put the handle in NEUTRAL first', 'Open the Star Valve'], 1, 'The latch lever must be placed in Unlocked to release the gear latches; then the handle goes UP.', S('14.2', 'Landing Gear Latch Lever and Handle')),
  q('GEAR-004', 'Interpret gear pressure with gear up', 'indication', 'In cruise with the gear up, the gear pressure gauge starts to show pressure. Likely cause and action?', ['Normal: ignore it', 'Gear sagging down: move the handle UP momentarily', 'Leak: close the shutoff valves', 'Accumulator failure: open the Star Valve'], 1, 'Increasing pressure with the gear up may mean the gear is sagging; move the handle momentarily UP to fully retract it.', S('14.2', 'Landing Gear Latch Lever and Handle')),
  q('GEAR-005', 'Sequence extension', 'scenario', 'Gear handle DOWN for landing. When do you return it to NEUTRAL?', ['Immediately', 'When gear pressure equals system pressure', 'After touchdown', 'When the horn stops'], 1, 'Wait until landing gear pressure equals system pressure, then handle NEUTRAL and check the green light.', S('14.4', 'Landing Gear Extension')),
  q('GEAR-006', 'Interpret the green light', 'indication', 'What does the green gear light NOT tell you?', ['That the gear is down', 'That the latches are in place', 'The latch lever position', 'That the gear is locked'], 2, 'The green light shows the gear down and locked with latches in place but does not indicate the latch lever position.', S('14.2', 'Landing Gear Latch Lever and Handle')),
  q('GEAR-007', 'Apply horn logic', 'scenario', 'Bus powered, gear down and locked, handle NEUTRAL, right throttle at idle. Does the horn sound?', ['Yes, because a throttle is below 17 in.', 'No: the gear is locked down and the handle is in NEUTRAL', 'Yes, it always sounds with a throttle at idle', 'Only if the left throttle is also at idle'], 1, 'The horn needs a throttle below 17 in. AND either gear not locked down or the handle not in Neutral.', S('14.3', 'Landing Gear Warning Horn')),
  q('GEAR-008', 'Apply horn logic (2)', 'scenario', 'On approach, gear down and locked, but you left the gear handle DOWN. One throttle drops below 17 in. MP. What happens?', ['Nothing: the gear is down and locked', 'The horn sounds, because the handle is not in Neutral', 'Only the green gear light goes out', 'The gear retracts'], 1, 'The horn also sounds if the gear handle is not in the Neutral position, with bus power and a throttle below 17 in.', S('14.3', 'Landing Gear Warning Horn')),
  q('GEAR-009', 'Handle safety pins', 'mc', 'What do the gear safety pins lock, and where are they stored?', ['The tail wheel; stored behind the F/O seat', 'The gear truss to the front spar; stored on the bulkhead behind the Captain’s seat', 'The gear handle; stored on the pedestal', 'The downlock latch; stored in the wheel well'], 1, 'They lock the gear truss to the front spar while parked or towed and are stored on the bulkhead behind the Captain’s seat.', S('14.3', 'Landing Gear Safety Pins')),
  q('GEAR-010', 'Know tail wheel lock behavior', 'mc', 'You release the tail wheel handle forward while turning. When does the pin engage?', ['Immediately, even in a turn', 'Only when the tail wheel is aligned with the airplane’s longitudinal axis', 'Never in a turn: the handle must be pulled aft', 'After about 5 seconds'], 1, 'The pin will not engage until the tail wheel is aligned with the longitudinal axis.', S('14.3', 'Tail Wheel')),
  q('GEAR-011', 'Apply tail wheel rules', 'scenario', 'A tug is about to tow the airplane. How must the tail wheel be?', ['Locked', 'Unlocked', 'Either', 'Removed'], 1, 'Do not tow the aircraft with the tail wheel locked. It must be locked for all takeoffs and landings.', S('14.3', 'Tail Wheel')),
  q('GEAR-012', 'Know brake pressure limiter', 'limit', 'To what does the pressure limiter cap brake pressure?', ['250 psi', '350 psi', '500 psi', '950 psi'], 1, 'A pressure limiter reduces brake sensitivity by limiting pressure to 350 psi.', S('14.3', 'Brakes')),
  q('GEAR-013', 'Brake with no engines', 'scenario', 'Both engines are stopped and you need brakes. What do you do?', ['Nothing works with both engines stopped', 'Press the pedals, open the Star Valve and operate the hand pump', 'Pull the parking brake only', 'Close the shutoff valves and press the pedals'], 1, 'Both engines inoperative: depress pedals, open the Star Valve, operate the hand pump.', S('14.4', 'Brakes')),
  q('GEAR-014', 'Set the parking brake', 'scenario', 'Setting the parking brake: you pressed both pedals fully and pulled the knob aft. What next?', ['Release the knob first, then the pedals', 'Release the pedals, then release the knob', 'Hold both for 10 seconds, then release together', 'Open the Star Valve, then release the knob'], 1, 'Release the pedals before releasing the parking brake knob.', S('14.4', 'Parking Brake')),
  q('GEAR-015', 'State landing gear pressure minimum', 'limit', 'What is the minimum landing gear pressure for landing?', ['350 psi', '500 psi', '750 psi', '950 psi'], 1, 'Minimum landing gear pressure for landing 500 psi; minimum system pressure for brakes 500 psi.', S('14.4', 'Limitations')),
];

export const gearCoverage = [
  C('14.2', 'Main landing gear', 'covered', ['gear-main']),
  C('14.2', 'Latch lever and handle', 'covered', ['gear-main']),
  C('14.2', 'Landing gear pressure gauge', 'covered', ['gear-main']),
  C('14.3', 'Landing gear warning horn', 'covered', ['gear-warn']),
  C('14.3', 'Landing gear warning light', 'needs-review', ['gear-warn'], 'Amber / orange / red wording differs.'),
  C('14.3', 'Landing gear safety pins', 'covered', ['gear-warn']),
  C('14.3', 'Tail wheel', 'needs-review', ['gear-tail'], 'Forward position labeled “unlocked” in source.'),
  C('14.3', 'Brakes / parking brakes', 'covered', ['gear-brakes']),
  C('14.4', 'Warning system check', 'covered', ['gear-warn']),
  C('14.4', 'Retraction / extension', 'covered', ['gear-main']),
  C('14.4', 'Tail wheel locking', 'covered', ['gear-tail']),
  C('14.4', 'Brakes and parking brake operation', 'covered', ['gear-brakes']),
  C('14.4', 'Emergency hand pump use', 'covered', ['hyd-units'], 'Taught in Hydraulics.'),
  C('14.4', 'Limitations', 'covered', ['gear-brakes']),
  C('14.5', 'Latch lever operation diagram', 'covered', ['gear-main'], 'Figure shown.'),
  C('14.6', 'Latch lever details', 'covered', ['gear-main'], 'Figure shown.'),
  C('14.7', 'Installing landing gear safety pin', 'covered', ['gear-warn'], 'Figure shown.'),
];
