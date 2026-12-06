import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-08');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'fire-1': [
    {
      title: 'One bottle, two engines',
      paras: [
        'There is one engine CO₂ bottle, and a selector valve decides which engine gets it. That makes selecting the correct engine critical: in every FTM fire procedure, “Engine fire bottle – select affected engine” comes before “Fire bottle T-handle – pull”. Once it is used, there is no second shot.',
        'On the interior inspection the engine fire bottle should be CHARGED and the heater fire extinguisher SAFETIED.',
      ],
      sources: [G('8.2', 'General'), F3('3.2', 'Engine Fire or Failure'), F2('2.2', 'Interior Inspection')],
    },
  ],
  'fire-2': [
    {
      title: 'Why zones',
      paras: [
        'Splitting each nacelle into zones tells you what is protected where. The detectors cover zones 2 and 3. The FTM high-speed emergency descent notes add a practical point: if an engine fire is in an area with no CO₂ protection, a higher airspeed gives better cooling airflow to blow out the fire and cool engine surfaces.',
      ],
      sources: [G('8.2', 'Fire Zones'), F3('3.6', 'Emergency Descent Notes')],
    },
  ],
  'fire-3': [
    {
      title: 'What rate-of-rise means for you',
      paras: [
        'The detectors respond to a fast temperature rise, not to a high temperature. A slow overheat will not set off the fire warning, so watching CHT and oil temperature remains your job.',
      ],
      sources: [G('8.2', 'Fire Detection'), G('8.4', 'Fire Detection')],
    },
  ],
  'fire-4': [
    {
      title: 'Test technique',
      paras: [
        'The FTM preflight technique: hold the test switch up until the first light comes on, then release. Both fire warning lights should come on within 30 seconds. Check the bell cutout too.',
        'The test is on the interior inspection and again as “Fire warning – checked” on the Before Start checklist.',
      ],
      sources: [G('8.3', 'Fire Warning Test'), F1('1.3', 'Pre-flight Inspection'), F2('2.4', 'Before Start')],
    },
  ],
  'fire-5': [
    {
      title: 'Who does what',
      paras: [
        'In the FTM fire procedures the First Officer (or the pilot not flying) selects the engine on the selector valve and pulls the T-handle. The selector and T-handle are in the floor between the seats, under the red cover. Say which engine you are selecting out loud before you pull.',
      ],
      sources: [G('8.2', 'Engine Fire Extinguisher'), F3('3.2', 'Engine Fire During Start'), F3('3.2', 'Engine Fire or Failure')],
    },
  ],
  'fire-6': [
    {
      title: 'In flight: the order of actions',
      paras: [
        'In flight the FTM sequence is: identify, verify and feather the engine; mixture to IDLE CUT OFF. If fire exists, cowl flaps CLOSED, firewall shutoff OFF, fire bottle selected to that engine, T-handle pulled.',
        'Feathering first stops the engine turning, which matches the GTM step “confirm all engine rotation has stopped”. Closing the cowl flaps and the firewall shutoff cuts off air and fluids to that engine before the CO₂ goes in.',
      ],
      sources: [G('8.3', 'Engine Fire Bottle'), F3('3.2', 'Engine Fire or Failure During Takeoff'), F1('1.42', 'Engine Fire/Failure/Shutdown – Enroute')],
    },
    {
      title: 'Engine fire during start',
      paras: [
        'On the ground the first response is different: the starter keeps cranking. Release the primer, mixture to IDLE CUT OFF, boost pump OFF. If the fire continues: throttle closed, starter released, cowl flaps closed, fire bottle selected and pulled. If it still burns, evacuate.',
        'The FTM says most engine fires come from over-priming or poor throttle technique. Avoid pumping the throttles.',
      ],
      sources: [F3('3.2', 'Engine Fire During Start'), F1('1.25', 'Powerplant Start')],
    },
  ],
  'fire-7': [
    {
      title: 'On the walkaround',
      paras: [
        'The FTM exterior inspection checks the two blowout discs. A missing red disc means a bottle has discharged overboard, so it will not be there when you need it. Do not fly until maintenance has checked it.',
      ],
      sources: [G('8.2', 'Discharge Indicator'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'fire-8': [
    {
      title: 'Why it matters in a fire',
      paras: [
        'Oil feeds a fire just as fuel does. The FTM fire checklist uses the firewall shutoff for that engine. Another operator’s study notes say closing the firewall shutoff valves cuts oil, fuel and hydraulics to the engine, while you can still feather and use the cowl flaps.',
        'Feather before you shut off the oil: without oil, the governor cannot control the propeller.',
      ],
      sources: [G('8.2', 'Oil Shutoff Valves'), F3('3.2', 'Engine Fire or Failure'), NT('3'), ref('GTM-07')('7.2', 'Warning')],
    },
  ],
  'fire-9': [
    {
      title: 'Heater fire',
      paras: [
        'The FTM heater fire items are: main heater switch OFF, ram air valve CLOSED, and discharge the heater CO₂.',
        'For a cabin or cockpit fire: land as soon as possible, close the cockpit/cabin door, set the ram air valve as required, set cockpit heat and cabin air to COLD, and try to put the fire out. Keep ventilation as long as possible and restore it as soon as possible, but weigh that against the fire.',
      ],
      sources: [G('8.2', 'Heater Fire Extinguisher'), F3('3.5', 'Heater Fire'), F3('3.5', 'Cabin, Cargo Compartment, or Cockpit Fire')],
    },
    {
      title: 'Equipment differs by airplane',
      paras: [
        'The GTM lists three 3-lb dry-chemical portables. The FTM’s emergency equipment list describes an 18-lb dry chemical extinguisher at the buffet and a fire axe behind the Captain’s seat. Check what is actually on board your airplane and where it is.',
      ],
      sources: [G('8.2', 'Portable Fire Extinguishers'), F3('3.8', 'Emergency Equipment')],
    },
  ],
});
