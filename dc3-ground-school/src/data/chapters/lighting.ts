import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';

const S = ref('GTM-03');
const V = 'gtm-r1830';
const q = makeQ('lighting', V);
const C = cov('GTM-03');

export const lightingChapter: Chapter = {
  id: 'lighting',
  number: 0,
  title: 'Lighting',
  summary: 'Landing, position and anti-collision lights, and interior lighting.',
  sourceDocs: ['GTM-03'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'light-ext',
      title: 'Exterior and interior lights',
      pages: [
        {
          type: 'teach', id: 'light-1', title: 'Landing lights',
          body: ['The landing lights are built into the wings and are controlled by the landing light switches on the left overhead electrical control panel.'],
          review: 'GTM 3.2: “Two landing lights are installed as an integral part of each wing.” This can be read as two in total (one per wing) or two per wing. Confirm on the airplane.',
          sources: [S('3.2', 'Landing Lights')],
        },
        {
          type: 'teach', id: 'light-2', title: 'Position lights',
          body: ['Four position lights:'],
          facts: [
            { item: 'Left wing tip', value: 'Red', source: S('3.2', 'Position Lights') },
            { item: 'Right wing tip', value: 'Green', source: S('3.2', 'Position Lights') },
            { item: 'Tail, top', value: 'White', source: S('3.2', 'Position Lights') },
            { item: 'Tail, bottom', value: 'White', source: S('3.2', 'Position Lights') },
          ],
          caution: 'Normally STEADY. A FLASH position flashes the wing tip lights and a white tail light to make the airplane more visible.',
          sources: [S('3.2', 'Position Lights')],
        },
        {
          type: 'teach', id: 'light-3', title: 'Anti-collision light',
          body: [
            'A red flashing strobe on top of the vertical stabilizer, switched from the left overhead panel.',
            'It must be ON before engine start and stay ON until after engine shutdown.',
            'The anti-collision switch also feeds the cabin blowers: they run only with it ON.',
          ],
          sources: [S('3.2', 'Anti-collision Light'), { doc: 'GTM-11', page: '11.3', section: 'Ventilating System' }],
        },
        {
          type: 'teach', id: 'light-4', title: 'Interior lights',
          body: [
            'Crew compartment lighting gives each pilot map lighting, area lighting and individual instrument lighting. Most cockpit and interior lighting switches are on the left overhead panel.',
            'There are no published limitations for the lighting systems.',
          ],
          sources: [S('3.2', 'Interior Lights'), S('3.2', 'Limitations')],
        },
        { type: 'check', id: 'light-check', title: 'Chapter check: lighting', questionIds: ['LGT-001', 'LGT-002', 'LGT-003', 'LGT-004'] },
      ],
    },
  ],
};

export const lightingQuestions = [
  q('LGT-001', 'Apply the anti-collision light rule', 'mc', 'When must the anti-collision light be ON?',
    ['From before engine start until after engine shutdown', 'Only in flight', 'Only at night', 'From takeoff until landing'], 0,
    'GTM 3.2: required ON prior to engine start and to remain ON until after engine shutdown.', S('3.2', 'Anti-collision Light')),
  q('LGT-002', 'Identify position light colors', 'identify', 'What color is the RIGHT wing tip position light?',
    ['Green', 'Red', 'White', 'Amber'], 0,
    'GTM 3.2: left wing tip red, right wing tip green, two white tail lights.', S('3.2', 'Position Lights')),
  q('LGT-003', 'Know the FLASH position', 'mc', 'What is the FLASH position of the position light switch for?',
    ['To flash the wing tip lights and a white tail light for better visibility', 'To test the bulbs before flight', 'To signal ground crew during engine start', 'To dim the lights for night formation'], 0,
    'GTM 3.2: normally STEADY; FLASH operates the wing tip lights and white tail light to increase visibility.', S('3.2', 'Position Lights')),
  q('LGT-004', 'Locate lighting switches', 'identify', 'Where are the landing light and anti-collision light switches?',
    ['Left overhead panel', 'Right overhead switch panel', 'Control pedestal', 'Captain’s lower sub panel'], 0,
    'GTM 3.2: landing light switches on the left overhead electrical control panel; anti-collision switch on the left overhead panel.', S('3.2', 'Exterior Lights')),
];

export const lightingCoverage = [
  C('3.2', 'Landing lights', 'needs-review', ['light-ext'], 'Number of landing lights ambiguous.'),
  C('3.2', 'Position lights', 'covered', ['light-ext']),
  C('3.2', 'Anti-collision light', 'covered', ['light-ext']),
  C('3.2', 'Interior lights', 'covered', ['light-ext']),
  C('3.2', 'Limitations (none published)', 'covered', ['light-ext']),
];

export const miscCoverage = [
  cov('GTM-17')('17.2', 'Miscellaneous systems', 'not-applicable', [], 'The chapter has headings only (General, Operation, Limitations) with no content.'),
];
