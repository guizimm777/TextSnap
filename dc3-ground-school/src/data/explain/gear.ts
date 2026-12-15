import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-14');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'gear-1': [
    {
      title: 'Why it matters',
      paras: [
        'Conventional gear puts the center of gravity behind the main wheels. The FTM explains what that means. In flight the airplane is stable, but on the ground the tail wants to swing around and the airplane is open to ground loops. Heavy braking with the tail on the ground can also tip the airplane onto its nose.',
        'Keep flying the airplane until it is parked, shut down and chocked.',
      ],
      sources: [G('14.2', 'General'), F1('1.11', 'Basic Tail Wheel Operations'), F1('1.12', 'Basic Tail Wheel Operations')],
    },
  ],
  'gear-2': [
    {
      title: 'Before Landing: four checks',
      paras: [
        'The FTM Before Landing response for the gear has four parts, and both pilots say them. Look at the latch lever: “Down and latched”. Look at the gear handle: “Handle neutral”. Look at the gauge: “Pressure up”. Look at the indicator: “Green light”.',
        'The green light shows the gear is down and the latches are in place. It does not show the latch lever position, so you must look at the lever.',
      ],
      sources: [G('14.2', 'Landing Gear Latch Lever and Handle'), F1('1.6', 'Before Landing')],
    },
  ],
  'gear-3': [
    {
      title: 'In the cockpit',
      paras: [
        'The pilot flying calls “Gear up” only after the pilot not flying calls “Positive rate”, with a climb shown on both altimeters. The PNF lifts the latch lever to Unlocked, raises the handle and waits for gear pressure to read 0. Then the handle goes to NEUTRAL, and the latch lever drops to Spring Lock by itself.',
        'The After Takeoff checklist confirms it: gear up, handle neutral, pressure 0.',
      ],
      sources: [G('14.2', 'Landing Gear Latch Lever and Handle'), G('14.4', 'Landing Gear Retraction'), F1('1.5', 'Takeoff'), F2('2.8', 'After Takeoff')],
    },
    {
      title: 'Why the gear can sag',
      paras: [
        'With the handle in NEUTRAL, the gear is held up only by fluid trapped in the up side of the actuators. If that trapped pressure is lost, the gear slowly drops and pressure shows on the gear gauge. Move the handle to UP momentarily to retract it fully again.',
      ],
      sources: [G('14.2', 'Landing Gear'), G('14.4', 'Note')],
    },
  ],
  'gear-4': [
    {
      title: 'In the cockpit',
      paras: [
        'The FTM pattern call is “1/4 flaps, landing gear down, Before Landing checklist”. The PNF puts the handle down. When the latch drops into the locked position, the handle goes to NEUTRAL and the latch lever is pushed down to the floor and clipped. Then the PNF checks pressure and the green light. Both pilots also look out their windows to see the gear is down.',
      ],
      sources: [G('14.4', 'Landing Gear Extension'), F1('1.6', 'Before Landing')],
    },
    {
      title: 'If there is no hydraulic pressure',
      paras: [
        'The gear can free-fall. Put the handle DOWN, dive if necessary and pull up to swing the gear down, then put the handle in NEUTRAL. If the green light does not come on and the latch will not engage, use the hand pump with the handle DOWN to push the gear into the latches. Look to confirm the gear is down, and land normally whatever the red light shows.',
        'After landing, do not taxi until the gear pins are installed.',
      ],
      sources: [F3('3.6', 'Emergency Landing Gear Operation'), F3('3.7', 'Landing Gear Latch Failure')],
    },
  ],
  'gear-5': [
    {
      title: 'Remember them as three',
      paras: [
        'The downlock latches, pressure in the down line, and the latch lever locked in Positive Lock. Another operator’s study notes list three things too, but differently: the “spades”, downside pressure, and the linkage being 3 degrees over center. Learn the GTM list and know that other operators describe it another way.',
      ],
      sources: [G('14.2', 'Landing Gear Pressure Gauge'), NT('2')],
    },
    {
      title: 'Splitting the handles',
      paras: [
        'After the engines stop and the gear pins are in, the FTM puts the gear handle DOWN and the flap handle UP. This is called “splitting the handles”. It lets the pressure in the actuators equalize with system pressure so heat cannot build it up.',
      ],
      sources: [F2('2.10', 'Parking Procedures')],
    },
  ],
  'gear-6': [
    {
      title: 'Why the throttle trigger',
      paras: [
        'Pulling a throttle back below about 17 in. is what you do to land. If the gear is not down and locked at that point, the horn tells you. The light covers a second case: the gear handle left out of NEUTRAL, which would leave the hydraulic valves open.',
      ],
      sources: [G('14.3', 'Landing Gear Warning Horn'), G('14.3', 'Landing Gear Warning Light')],
    },
  ],
  'gear-7': [
    {
      title: 'Why this sequence',
      paras: [
        'The check proves each part of the logic. Gear handle DOWN with the gear already down tests the handle-not-in-NEUTRAL case. Throttles forward proves the horn silences with power up. Right throttle to IDLE proves one throttle alone is enough. Handle back to NEUTRAL proves everything goes quiet when all is normal.',
      ],
      sources: [G('14.4', 'Landing Gear Warning System Check'), F2('2.2', 'Interior Inspection')],
    },
  ],
  'gear-8': [
    {
      title: 'When they go in and out',
      paras: [
        'The pins come out on the walkaround: each main gear pin is REMOVED on the exterior inspection, and the Before Start checklist confirms the pins are on board. At the end of the day they go in after the chocks are placed and the engines stop.',
        'After a gear latch failure, the FTM says not to taxi until the pins are installed.',
      ],
      sources: [G('14.3', 'Landing Gear Safety Pins'), F2('2.3', 'Exterior Inspection'), F2('2.4', 'Before Start'), F2('2.10', 'Parking Procedures'), F3('3.7', 'Landing Gear Latch Failure')],
    },
  ],
  'gear-9': [
    {
      title: 'Towing',
      paras: [
        'Never tow the airplane with the tail wheel locked. The FTM makes the person connecting the tow bar responsible for checking it is unlocked in the cockpit. Towing locked can damage the airplane.',
        'Another operator’s study notes list three things before towing: parking brake released, tail wheel unlocked, and a crew member riding the brakes.',
      ],
      sources: [G('14.3', 'Caution'), F1('1.2', 'Standard Operating Procedures'), NT('3')],
    },
  ],
  'gear-10': [
    {
      title: 'Taxi technique',
      paras: [
        'The FTM taxi advice: lock the tail wheel on long straight taxiways. Before a corner, slow early, unlock the tail wheel and add power on the outside engine through the turn. Do not let the inside wheel stop in a sharp turn.',
        'The Before Takeoff final item is “Tail wheel – locked”, done once lined up on the centerline. The Descent checklist also locks it.',
      ],
      sources: [G('14.4', 'Tail Wheel Locking and Unlocking'), F1('1.26', 'Taxiing'), F1('1.5', 'Takeoff'), F2('2.8', 'Descent')],
    },
  ],
  'gear-11': [
    {
      title: 'Using the brakes',
      paras: [
        'Check the brakes within 5 feet or 5 seconds of starting to taxi. Do not ride them. Steer with rudder, differential power and as little differential braking as possible.',
        'On landing, use brakes only when runway length requires it or rudder alone cannot hold direction. With the tail still flying, the airplane is unlikely to nose over. Once the tail is down, brake carefully and hold the control wheel full aft to keep weight on the tail wheel.',
      ],
      sources: [G('14.3', 'Brakes'), F1('1.26', 'Taxiing'), F1('1.12', 'Pitch'), F1('1.55', 'Normal and Crosswind Approaches and Landings')],
    },
    {
      title: 'A discrepancy to know',
      paras: [
        'The GTM pressure limiter caps the brakes at 350 psi. Another operator’s study notes say 300 psi for expander-tube brakes. Use the GTM figure.',
      ],
      sources: [G('14.3', 'Brakes'), NT('3')],
    },
  ],
  'gear-12': [
    {
      title: 'Emergency braking in flight terms',
      paras: [
        'The FTM procedure applies when hydraulic pressure is below 675 psi. Put the gear and flap handles in NEUTRAL. The Captain presses the pedals and the First Officer works the hand pump. The Star Valve stays CLOSED.',
        'Do not pump the brakes: each time the pedals are released, the pressure built up is lost. Before landing, press the pedals and pump until slight pressure is felt; that tells you the brakes will work.',
      ],
      sources: [G('14.4', 'Brakes'), F3('3.7', 'Emergency Use of Brakes')],
    },
  ],
  'gear-13': [
    {
      title: 'Why the order',
      paras: [
        'In effect, the pedals apply the brakes and the knob holds them on. So press the pedals first, pull the knob, release the pedals while the knob holds the pressure, then release the knob. If system pressure is under 500 psi, there may not be enough pressure to trap: use the hand pump first.',
      ],
      sources: [G('14.3', 'Parking brakes'), G('14.4', 'Parking Brake')],
    },
  ],
  'gear-14': [
    {
      title: 'Why they are both 500',
      paras: [
        'Both limits protect the same thing: pressure where you need it on the ground. 500 psi in the gear down line keeps the gear held down for landing, and 500 psi system pressure gives you brakes. Another operator’s study notes put it plainly: zero hydraulic pressure at start-up means no brakes.',
      ],
      sources: [G('14.4', 'Limitations'), NT('3')],
    },
  ],
});
