import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-15');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'fc-1': [
    {
      title: 'Why it matters',
      paras: [
        'Because the primary controls are cable-driven, they keep working with no hydraulic or electrical power at all. Only the flaps need hydraulics. If you lose hydraulics, you still have ailerons, elevators, rudder and trim, but flaps only with the hand pump.',
        'The taxi checklist includes a full flight control check. The First Officer checks the ailerons and elevators, the Captain checks the rudder for free and full travel, and the call is “Tops” – “Bottoms”.',
      ],
      sources: [G('15.2', 'General'), F1('1.4', 'Taxi Checklist'), F2('2.6', 'Taxi')],
    },
  ],
  'fc-2': [
    {
      title: 'Why the balance weights matter',
      paras: [
        'The counterbalance weights built into each surface help prevent flutter, and the surfaces are fabric over metal frames. Any damage to the fabric, or a missing balance weight, is a reason to ask maintenance before flight. The FTM walkaround checks each surface, its cotter pins, ground straps, static wicks and movement.',
      ],
      sources: [G('15.2', 'Control Surfaces'), F2('2.3', 'Exterior Inspection')],
      basis: 'background',
    },
  ],
  'fc-3': [
    {
      title: 'On the checklists',
      paras: [
        'The Before Start checklist says “Trims – 3 checked / 0”: check all three and set them to zero. Before takeoff, trim is called again as “0, 0, 0”. On the walkaround, check that the trim tab settings match what the cockpit dials show, and check the trim rods and cotter pins.',
        'On landing, the After Landing checklist resets elevator trim to 0.',
      ],
      sources: [G('15.2', 'Trim Tabs'), F2('2.4', 'Before Start'), F2('2.7', 'Before Takeoff'), F2('2.3', 'Exterior Inspection'), F2('2.9', 'After Landing')],
    },
  ],
  'fc-4': [
    {
      title: 'With one engine out',
      paras: [
        'After an engine failure the GTM says to expect 2½ to 3 degrees of rudder trim, and the airplane will be nose heavy. Use the rudder trim to take the foot load off. The FTM adds: trim to keep the dead-engine wing between level and 5 degrees up, and do not normally bank more than 10 degrees.',
      ],
      sources: [G('15.2', 'Trim'), ref('GTM-01')('1.3', 'Trim'), F3('3.3', 'Engine Failure or Fire Notes')],
    },
  ],
  'fc-5': [
    {
      title: 'Why it matters',
      paras: [
        'An airplane that takes off with a control lock in place cannot be controlled. That is why the locks appear several times: the FTM walkaround removes the rudder and elevator locks, and the Before Start checklist calls “Control locks – removed and stowed”.',
        'When parked without control blocks, the FTM says a pilot must stay at the controls to protect them from wind and prop blast. In high or gusty winds or thunderstorms, all control blocks, chocks and tie-downs are required.',
      ],
      sources: [G('15.2', 'Control Locks'), F2('2.3', 'Exterior Inspection'), F2('2.4', 'Before Start'), F2('2.10', 'Parking Procedures')],
    },
  ],
  'fc-6': [
    {
      title: 'How you use them',
      paras: [
        'Split flaps add much more drag than lift. That makes them good for steep approaches and slowing down, and it means you take them away first on a go-around. The FTM stall recovery and go-around both bring the flaps up early.',
        'The FTM landing technique is a wheel landing with full flaps at the lowest speed possible. The DC-3 floats with any extra speed and has no spoilers to hold it on the ground.',
      ],
      sources: [G('15.2', 'Wing Flaps'), F1('1.40', 'Stall Recovery'), F2('2.9', 'Two Engine Go-around'), F1('1.55', 'Normal and Crosswind Approaches and Landings')],
    },
    {
      title: 'Water and slush',
      paras: [
        'The FTM warns that water or slush on the runway can damage flap surfaces, so use caution and good judgment with flaps under those conditions.',
      ],
      sources: [F2('2.9', 'Water or slush on the runway')],
    },
  ],
  'fc-7': [
    {
      title: 'In the cockpit',
      paras: [
        'The pilot flying calls for the flaps, and the pilot not flying moves the selector, watches the indicator and returns the handle to NEUTRAL. The normal call is “1/4 flaps, landing gear down, Before Landing checklist”, with more flaps as speed comes down below 97 knots.',
        'On the Taxi checklist the flaps go UP, the indicator should read 0, and the handle goes back to NEUTRAL.',
      ],
      sources: [G('15.3', 'Operation'), F1('1.6', 'Before Landing'), F2('2.6', 'Taxi')],
    },
    {
      title: 'Emergency flap extension',
      paras: [
        'With fluid left for the hand pump: Star Valve CLOSED, flap handle DOWN, pump the flaps to the desired setting, then handle to NEUTRAL. The FTM suggests using the hand pump sparingly for flaps to save fluid for braking after landing. If the flaps will not go down, do not keep trying: there is probably a leak in the flap down line.',
      ],
      sources: [F3('3.7', 'Emergency Wing Flap Operation')],
    },
  ],
  'fc-8': [
    {
      title: 'What the relief valve does and does not do',
      paras: [
        'The relief valve only protects the flaps while they are extending. Once they are out, nothing pulls them back if you speed up. The flap speeds are yours to respect, especially on a go-around, when the airplane accelerates quickly.',
        'Another operator’s study notes describe the same protection as a flap restrictor set at 485 psi, in case full flaps are selected at too high an airspeed.',
      ],
      sources: [G('15.3', 'Flap Relief Valve'), NT('2')],
    },
  ],
  'fc-9': [
    {
      title: 'Splitting the handles',
      paras: [
        'At shutdown the flap handle goes UP and the gear handle DOWN. The FTM calls this “splitting the handles”. It lets pressure in the actuators equalize with system pressure so that heat cannot build it up while the airplane sits.',
      ],
      sources: [G('15.2', 'Wing Flaps'), F2('2.10', 'Parking Procedures')],
    },
  ],
  'fc-10': [
    {
      title: 'Why it matters',
      paras: [
        'With flaps down the positive limit falls from +2.83 G to +1.58 G. Avoid steep, loaded turns with flaps out. The FTM pattern technique keeps bank to 15 degrees in maneuvering turns.',
      ],
      sources: [G('15.3', 'Limitations'), ref('GTM-01')('1.4', 'Load Limits'), F2('2.9', 'Approach and Landing Notes')],
    },
  ],
});
