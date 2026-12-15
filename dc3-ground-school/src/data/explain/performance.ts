import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-19');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'perf-1': [
    {
      title: 'Two sets of numbers',
      paras: [
        'The GTM performance chapter and the FTM power table both list power settings, and they are not the same for climb and cruise. The FTM uses climb power of 36 in. and 2350 RPM (800 BHP) and a cruise/climb of 31 in. and 2050 RPM (600 BHP). The GTM uses normal climb at 2050 RPM (700 BHP) and normal cruise at 2050 RPM (625 BHP) from the charts.',
        'Ask your instructor which your operator uses. Both agree on takeoff (48 in., 2700) and METO (42 in., 2550).',
      ],
      sources: [G('19.3', 'Power Settings'), F2('2.8', 'Power Settings'), ref('GTM-06')('6.7', 'Limitations')],
    },
  ],
  'perf-2': [
    {
      title: 'Why readjust',
      paras: [
        'With a fixed throttle, manifold pressure drops as you climb because the air gets thinner. To hold constant power, open the throttle a little at least every 1000 ft. Eventually the throttle is fully open: that is the full-throttle height for that setting.',
      ],
      sources: [G('19.2', 'Climb'), G('19.3', 'Climb')],
    },
  ],
  'perf-3': [
    {
      title: 'How to read a chart',
      paras: [
        'Find your pressure altitude, then your carburetor air temperature, and read the manifold pressure. If you fall between printed values, interpolate yourself and check with your instructor; the app does not interpolate.',
      ],
      sources: [G('19.2', 'Power Charts'), G('19.3', 'Power Charts')],
    },
  ],
  'perf-4': [
    {
      title: 'Why this order',
      paras: [
        'Holding climb power until cruise speed lets the airplane accelerate quickly. Only then do you reduce to cruise power, lean to AUTO LEAN and close the cowl flaps. The FTM Cruise checklist covers the same items: cruise power set, fuel selectors as required, CHTs checked, cowl flaps CLOSED and OFF, mixtures AUTO LEAN.',
        'Wait at least five minutes at cruise before recording the engine trend readings in the logbook, so everything has stabilized.',
      ],
      sources: [G('19.3', 'Cruise'), F2('2.8', 'Cruise Checklist'), F1('1.7', 'Flight Records')],
    },
  ],
  'perf-5': [
    {
      title: 'In practice',
      paras: [
        'Holding power gives about 64 gallons per hour, much less than cruise. The GTM holding speeds are 105–120 KIAS. If you expect to hold, plan the extra fuel.',
      ],
      sources: [G('19.3', 'Holding'), ref('GTM-01')('1.3', 'Operations Speeds')],
    },
  ],
  'perf-6': [
    {
      title: 'Planning with it',
      paras: [
        'For a rough plan, the GTM average of 90 gallons per hour block to block is the number to start with. With 802 usable gallons, that is about 8.9 hours of fuel before reserves. Real planning must include taxi, climb, alternate and reserve. The FTM asks for enroute, approach, alternate, reserve and total fuel.',
      ],
      sources: [G('19.2', 'Fuel Consumption'), G('19.3', 'Fuel Consumption'), ref('GTM-05')('5.4', 'Limitations'), F1('1.13', 'Basic Flight Planning')],
    },
  ],
  'perf-7': [
    {
      title: 'Why the two powers',
      paras: [
        'The GTM gives minimum takeoff distances at 48 in. and at 42 in. The FTM normally takes off at 42 in. to preserve engine life when weight and runway are not limiting. These distances are minimums with no wind; real runways need margin, and the FTM’s abort decision speed is 84 KIAS.',
      ],
      sources: [G('19.2', 'Takeoff'), ref('GTM-06')('6.6', 'Takeoff Power'), F1('1.5', 'Takeoff')],
    },
  ],
  'perf-8': [
    {
      title: 'In practice',
      paras: [
        'After a normal takeoff, the FTM reduces to METO at 100 KIAS, climb power at 400 ft and cruise/climb at 1000 ft above field elevation. Climb at the speeds the GTM gives, 115 KIAS for a normal climb.',
      ],
      sources: [G('19.2', 'Climb'), F1('1.5', 'Takeoff'), ref('GTM-01')('1.3', 'Operations Speeds')],
    },
  ],
  'perf-9': [
    {
      title: 'Why the margins are small',
      paras: [
        'About 425 FPM at sea level on one engine, at 25,200 lb and METO, is not much. The FTM explains the FAR Part 25 climb segments. After an engine failure, you climb at V2 (84 KIAS) to 400 ft, then accelerate to VYse (95 KIAS). The fourth segment needs a 1.2% gradient, about 155 FPM at 95 KIAS with no wind.',
        'Any extra drag (a windmilling propeller, gear down, flaps out, a slip) can take that margin away. That is why the memory items clean up the airplane and feather the propeller quickly.',
      ],
      sources: [G('19.3', 'Single Engine Operation'), F1('1.8', 'Takeoff Segments'), F1('1.33', 'Powerplant Failure During Takeoff'), F1('1.9', 'Engine Failure Procedures')],
    },
    {
      title: 'Speed on one engine',
      paras: [
        'The FTM is blunt: 84 KIAS is the only speed that gives a single-engine climb right after takeoff. Slower risks loss of control below VMC; faster is likely to cause a descent toward the terrain.',
      ],
      sources: [F1('1.32', 'Powerplant Failure During Takeoff')],
    },
  ],
  'perf-10': [
    {
      title: 'Why keep cruise power',
      paras: [
        'Descending with power on avoids the high-RPM, low-manifold-pressure combination the GTM warns about. On all descents except final approach and ILS approaches, keep a “square” engine (manifold pressure at least equal to RPM in hundreds).',
      ],
      sources: [G('19.3', 'Descent'), ref('GTM-06')('6.7', 'Limitations')],
    },
    {
      title: 'Gliding',
      paras: [
        'Another operator’s study notes give a glide of about 14 statute miles from 5000 ft with both engines feathered at 26,000 lb, and a best engine-out glide speed of 104 knots. These are not GTM figures; treat them as a rough idea only.',
      ],
      sources: [NT('3')],
    },
  ],
  'perf-11': [
    {
      title: 'Why gear and flaps stay up',
      paras: [
        'Flaps down reduce the load limit from +2.83 G to +1.58 G, so extending them in severe turbulence lowers your structural margin. The one exception the GTM gives is needing more power to keep minimum CHT.',
        'For an emergency descent in turbulent air, the FTM prefers the low-speed method: gear down, full flaps, not above 97 KIAS.',
      ],
      sources: [G('19.3', 'Rough Air'), ref('GTM-01')('1.4', 'Load Limits'), F3('3.6', 'Emergency Descent Notes')],
    },
  ],
});
