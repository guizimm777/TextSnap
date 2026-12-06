import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-04');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');

explain({
  'warn-1': [
    {
      title: 'How they are grouped',
      paras: [
        'Most of the twelve lamps come in pairs, one in front of each pilot. There are low fuel pressure, low oil pressure and low vacuum lamps on each pilot’s lower panel, and both fire warning lights on the Captain’s lower panel. Single lamps cover the rear cargo door, gear unsafe, and the two low oil quantity lights on the overhead panel.',
      ],
      sources: [G('4.2', 'General'), G('4.3', 'Warning Lights')],
    },
  ],
  'warn-2': [
    {
      title: 'Why they are ON before start',
      paras: [
        'With the bus powered and the engines stopped, there is no fuel, oil or vacuum pressure. So the pressure lamps should all be ON. The FTM interior inspection checks the fuel, oil and vacuum annunciators ON for each engine, which also proves the bulbs work.',
        'Then each boost pump is turned on: the fuel pressure lamp for that engine should go out as pressure rises to 14–16 psi.',
      ],
      sources: [G('4.2', 'General'), F2('2.2', 'Interior Inspection'), F1('1.3', 'Pre-flight Inspection')],
    },
    {
      title: 'Where the fuel pressure is measured',
      paras: [
        'The GTM says the low fuel pressure switch senses pressure just downstream of the engine-driven pump and the electric boost pump. A low fuel pressure light with the engine running normally may mean a broken pressure line. The FTM treats that as a fire hazard: shut down that engine and turn its fuel off.',
      ],
      sources: [G('4.2', 'General'), F3('3.6', 'Fuel Pressure Failure')],
    },
  ],
  'warn-3': [
    {
      title: 'Testing the fire warning',
      paras: [
        'The FTM preflight test: hold the test switch up until the first light comes on, then release. Both fire warning lights should come on within 30 seconds. The fire bell can be silenced with the fire warning cutout switch on the Captain’s lower panel.',
      ],
      sources: [G('4.2', 'General'), F1('1.3', 'Pre-flight Inspection')],
    },
  ],
  'warn-4': [
    {
      title: 'Where the checklists look',
      paras: [
        'The annunciators are checked on the interior inspection, again as “Warning lights – checked” on the Before Start checklist, and as “Ann panel/warning lights – checked” on the Before Takeoff checklist. At shutdown, watch the oil and fuel pressure lights come on as the engines stop.',
      ],
      sources: [G('4.2', 'Operation'), F2('2.4', 'Before Start'), F2('2.7', 'Before Takeoff'), F2('2.10', 'Engine Shutdown Notes')],
    },
  ],
});
