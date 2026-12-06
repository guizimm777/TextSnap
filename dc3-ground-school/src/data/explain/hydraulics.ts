import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-13');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'hyd-1': [
    {
      title: 'How it works',
      paras: [
        'There is one hydraulic system with two engine-driven pumps feeding it. Either pump alone can do the whole job. The five users all take pressure from the same system, so a big leak anywhere affects all of them: gear, brakes, flaps, cowl flaps and wipers.',
        'That is why hydraulic quantity and pressure appear on so many checklists: before start (500–1000 psi), after each engine start (check that engine’s pump), on the approach checklist, and at termination (800 psi minimum).',
      ],
      sources: [G('13.2', 'General'), F2('2.4', 'Before Start / After Start'), F2('2.8', 'Approach'), F2('2.10', 'Termination')],
    },
  ],
  'hyd-2': [
    {
      title: 'Why it matters',
      paras: [
        'Think of the backups in order. With one pump failed, the other carries the load. With both failed, the accumulator gives a little stored pressure. After that, the Emergency Hand Pump is the only source, and the First Officer works it.',
        'The FTM taxi notes ask the pilot not taxiing to be ready to use the hand pump at once for emergency braking.',
      ],
      sources: [G('13.2', 'General'), F2('2.6', 'Taxi Notes')],
    },
  ],
  'hyd-3': [
    {
      title: 'What to take away',
      paras: [
        'Each step shows a different way to lose or keep pressure. Recognize the signs. The FTM says that with a line failure, fluid is lost down to the emergency level. With an internal leak, fluid stays but the landing gear pressure gauge drops to zero when the handles go to NEUTRAL.',
        'Another operator’s study notes put it simply: a normal-system failure usually shows as a loss of both system pressures and a loss of fluid in the sight gauge.',
      ],
      sources: [G('13.2', 'General'), F3('3.7', 'Landing Gear Latch Failure Notes'), NT('9')],
    },
  ],
  'hyd-4': [
    {
      title: 'Why the standpipe',
      paras: [
        'The reservoir uses the same idea as the oil tank. The engine pumps draw from a standpipe, so a leak in the normal system can drain only the fluid above it. The 3 quarts below are kept for the Emergency Hand Pump, which is what you will need for the gear, flaps and brakes after a leak.',
      ],
      sources: [G('13.2', 'Reservoir')],
    },
    {
      title: 'A discrepancy to know',
      paras: [
        'Another operator’s study notes give a 10-quart tank (7 normal, 3 emergency) and a 6-gallon (24-quart) system. The GTM says 13 quarts (10 + 3) and 28 quarts. Use the GTM figures for this course.',
      ],
      sources: [G('13.2', 'Reservoir'), G('13.4', 'Limitations'), NT('2')],
    },
  ],
  'hyd-5': [
    {
      title: 'How it works',
      paras: [
        'The accumulator is a cylinder with nitrogen on one side and hydraulic fluid on the other. As fluid is pumped in, the nitrogen compresses like a spring. When demand rises or the pumps stop, the nitrogen pushes fluid back out. The 250 psi precharge is the nitrogen pressure with no fluid pressure on it.',
      ],
      sources: [G('13.2', 'Accumulator')],
      basis: 'background',
    },
  ],
  'hyd-6': [
    {
      title: 'Who works it',
      paras: [
        'The panel is on the First Officer’s side. In the FTM, the pilot not flying moves the gear and flap handles. For emergency braking, the First Officer works the hand pump while the Captain presses the pedals. The Before Landing checklist has both pilots check the gear handle in NEUTRAL, pressure up and the green light.',
      ],
      sources: [G('13.2', 'Hydraulic Control Panel'), ref('FTM-01')('1.6', 'Before Landing'), F3('3.7', 'Emergency Braking')],
    },
  ],
  'hyd-7': [
    {
      title: 'Star Valve: when open, when closed',
      paras: [
        'Closed (normal): hand-pump pressure goes straight to whatever unit is selected. That is what you want in flight to lower the gear or flaps, or to brake. The FTM says the Star Valve must stay CLOSED for emergency gear, flaps and braking.',
        'Open: hand-pump pressure charges the accumulator and the whole system. Use it on the ground with the engines stopped, for example to set the parking brake, then close it again.',
      ],
      sources: [G('13.2', 'Star Valve'), G('13.4', 'Emergency Hand Pump Use'), F3('3.7', 'Landing Gear Latch Failure Notes'), F3('3.7', 'Emergency Braking Notes')],
    },
    {
      title: 'Why there is a small hole',
      paras: [
        'Another operator’s study notes say a small hole in the Star Valve allows for thermal expansion of the fluid. They tie this to always splitting the handles when the airplane sits.',
      ],
      sources: [NT('2')],
    },
  ],
  'hyd-8': [
    {
      title: 'A discrepancy to know',
      paras: [
        'The GTM values are 950 ± 50 psi regulated and 1100 ± 50 psi relief. Another operator’s study notes give different numbers: normal 600–875 psi, relief at 1000 ± 50 psi, and up to 1500 psi if the regulator fails. The FTM before-start check looks for 500–1000 psi. Use the GTM limits and ask your instructor what your airplane shows.',
      ],
      sources: [G('13.2', 'Pressure Regulator'), G('13.4', 'Limitations'), NT('3'), NT('2'), F2('2.4', 'Before Start')],
    },
    {
      title: 'Why regulator failure matters',
      paras: [
        'Those notes explain the risk: with the regulator failed, the brakes would get far more pressure than normal (“too much brake”, in their words). In the FTM, the gear latch failure caution says not to let landing gear pressure exceed 1500 psi when braking with the gear unlatched.',
      ],
      sources: [NT('2'), F3('3.7', 'Caution')],
    },
  ],
  'hyd-9': [
    {
      title: 'Reading the two gauges together',
      paras: [
        'After retraction, the gear pressure gauge (forward) should read 0 before the handle goes to NEUTRAL. After extension, wait until gear pressure equals system pressure, then go to NEUTRAL. Pressure in the down line is one of the three things holding the gear down.',
        'If gear pressure rises in flight with the gear up, the gear is probably sagging out of the up position.',
      ],
      sources: [G('13.3', 'Pressure Gauges'), ref('GTM-14')('14.2', 'Landing Gear'), ref('GTM-14')('14.4', 'Landing Gear Extension')],
    },
  ],
  'hyd-10': [
    {
      title: 'In practice',
      paras: [
        'Both fixes are momentary: move the handle, watch the gauge come right, and return the handle to NEUTRAL. The GTM gear chapter repeats the before-landing version: if gear pressure is not normal before landing, move the handle DOWN momentarily to make sure there is positive pressure on the gear.',
      ],
      sources: [G('13.3', 'Landing Gear Pressure'), ref('GTM-14')('14.4', 'Before Landing')],
    },
  ],
  'hyd-11': [
    {
      title: 'Why it matters',
      paras: [
        'Another operator’s study notes say the firewall shutoff valves cut fuel, oil and hydraulic fluid to the engine. The FTM engine fire checklist closes the firewall shutoff for that engine before the fire bottle is discharged. With that engine’s pump cut off, the other engine’s pump still supplies the system.',
      ],
      sources: [G('13.3', 'Hydraulic Shutoff Valves'), F3('3.2', 'Engine Fire or Failure'), NT('3')],
    },
  ],
  'hyd-12': [
    {
      title: 'Why TRAIL',
      paras: [
        'In TRAIL both lines are open to return, so air loads, not the pilot, set the cowl flap position. The FTM sets TRAIL as a lineup item and again on the After Takeoff checklist, then CLOSED and OFF on the Cruise checklist.',
      ],
      sources: [G('13.3', 'Cowl Flaps'), F2('2.7', 'Before Takeoff'), F2('2.8', 'After Takeoff')],
    },
  ],
  'hyd-13': [
    {
      title: 'What the FTM says',
      paras: [
        'The FTM shutdown notes help resolve this. Normally leave the cowl flaps OPEN and OFF. For overnight parking (the Termination checklist), leave them in OPEN to allow for thermal expansion. Confirm the procedure your operator uses.',
      ],
      sources: [F2('2.10', 'Engine Shutdown Notes')],
    },
  ],
  'hyd-14': [
    {
      title: 'A limit to remember',
      paras: [
        'Do not operate the wipers on a dry windshield. Like the other hydraulic users, the wipers need system pressure, so check it before turning them on.',
      ],
      sources: [G('13.4', 'Limitations'), G('13.4', 'Windshield Wipers')],
    },
  ],
  'hyd-15': [
    {
      title: 'Why the handles go to NEUTRAL first',
      paras: [
        'With the gear and flap handles in NEUTRAL, their valves are closed, so pumping builds pressure in the system instead of moving the gear or flaps. Opening the Star Valve sends the pressure into the accumulator. Closing it afterwards returns the system to its normal state.',
        'The Before Start checklist looks for 500–1000 psi. Use this procedure if pressure is low, because zero pressure before start means no brakes.',
      ],
      sources: [G('13.4', 'Emergency Hand Pump Use'), F2('2.4', 'Before Start'), NT('3')],
    },
  ],
  'hyd-16': [
    {
      title: 'How to remember them',
      paras: [
        'The pressures in order: 250 psi accumulator precharge, 500 psi minimum for brakes, 950 ± 50 psi normal maximum, 1100 ± 50 psi relief.',
        'The volumes: 13-quart reservoir with a 3-quart emergency reserve, and 28 quarts in the whole system.',
      ],
      sources: [G('13.4', 'Limitations')],
    },
  ],
});
