import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-10');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');

explain({
  'ice-1': [
    {
      title: 'Why it matters',
      paras: [
        'Boots let ice build up first and then crack it off. So you will always carry some ice between cycles. Only some DC-3s are certified for flight into known icing. Check the paperwork for the airplane you fly.',
      ],
      sources: [G('10.2', 'Wing and Empennage De-icing'), ref('GTM-01')('1.2', 'Aircraft General')],
    },
  ],
  'ice-2': [
    {
      title: 'How it works',
      paras: [
        'The three tubes in each wing boot are inflated by the distributor valve to crack the ice, then deflated so the airflow can carry it away.',
      ],
      sources: [G('10.2', 'Boots'), G('10.4', 'De-icer Boot Diagram')],
      basis: 'background',
    },
  ],
  'ice-3': [
    {
      title: 'Why it matters',
      paras: [
        'The boot air comes from the vacuum pumps on the engines. With one engine shut down, its pump no longer supplies the boots; only the other engine’s pump does.',
      ],
      sources: [G('10.2', 'Pneumatic Source'), ref('GTM-09')('9.2', 'Pneumatics')],
    },
  ],
  'ice-4': [
    {
      title: 'Using the cycle',
      paras: [
        'Once switched on, the system runs itself. Five sets of boots get air for eight seconds each, so the whole airplane takes 40 seconds. Watch the ice on the surface you can see to judge whether a cycle worked.',
      ],
      sources: [G('10.2', 'Distributor Valve')],
    },
  ],
  'ice-5': [
    {
      title: 'Why ¼ inch',
      paras: [
        'The GTM gives both sides of the rule. Too early, and later cycles may become ineffective. Too late, and too much ice may prevent the boots from working properly. So start at about ¼ inch and do not delay after that.',
      ],
      sources: [G('10.3', 'Operation')],
    },
  ],
  'ice-6': [
    {
      title: 'Anti-ice, not de-ice',
      paras: [
        'Alcohol keeps ice from forming. Start it before the ice comes. The propeller and windshield anti-ice switches are OFF on the interior inspection and the Before Start checklist.',
      ],
      sources: [G('10.2', 'Alcohol Anti-icing'), F2('2.2', 'Interior Inspection'), F2('2.4', 'Before Start')],
    },
  ],
  'ice-7': [
    {
      title: 'Study tip',
      paras: [
        'Learn the locations by walking through the airplane. Find the alcohol tank, the shutoff valve and the pump, and in the cockpit find the switches and output controls.',
      ],
      sources: [G('10.2', 'Locations')],
    },
  ],
  'ice-8': [
    {
      title: 'Carb heat on the checklists',
      paras: [
        'Before Start and After Landing: COLD. Termination: HOT, and the carburetor heat lock LOCKED.',
        'During taxi, the FTM says carburetor heat is not normally needed, but keep an eye on carburetor air temperature. If in doubt, run up for one minute with heat ON before takeoff.',
        'Do not check carb heat on the run-up: it can temporarily affect the auto-rich feature. Check it in flight or before shutdown.',
      ],
      sources: [G('10.2', 'Carburetor Heat'), F2('2.4', 'Before Start'), F2('2.9', 'After Landing'), F2('2.10', 'Termination'), F1('1.26', 'Taxiing'), F1('1.28', 'Pre-Takeoff Checks')],
    },
  ],
  'ice-9': [
    {
      title: 'Why prevention is easier',
      paras: [
        'The GTM explains it in the numbers: partial heat applied before icing is enough to prevent ice, but full heat may be needed to clear ice that has already formed. Plan ahead: OAT 5 °C or below and visible moisture means heat before you enter it.',
      ],
      sources: [G('10.2', 'Carburetor Heat')],
    },
  ],
  'ice-10': [
    {
      title: 'Why AUTO RICH',
      paras: [
        'Heated air is less dense. AUTO LEAN with warm induction air may run the engine too lean, which is why AUTO RICH is a limitation with carb heat. When you remove the heat, give the automatic mixture control a few minutes to settle before going back to AUTO LEAN.',
      ],
      sources: [G('10.2', 'Carburetor Heat'), G('10.3', 'Limitations')],
      basis: 'background',
    },
  ],
  'ice-11': [
    {
      title: 'What it depends on',
      paras: [
        'Defrost air comes from the cabin heater. The heater runs only in flight above about 74 KIAS (the ram air switch), so on the ground you cannot rely on it. See the heating chapter.',
      ],
      sources: [G('10.2', 'Windshield Defrost'), ref('GTM-11')('11.2', 'Ram Air Safety Switch')],
    },
  ],
  'ice-12': [
    {
      title: 'On the checklists',
      paras: [
        'Pitot heat is OFF on the interior inspection and Before Start, ON on the Before Takeoff checklist, and OFF after clearing the runway. That keeps it on for the whole flight and off on the ground.',
      ],
      sources: [G('10.3', 'Pitot Heat'), F2('2.4', 'Before Start'), F2('2.7', 'Before Takeoff'), F2('2.9', 'After Landing')],
    },
  ],
  'ice-13': [
    {
      title: 'Why not on the ground',
      paras: [
        'On the ground there is no airflow to carry away the heat, so the heaters can overheat. Use them on the ground only when needed to prevent ice. The current reading is your check that they are working.',
      ],
      sources: [G('10.3', 'Pitot Heat')],
      basis: 'background',
    },
  ],
  'ice-14': [
    {
      title: 'Why it matters',
      paras: [
        'Without pressurization, cabin altitude is the airplane’s altitude. The FTM asks the pilot in command to choose the most favorable altitude considering, among other things, oxygen requirements.',
      ],
      sources: [ref('GTM-12')('12.2', 'Pressurization'), F1('1.15', 'Responsibilities of the PIC')],
    },
  ],
});
