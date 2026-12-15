import { ref } from '../helpers';
import { explain } from './index';

const E = ref('EMER');
const F1 = ref('FTM-01');
const F3 = ref('FTM-03');
const AOL = ref('AOL');

explain({
  'ep-1': [
    {
      title: 'Why keep cranking',
      paras: [
        'The first item is to continue the start. Keep the starter turning while the primer is released, the mixture goes to IDLE CUT OFF and the boost pump goes OFF. Only if the fire continues do you close the throttle, release the starter, close the cowl flaps and use the fire bottle.',
        'The FTM warns that most engine fires are the result of over-priming or poor throttle technique. Have a fire guard posted and a safety scanner outside during the start.',
      ],
      sources: [E('1'), F3('3.2', 'Engine Fire During Start'), F1('1.25', 'Powerplant Start')],
    },
  ],
  'ep-2': [
    {
      title: 'Crew duties',
      paras: [
        'The Captain completes the evacuation checklist, secures the cockpit and directs the evacuation. The First Officer leaves through the front cargo door with the fire axe and helps passengers out of the main cabin door or other exits. If the airplane is nose down, the First Officer helps passengers through the front cargo door.',
      ],
      sources: [E('1'), F3('3.8', 'Emergency Evacuation Procedures')],
    },
  ],
  'ep-3': [
    {
      title: 'Reject or continue',
      paras: [
        'The FTM decision speed is 84 KIAS (V1). Below it, close both throttles, keep straight and stop. There is not enough rudder below VMC to continue. At or above V1, continue the takeoff.',
        'In training the examiner simulates the failure by pulling a throttle, usually at about 20 knots and no later than 50% of VMC (38 KIAS). A failure above 38 knots but before V2 should be treated as real.',
      ],
      sources: [E('1'), F1('1.35', 'Rejected Takeoff'), F3('3.3', 'Engine Failure or Fire Notes')],
    },
  ],
  'ep-4': [
    {
      title: 'Fly first',
      paras: [
        'The FTM puts survival in one line: proper power, pitch for V2 (84 KIAS), remove the drag, feather, secure. Identify the dead engine by the rudder: “dead foot, dead engine”. Verify by pulling that throttle back: nothing should change. Then feather it.',
        'Bank 3–5 degrees toward the good engine (“raise the dead”); the ball will be about half out. At 400 ft lower the nose, accelerate to 95 KIAS and set maximum continuous power, 42 in. and 2550 RPM.',
      ],
      sources: [E('1'), F1('1.9', 'Engine Failure Procedures'), F1('1.33', 'Powerplant Failure During Takeoff'), F3('3.3', 'Engine Failure or Fire Notes')],
    },
    {
      title: 'A discrepancy to know',
      paras: [
        'The emergency checklist card lists “Call GEAR UP” before “Call FLAPS UP”, and has the pilot flying call “Check for fire” before the PNF does the fire items. The FTM checklist lists flaps UP before gear UP, and the pilot flying moves the mixture to ICO. The FTM also says normal takeoffs are made with flaps retracted, so often only the gear needs to come up. Ask your instructor which order your operator uses.',
      ],
      sources: [E('1'), F3('3.2', 'Engine Fire or Failure During Takeoff'), F1('1.32', 'Powerplant Failure During Takeoff')],
    },
  ],
  'ep-5': [
    {
      title: 'Why fuel balance',
      paras: [
        'After the cleanup only one engine is burning fuel, and the affected engine’s selector is OFF. The checklist says “Fuel balance – maintain”. Each selector can draw from any of the four tanks (see the Fuel chapter), so the operating engine’s selector is how you keep the fuel balanced. Watch the good engine’s CHT and oil temperature closely: it is now running at high power.',
      ],
      sources: [E('1'), E('2'), F3('3.2', 'Cleanup Items'), ref('GTM-05')('5.2', 'Fuel Selector Valves')],
    },
  ],
  'ep-6': [
    {
      title: 'Using the feather button to control RPM',
      paras: [
        'Feathering oil drives the blades toward coarse pitch, which slows the propeller. Pressing and releasing the feather button in short bursts can hold RPM below 2700 until you have the altitude to finish the checklist. Pushed and held, it would feather the propeller completely.',
        'An overspeed above 3050 RPM requires an engine change.',
      ],
      sources: [E('1'), F3('3.4', 'Propeller Overspeed Notes'), AOL('3', 'Flight Operations Bulletin')],
    },
  ],
  'ep-7': [
    {
      title: 'If the button does not pop out',
      paras: [
        'After feathering, watch the button. If it stays in once the propeller is feathered, pull it out by hand or the propeller will unfeather. Boeing’s bulletin describes an accident where this happened and the crew lost control at low speed. Be ready to trade altitude for airspeed while you finish the feathering.',
      ],
      sources: [E('2'), AOL('2', 'Placard'), AOL('4', 'Flight Operations Bulletin')],
    },
    {
      title: 'In training',
      paras: [
        'Above 3000 ft, the examiner may shut an engine down for real, for example by pulling a mixture or turning off a fuel valve, even while you are under the hood. Do the memory items, then the checklist, then talk about the cause and whether to restart.',
      ],
      sources: [F1('1.41', 'Powerplant Failure')],
    },
  ],
  'ep-8': [
    {
      title: 'Before you seize it',
      paras: [
        'If an overspeed is not causing severe vibration or fire, slow down, try to regain control of the propeller, fly as low as practical, keep people out of the plane of rotation and land soon. Deliberately seizing the engine is a last resort: a frozen propeller has more drag than a windmilling one, and the heat may start a fire in a magnesium nose case with no fire protection.',
        'If you must seize it: propeller control full aft, slow down (with full flaps if altitude permits), firewall shutoff OFF, and flaps up once the engine seizes.',
      ],
      sources: [E('2'), F3('3.4', 'Engine Seizure – Deliberate')],
    },
  ],
  'ep-9': [
    {
      title: 'A discrepancy to know',
      paras: [
        'The emergency checklist card includes “Starter – ENGAGE (11 blades), then RELEASE” before the ignition is switched on. The FTM restart checklist does not have a starter step; it says the starter may be needed momentarily if the engine will not rotate with airflow over the unfeathering propeller. Use the card for your airplane and ask your instructor.',
      ],
      sources: [E('2'), F3('3.3', 'Engine Restart/Unfeathering'), F1('1.42', 'Engine Restart/Unfeathering')],
    },
    {
      title: 'Why 18 inches',
      paras: [
        'At about 18 in. the engine makes roughly zero thrust. Warming up there avoids sudden changes in temperature and pressure in a cold engine.',
      ],
      sources: [F3('3.3', 'Note')],
    },
  ],
  'ep-10': [
    {
      title: 'Restoring power',
      paras: [
        'Do not use liquids on an electrical fire until power is removed. When restoring, go slowly and one item at a time, so you can find the item that caused the fire. If it started in the radios, pull the radio breakers before turning on the avionics master.',
      ],
      sources: [E('2'), F3('3.5', 'Electrical or Radio Fire Notes')],
    },
  ],
  'ep-11': [
    {
      title: 'Smoke or fire first?',
      paras: [
        'Generally fight the fire first, but recognize that you may need to clear smoke to avoid asphyxiation. Consider cutting off fresh air before extinguishing, then weigh the toxic effects of smoke and extinguishing agent against the need to restrict airflow. Keep ventilation as long as possible and restore it as soon as possible.',
      ],
      sources: [E('2'), F3('3.5', 'Cabin, Cargo Compartment, or Cockpit Fire Notes')],
    },
  ],
  'ep-12': [
    {
      title: 'High speed or low speed descent',
      paras: [
        'High speed (gear and flaps up, not above 190 KIAS) is normal: no time is lost slowing down. If the engine fire is in an area with no CO₂ protection, the airflow helps cool the engine. Low speed (gear down, full flaps, not above 97 KIAS) is safer after an engine failure, an overspeeding propeller, a propeller that will not feather, structural damage, or in turbulence.',
        'On the checkride the emergency descent is usually triggered by simulated smoke or fire. Go to the nearest suitable airport, and consider a straight-in landing even downwind.',
      ],
      sources: [E('2'), F3('3.6', 'Emergency Descent Notes'), F1('1.65', 'Emergency Procedures')],
    },
    {
      title: 'Single-engine go-around',
      paras: [
        'Use caution: do not exceed 48 in. on the good engine unless ground contact is a factor. Raise the flaps slowly, hold 84 KIAS, and retract the gear once climbing. Reduce to maximum continuous power at 400 ft. To avoid needing one, delay full flaps until the landing is assured and do not let speed fall below VXse.',
      ],
      sources: [E('2'), F3('3.3', 'Single Engine Go-around Notes'), F1('1.59', 'Approach and Landing with a Powerplant Inoperative')],
    },
  ],
  'ep-13': [
    {
      title: 'Using what fluid is left',
      paras: [
        'With a line failure, fluid drains to the emergency level, leaving the hand pump’s reserve. Use it carefully. Lower the gear by free fall if needed. Save fluid for braking by using the hand pump sparingly for flaps.',
        'For emergency braking, do not pump the pedals: each release loses the pressure you built. Before landing, press the pedals and pump until you feel slight pressure, which shows the brakes will work.',
      ],
      sources: [E('2'), F3('3.7', 'Landing Gear Latch Failure Notes'), F3('3.7', 'Emergency Wing Flap Operation'), F3('3.7', 'Emergency Braking Notes')],
    },
  ],
});
