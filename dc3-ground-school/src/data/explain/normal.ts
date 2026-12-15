import { ref } from '../helpers';
import { explain } from './index';

const N = ref('NCL');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');

explain({
  'np-1': [
    {
      title: 'How the crew uses it',
      paras: [
        'The pilot flying calls for each checklist, and the pilot not flying reads and completes it. Items marked C&F are dual responses: both pilots check and both answer.',
        'The FTM allows the interior and exterior inspections to be done by memory or as a “do list”, but then the checklist must be used to verify everything was done. The engine start is different: the FTM says not to try to start the engines by reading the checklist. Know the procedure and stay heads-up.',
      ],
      sources: [N('1'), F1('1.2', 'Standard Operating Procedures'), F1('1.3', 'Pre-flight Inspection'), F1('1.25', 'Powerplant Start')],
    },
  ],
  'np-2': [
    {
      title: 'Why some items are there',
      paras: [
        'Hydraulic pressure 500–1000 psi before start: without it you have no brakes until an engine pump comes on line. Fuel selectors on MAIN TANKS: every takeoff and landing is made on the mains. Cowl flaps OPEN and OFF: the engines need cooling during start and warm-up. Star Valve CLOSED and gear latch LATCHED: the normal hydraulic and gear configuration.',
      ],
      sources: [N('1'), F2('2.4', 'Before Start'), F1('1.2', 'Standard Operating Procedures'), F2('2.5', 'Caution')],
    },
  ],
  'np-3': [
    {
      title: 'Where each number is used',
      paras: [
        'Takeoff weight and % MAC prove the airplane is within limits. The elevator trim comes from the trim table for that % MAC and is set for takeoff. The ambient manifold pressure, read with the engines stopped, is the target for each engine’s power check on the run-up: at that manifold pressure the engine should make about 2300 RPM.',
      ],
      sources: [N('1'), ref('GTM-18')('18.5', 'Elevator Trim Setting'), F1('1.28', 'Pre-Takeoff Checks')],
    },
  ],
  'np-4': [
    {
      title: 'The technique behind the items',
      paras: [
        'Count at least 9 blades for a warm engine and 12 for a cold one before switching on the magnetos. If it does not start in 3–5 seconds, use the primer. If it still does not start in the next 10 seconds, mixture to IDLE CUT OFF and keep turning. In cold weather it may help to prime during the first 4 or 5 blades.',
        'Most engine fires come from over-priming or pumping the throttles. The First Officer starts the right engine’s checklist with “Fire guard posted, right engine clear”, and the pilot on each side checks propeller clearance before that engine starts.',
      ],
      sources: [N('1'), F1('1.3', 'Pre-flight Inspection'), F1('1.4', 'Engine Start'), F2('2.5', 'Engine Start Sequence'), F1('1.25', 'Powerplant Start')],
    },
  ],
  'np-5': [
    {
      title: 'Why oil pressure first',
      paras: [
        'Oil pressure is the first proof the engine is being lubricated. If oil pressure does not show within 30 seconds, stop the engine with the mixture. After start, idle at 500–800 RPM, then set 950–1050 RPM. Do not exceed 1000 RPM until oil temperature reaches 40 °C.',
      ],
      sources: [N('1'), F2('2.4', 'After Start'), F2('2.5', 'Caution'), F1('1.25', 'Powerplant Start')],
    },
  ],
  'np-6': [
    {
      title: 'What the check proves',
      paras: [
        'With the battery off the line, the only source on the bus is the generator you are testing. A bus voltage of about 25 volts proves that generator can carry the bus by itself. For the left engine you also switch off the right generator, so the reading is the left generator alone.',
      ],
      sources: [N('1'), F2('2.4', 'After Start'), F2('2.5', 'After Start'), ref('GTM-02')('2.3', 'After Starting Engines')],
    },
  ],
  'np-7': [
    {
      title: 'Taxi technique',
      paras: [
        'Check the brakes within 5 feet or 5 seconds of moving. A good habit is to call for the Taxi checklist before adding power, so the first item, “Brakes – checked”, happens right away.',
        'Do not exceed 1100 RPM while taxiing. Do not ride the brakes, cut corners or let the inside wheel stop in a turn. Hold the controls for the wind even when it is light, and use differential power more than differential braking.',
      ],
      sources: [N('2'), F1('1.26', 'Taxiing')],
    },
  ],
  'np-8': [
    {
      title: 'What each step checks',
      paras: [
        'Exercising the propellers at 1700 RPM checks the governors: RPM falls and manifold pressure rises as the levers come back. Do not let manifold pressure exceed 21 in. The feather check runs the electric pump just long enough to see an RPM drop and a load on the load meter.',
        'The power check at ambient manifold pressure should give about 2300 RPM. The mag drop should be 25–50 RPM normally, 100 RPM at most if smooth. Fuel pressure 15 ± 1 psi, oil pressure and temperature in the green, CHT 90–220 °C. The First Officer records the mag drops for the logbook.',
      ],
      sources: [N('2'), F2('2.6', 'Engine Run-up Notes'), F2('2.7', 'Engine Run-up'), F1('1.4', 'Engine Run-up'), F1('1.28', 'Pre-Takeoff Checks')],
    },
  ],
  'np-9': [
    {
      title: 'Timing',
      paras: [
        'The First Officer may do the final items while taxiing onto the runway, except locking the tail wheel. That is done once the airplane is aligned with the centerline, then “Before Takeoff checklist complete”.',
        'The departure briefing on this checklist is short: current winds, assigned heading and altitude, and the engine failure procedure.',
      ],
      sources: [N('2'), F1('1.5', 'Before Takeoff')],
    },
  ],
  'np-10': [
    {
      title: 'Timing',
      paras: [
        'The pilot flying asks for “Climb power, After Takeoff checklist” at 100 ft or more above field elevation with the gear up. Both pilots look at their own engine and nacelle before answering “Checked”. The Cruise checklist comes at final cruise altitude.',
      ],
      sources: [N('2'), F1('1.6', 'After Takeoff')],
    },
  ],
  'np-11': [
    {
      title: 'The approach briefing',
      paras: [
        'The FTM uses the acronym NATS. Notams and weather, the Approach to be used (navaids, courses, altitudes, minimums, missed approach, when to configure), Terrain, and Special considerations. The pilot flying may hand control to the other pilot while reviewing the weather and briefing.',
      ],
      sources: [N('2'), F1('1.6', 'Approach Briefing')],
    },
  ],
  'np-12': [
    {
      title: 'Holding on props',
      paras: [
        'The propellers usually go full forward on final. The PNF may finish every other item and say “Before Landing checklist complete, holding on props”, then complete it once the levers are forward.',
        'On instrument approaches the PNF calls 1000 ft above minimums, 200 and 100 above, and minimums. On a visual approach, 1000 ft above field elevation.',
      ],
      sources: [N('2'), F1('1.6', 'Before Landing')],
    },
  ],
  'np-13': [
    {
      title: 'Why wait until clear',
      paras: [
        'Everything after unlocking the tail wheel is done only after clearing the runway, so attention stays on directional control during the rollout. Ground loops are most likely during the landing roll.',
      ],
      sources: [N('3'), F2('2.9', 'After Landing Checklist'), F1('1.12', 'Ground Loop')],
    },
  ],
  'np-14': [
    {
      title: 'Shutdown technique',
      paras: [
        'Cool CHT to 150 °C or less if possible at 800–1000 RPM, with the propellers in HIGH RPM. Mixture to IDLE CUT OFF and watch the oil and fuel pressure lights come on. Open the throttles only slowly once the engines have stopped, to avoid backfiring. Ignition switches OFF only after all rotation stops.',
        'At termination, hydraulic pressure should be at least 800 psi.',
      ],
      sources: [N('3'), F2('2.10', 'Engine Shutdown Notes'), F2('2.10', 'Termination')],
    },
  ],
});
