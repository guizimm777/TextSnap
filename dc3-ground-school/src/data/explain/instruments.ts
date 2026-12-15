import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-16');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const NT = ref('NOTES');

explain({
  'ins-1': [
    {
      title: 'Two panels, one crew',
      paras: [
        'Each pilot has a full set of flight instruments. The FTM uses that: on the Taxi checklist each pilot looks across at the other’s instruments and compares them before saying “Set and crosschecked”. In flight, the pilot not flying calls out any difference between the panels, mainly in airspeed, heading and attitude.',
      ],
      sources: [G('16.3', 'Instrument Panel'), F1('1.4', 'Taxi Checklist'), F2('2.8', 'Crosscheck of Flight Instruments')],
    },
  ],
  'ins-2': [
    {
      title: 'What drives what',
      paras: [
        'The FTM groups the flight instruments by what drives them. The attitude indicator, heading indicator and turn and bank are vacuum-driven gyros. The altimeter, airspeed and vertical speed are pitot-static. Manifold pressure is a power instrument.',
        'Knowing this tells you what to expect after a failure: a vacuum problem affects the gyros, and a blocked pitot or static source affects the pressure instruments.',
      ],
      sources: [G('16.4', 'Direct Reading Instruments'), F1('1.11', 'Instrument Categories')],
    },
  ],
  'ins-3': [
    {
      title: 'Why it matters',
      paras: [
        'Self-energized instruments keep working after an electrical failure, because they make their own current. Instruments powered from the 24 V DC bus do not. When you study the panel, sort the engine instruments into those two groups.',
      ],
      sources: [G('16.4', 'Remote Electrical Instruments')],
    },
  ],
  'ins-4': [
    {
      title: 'In practice',
      paras: [
        'Pitot heat goes ON on the Before Takeoff checklist and OFF after clearing the runway. Pitot covers come off on the walkaround, and the static ports are checked. The two systems are independent, so if one airspeed disagrees with the other, you have a second source to compare.',
      ],
      sources: [G('16.4', 'Pitot Static System'), F2('2.7', 'Before Takeoff'), F2('2.9', 'After Landing'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'ins-5': [
    {
      title: 'Where the alternate source is',
      paras: [
        'In ALT, the Captain’s instruments use the First Officer’s static port at the base of the lower pitot head. The First Officer’s instruments use a port in the right auxiliary fuel tank bay. Another operator’s study notes describe it the same way: alternate static is vented to the right aux fuel tank.',
      ],
      sources: [G('16.4', 'Static Selector Valves'), NT('2')],
    },
  ],
  'ins-6': [
    {
      title: 'How to use the table',
      paras: [
        'The corrections are approximate and assume the cockpit windows are closed. Opening the First Officer’s window, for example during smoke evacuation, changes cockpit pressure and the corrections no longer apply.',
      ],
      sources: [G('16.4', 'Static Selector Valves'), ref('FTM-03')('3.5', 'Smoke Evacuation')],
    },
  ],
  'ins-7': [
    {
      title: 'Why one failure is not a problem',
      paras: [
        'Both pumps feed one manifold through check valves, and both pilots’ gyros draw from it. If an engine or a pump fails, its check valve closes and the other pump keeps all the gyros running. Normal vacuum is 5.0 ± ½ in. Hg.',
        'The After Start checklist checks each engine’s vacuum as it comes on line, and the low vacuum lamps are tested before start.',
      ],
      sources: [G('16.5', 'Vacuum System'), F2('2.4', 'After Start'), F2('2.5', 'After Start'), F2('2.2', 'Interior Inspection')],
    },
  ],
  'ins-8': [
    {
      title: 'In practice',
      paras: [
        'The alternate vacuum selectors are for maintenance. On the interior inspection the check is “Gyro pressure – NORMAL”. If a selector is left out of NORM, that system’s vacuum drops to about 2.5 in. Hg, half the normal 5.0.',
      ],
      sources: [G('16.5', 'Alternate Vacuum'), F2('2.2', 'Interior Inspection')],
    },
  ],
  'ins-9': [
    {
      title: 'On the checklists',
      paras: [
        'The avionics master is OFF for engine start and comes ON after the left engine’s After Start items. It goes OFF again first thing on the Shutdown checklist. For an electrical fire in the radios, the FTM pulls the radio circuit breakers before turning the avionics master back on, then restores radios one breaker at a time.',
      ],
      sources: [G('16.2', 'Avionics Power'), F2('2.4', 'Before Start'), F2('2.5', 'After Start'), F2('2.10', 'Shutdown'), ref('FTM-03')('3.5', 'Electrical or Radio Fire Notes')],
    },
  ],
  'ins-10': [
    {
      title: 'For the checkride',
      paras: [
        'The examiner will expect you to know the radios in the airplane you fly. The FTM expects nav radios set for the departure, or an immediate return, before takeoff, with an approach plate ready for the departure airport.',
      ],
      sources: [G('16.2', 'Avionics'), F1('1.28', 'Pre-Takeoff Checks')],
    },
  ],
  'ins-11': [
    {
      title: 'Crew coordination',
      paras: [
        'The FTM procedures depend on callouts between the two pilots: “Positive rate”, “Gear up”, “Set power”, the checklist challenges and responses. A working intercom and audio panel are part of that.',
      ],
      sources: [G('16.2', 'Audio Panel'), F1('1.5', 'Takeoff')],
    },
  ],
  'ins-12': [
    {
      title: 'Using it',
      paras: [
        'Check the marker sensitivity and the lights as part of setting up for an approach. The FTM approach briefing (NATS) covers the navaids, frequencies and identifiers and the fixes on the approach.',
      ],
      sources: [G('16.3', 'Marker Beacons'), F1('1.6', 'Approach Briefing')],
    },
  ],
  'ins-13': [
    {
      title: 'Single-engine ILS',
      paras: [
        'The FTM adds a single-engine technique: on a single-engine ILS, lower the gear after the glideslope comes alive but before it is centered, and add no flaps until landing is assured.',
      ],
      sources: [G('16.3', 'Glideslope'), ref('FTM-03')('3.3', 'Single Engine Approach')],
    },
  ],
  'ins-14': [
    {
      title: 'On the checklists',
      paras: [
        'Altimeters are set and crosschecked on the Before Start, Taxi and Descent checklists. On the Taxi checklist, each altimeter should read field elevation. Each pilot reads the other’s instrument as well as their own.',
      ],
      sources: [G('16.5', 'Altimeter Check'), F1('1.4', 'Taxi Checklist'), F2('2.6', 'Taxi'), F2('2.8', 'Descent')],
    },
  ],
  'ins-15': [
    {
      title: 'Why it matters',
      paras: [
        'For IFR flight, the VOR receivers must have been checked within the preceding 30 days (FAR 91.171). The FTM makes this the pilot in command’s job and keeps the record in the trend information section of the aircraft logbook.',
      ],
      sources: [G('16.5', 'VOR Checks'), F1('1.7', 'Flight Records'), F1('1.14', 'Responsibilities of the PIC')],
    },
  ],
});
