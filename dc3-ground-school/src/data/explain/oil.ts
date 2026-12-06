import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-06');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'oil-1': [
    {
      title: 'How it works',
      paras: [
        'Follow the oil around one loop. The pressure section of the engine-driven pump takes oil from the tank and pushes it through the engine. The two scavenge sections collect the oil that drains to the bottom of the engine and pump it back. On the way back it passes through the oil cooler and returns to the tank.',
        'Each engine has its own complete loop, so a leak in one system does not drain the other.',
      ],
      sources: [G('6.4', 'Oil System'), G('6.5', 'Oil Cooler')],
    },
  ],
  'oil-2': [
    {
      title: 'On the walkaround',
      paras: [
        'Oil quantity is the first item on each side of the FTM exterior inspection, followed by the fuel quantities and a check that the fuel and oil doors are secure. The GTM minimum for dispatch is 29 gallons, which is a full tank, so expect to top up before flight.',
      ],
      sources: [G('6.5', 'Oil Tank'), G('6.7', 'Oil Quantity Limits'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'oil-3': [
    {
      title: 'Why it is designed this way',
      paras: [
        'The standpipe is a simple trick. The engine takes its oil from a pipe that stands up inside the tank, so it can never take the last oil. Only the feathering pump draws from the very bottom.',
        'If an oil line breaks and the engine pumps its oil overboard, the level drops to the top of the standpipe and stops. The 2.8 gallons left below it are enough to feather the propeller, which is exactly what you will need to do.',
      ],
      sources: [G('6.5', 'Oil Tank'), G('6.7', 'Oil Quantity Limits')],
    },
    {
      title: 'Why it matters in an emergency',
      paras: [
        'The GTM propeller chapter warns: if engine oil pressure is lost, the governor has no oil supply and the propeller will overspeed. So falling oil pressure is a reason to feather promptly, while the reserve oil is still there.',
      ],
      sources: [ref('GTM-07')('7.2', 'Warning')],
    },
  ],
  'oil-4': [
    {
      title: 'On the walkaround',
      paras: [
        'The oil cooler is on the FTM exterior inspection for each engine. Look for leaks and for anything blocking the cooler airflow.',
      ],
      sources: [G('6.5', 'Oil Cooler'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'oil-5': [
    {
      title: 'Why the warning',
      paras: [
        'Closing an oil shutoff valve stops oil to that engine immediately. The propeller governor also needs engine oil, so cutting it off on a turning engine can lead to an overspeed. The GTM propeller warning says a propeller may become uncontrollable and overspeed if the Oil & Hydraulic Shutoff Valve handle is turned OFF before the propeller is feathered.',
        'The rule is: feather first, then shut off.',
      ],
      sources: [G('6.5', 'Oil Shutoff Valves'), ref('GTM-07')('7.2', 'Warning')],
    },
    {
      title: 'What still works',
      paras: [
        'Another operator’s study notes say the firewall shutoff valves cut oil, fuel and hydraulics to the engine, and that with them closed the pilot can still feather the propeller and use the cowl flaps. Confirm the valve arrangement on your airplane with your instructor.',
      ],
      sources: [NT('3')],
    },
  ],
  'oil-6': [
    {
      title: 'What you will see',
      paras: [
        'After start, oil pressure is the first item on the After Start checklist, and both pilots respond. If oil pressure does not show within 30 seconds, shut the engine down with the mixture.',
        'With cold oil, pressure may read higher than normal. The FTM says it should come down by the time oil temperature reaches about 40 °C.',
        'The FTM run-up is done once oil temperature reaches 70 °C. That is more conservative than the GTM minimum of 50 °C for a power check.',
      ],
      sources: [G('6.6', 'Oil Temperature'), F2('2.4', 'After Start'), F2('2.5', 'Caution'), F2('2.7', 'Engine Run-up'), G('6.7', 'Oil temperature limits')],
    },
  ],
  'oil-7': [
    {
      title: 'Why the light is next to the feather button',
      paras: [
        'A light at about 13 gallons means you have lost more than half of a full 29-gallon tank. Putting the light right above that engine’s feather button links the warning to the action you may need. If oil keeps falling, feather while the reserve below the standpipe is still there.',
        'The Before Start interior inspection checks the oil quantity annunciator lights.',
      ],
      sources: [G('6.6', 'Low Oil Quantity Lights'), F2('2.2', 'Interior Inspection')],
    },
  ],
  'oil-8': [
    {
      title: 'On the checklists',
      paras: [
        'The engine warning lights, including the oil pressure lights, are tested on the interior inspection with battery power on: they should all be ON before start. They should go out after start. During shutdown, the FTM asks you to check that the oil and fuel pressure lights come on as the engines stop.',
      ],
      sources: [G('6.6', 'Low Oil Pressure Light'), F2('2.2', 'Interior Inspection'), F2('2.10', 'Engine Shutdown Notes')],
    },
  ],
  'oil-9': [
    {
      title: 'How to remember the oil pressures',
      paras: [
        'Arrange the numbers from low to high. 10 psi is the warning light value in the limits table (the text says 40; see the low oil pressure light page). 55 psi is the minimum for a power check. 65 psi is the minimum in cruise, which another operator’s study notes also give. 70–90 psi is the desired cruise range, and 100 psi is the maximum for any operation.',
        'For oil temperature, the minimum for a power check is 50 °C, desired cruise 70–90 °C, and the maximum for takeoff and climb 105 °C.',
      ],
      sources: [G('6.7', 'Oil Pressure Limits'), NT('3')],
    },
  ],
});
