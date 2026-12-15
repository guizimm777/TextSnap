import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-03');
const F2 = ref('FTM-02');

explain({
  'light-1': [
    {
      title: 'In practice',
      paras: [
        'The landing lights are OFF on the Before Start checklist. During flight they are part of “Exterior lights – SET” on the before-takeoff final items, the descent and the before-landing final items. The FTM recommends using all available exterior lights during takeoff and initial climb to help other pilots see you.',
        'Check the wing landing lights on the walkaround.',
      ],
      sources: [G('3.2', 'Landing Lights'), F2('2.7', 'Before Takeoff'), F2('2.8', 'Climb'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'light-2': [
    {
      title: 'On the walkaround',
      paras: [
        'The FTM exterior inspection checks the wing tip lights on each side and the stinger lights at the tail.',
      ],
      sources: [G('3.2', 'Position Lights'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'light-3': [
    {
      title: 'Why it matters',
      paras: [
        'The Before Start checklist turns it ON before the engines start, and the Shutdown checklist turns it OFF only after all engine rotation has stopped.',
        'Remember the cabin blowers: they run only with the anti-collision switch ON.',
      ],
      sources: [G('3.2', 'Anti-collision Light'), F2('2.4', 'Before Start'), F2('2.10', 'Shutdown')],
    },
  ],
  'light-4': [
    {
      title: 'In practice',
      paras: [
        'Cabin lights are OFF on the Before Start checklist, to save the battery for the engine start. Most interior lighting switches are on the left overhead panel, which the Captain can reach.',
      ],
      sources: [G('3.2', 'Interior Lights'), F2('2.4', 'Before Start')],
    },
  ],
});
