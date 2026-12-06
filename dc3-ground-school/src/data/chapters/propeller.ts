import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';
import '../sims/feather';

const S = ref('GTM-07');
const V = 'gtm-r1830';
const q = makeQ('propeller', V);
const C = cov('GTM-07');

export const propellerChapter: Chapter = {
  id: 'propeller',
  number: 8,
  title: 'Propellers',
  summary: 'Hydromatic constant-speed propellers, governor, feathering and unfeathering, warnings and limits.',
  sourceDocs: ['GTM-07'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'prop-gov',
      title: 'Propeller and governor',
      pages: [
        {
          type: 'teach', id: 'prop-1', title: 'Hamilton Standard Hydromatic',
          body: ['Each engine drives a full-feathering Hamilton Standard Hydromatic, three-blade, constant-speed propeller.'],
          sources: [S('7.2', 'Introduction')],
        },
        {
          type: 'teach', id: 'prop-2', title: 'The governor',
          body: [
            'The governor is on the engine nose case and controls engine speed from 1200 to 2700 RPM. The manual says it uses oil from the bottom of the engine oil tank.',
            'Propeller levers on the left side of the control pedestal move cables that set the governor to the desired RPM.',
          ],
          sources: [S('7.2', 'Propeller Governor')],
          review: 'GTM 7.2 says the governor uses oil from the bottom of the oil tank, yet the warning on the same page says that if engine oil pressure is lost the governors have no oil supply. GTM 6.5 says the tank bottom supplies feathering oil. Clarify the governor’s oil source with an instructor.',
        },
        {
          type: 'teach', id: 'prop-3', title: 'If the control cable fails',
          body: [
            'A balance spring in the governor system stabilizes the engine at about 2050 RPM if the control cable or governor pulley shaft fails.',
            'The governing range is 18 to 23 degrees of blade angle; high pitch (feathered) is 88 degrees.',
          ],
          sources: [S('7.2', 'Propeller Governor')],
        },
        { type: 'check', id: 'prop-gov-check', title: 'Check: propeller and governor', questionIds: ['PROP-001', 'PROP-002', 'PROP-003', 'PROP-004'] },
      ],
    },
    {
      id: 'prop-feather',
      title: 'Feathering',
      pages: [
        {
          type: 'teach', id: 'prop-4', title: 'Feather buttons',
          body: [
            'Two red feather buttons on the overhead panel, spring-loaded to OFF, one per propeller.',
            'Pushed in, a button is held by a solenoid and starts that engine’s feathering pump. When the solenoid releases it, or you pull it out, the pump stops.',
          ],
          sources: [S('7.2', 'Feathering Controls')],
        },
        {
          type: 'teach', id: 'prop-5', title: 'Feathering pump',
          body: [
            'Each feathering pump is a 24 VDC, 3 HP electric pump able to produce 1200 psi, in that engine’s landing gear wheel well.',
            'It uses oil from the bottom of the engine oil tank, which keeps 2.8 gallons in reserve for feathering if the engine oil system leaks.',
          ],
          facts: [{ item: 'Pump maximum duty cycle', value: '60 s; no circuit protection', source: S('7.2', 'Feathering Pump') }],
          sources: [S('7.2', 'Feathering Pump')],
        },
        {
          type: 'teach', id: 'prop-6', title: 'Watch the feathering sequence',
          body: ['Step through what happens from the moment you push the button until the pump stops.'],
          sim: 'featherSequence',
          figure: { kind: 'manual-figure', id: 'mf-prop-feather', caption: 'Propeller Feathering System Diagram; Feather System Electrical Schematic', source: S('7.3', undefined, 'Propeller Feathering System Diagram'), status: 'missing-extract' },
          sources: [S('7.2', 'Feathering System'), S('7.3', undefined, 'Propeller Feathering System Diagram'), S('7.4', undefined, 'Feather System Electrical Schematic')],
          narration: 'Watch the feathering sequence. Push the red feather button: a solenoid holds it in and the feathering pump runs. Oil from the bottom of the oil tank goes to the feathering mechanism and normal pressure to the governor is removed. When the propeller is fully feathered, pressure rises. At about 460 psi a pressure switch releases the solenoid, the button snaps out and the pump stops. If the button does not snap out, pull it out by hand so the propeller does not try to unfeather.',
        },
        {
          type: 'teach', id: 'prop-7', title: 'Unfeathering a stopped engine',
          body: ['To unfeather when the engine is not rotating, push the button in and hold it until the engine reaches enough RPM and begins to run on its own power.'],
          sim: 'unfeatherSequence',
          figure: { kind: 'manual-figure', id: 'mf-prop-unfeather', caption: 'Propeller Unfeathering Diagram', source: S('7.5', undefined, 'Propeller Unfeathering Diagram'), status: 'missing-extract' },
          sources: [S('7.2', 'Feathering System'), S('7.5', undefined, 'Propeller Unfeathering Diagram')],
        },
        { type: 'check', id: 'prop-fth-check', title: 'Check: feathering', questionIds: ['PROP-005', 'PROP-006', 'PROP-007', 'PROP-008', 'PROP-009'] },
      ],
    },
    {
      id: 'prop-warnings',
      title: 'Warnings and limits',
      pages: [
        {
          type: 'teach', id: 'prop-8', title: 'Two overspeed warnings',
          body: ['Set the propeller controls for the desired operating RPM. Know these two warnings:'],
          bullets: [
            'A propeller may become uncontrollable and overspeed if the Oil & Hydraulic Shutoff Valve handle is turned OFF before the propeller is feathered.',
            'If engine oil pressure is lost, the governor has no oil supply and the propeller will overspeed: immediately reduce power, reduce airspeed, and feather the propeller.',
          ],
          sources: [S('7.2', 'Operation')],
        },
        {
          type: 'teach', id: 'prop-9', title: 'RPM ranges to avoid',
          body: ['Propeller governing range: 1200–2700 RPM. Avoid continuous engine operation between:'],
          bullets: ['1300 and 1700 RPM', '1900 and 2050 RPM'],
          sources: [S('7.2', 'Limitations')],
        },
        { type: 'check', id: 'prop-warn-check', title: 'Chapter check: propellers', questionIds: ['PROP-010', 'PROP-011', 'PROP-012'] },
      ],
    },
  ],
};

export const propellerQuestions = [
  q('PROP-001', 'Identify the propeller', 'mc', 'What propellers does the DC-3 in this course use?', ['Hartzell 3-blade reversible', 'Hamilton Standard Hydromatic, 3-blade, full feathering, constant speed', 'Curtiss Electric 4-blade', 'Fixed-pitch wooden'], 1, 'Full-feathering Hamilton Standard Hydromatic 3-blade constant-speed propellers.', S('7.2', 'Introduction')),
  q('PROP-002', 'Locate propeller controls', 'identify', 'Where are the propeller (governor) control levers?', ['Right side of the pedestal', 'Left side of the control pedestal', 'Overhead panel', 'Center instrument panel'], 1, 'Levers on the left side of the control pedestal operate cables to the governor.', S('7.2', 'Propeller Governor')),
  q('PROP-003', 'Predict cable failure', 'scenario', 'In cruise the right propeller control cable breaks. What RPM should the engine settle at?', ['2700 RPM', 'About 2050 RPM', '1200 RPM', 'It feathers'], 1, 'A balance spring stabilizes the engine at about 2050 RPM if the control cable or governor pulley shaft fails.', S('7.2', 'Propeller Governor')),
  q('PROP-004', 'State blade angles', 'limit', 'What is the feathered blade angle?', ['23°', '45°', '88°', '90°'], 2, 'Governing range 18–23°; high pitch (feathered) 88°.', S('7.2', 'Propeller Governor')),
  q('PROP-005', 'Describe feather button', 'mc', 'What holds a feather button in after you push it?', ['A detent', 'A solenoid', 'Oil pressure', 'Your finger only'], 1, 'Pushed in, the button is held by a solenoid and the feathering pump runs.', S('7.2', 'Feathering Controls')),
  q('PROP-006', 'Explain automatic cutout', 'flow', 'What stops the feathering pump automatically after the propeller feathers?', ['A 60-second timer', 'A pressure switch at about 460 psi releases the button solenoid', 'The governor', 'The circuit breaker trips'], 1, 'At about 460 psi a pressure-sensing switch releases the solenoid; the button snaps out and the pump stops.', S('7.2', 'Feathering Controls')),
  q('PROP-007', 'Handle a stuck button', 'scenario', 'The propeller is feathered but the button has not popped out. What do you do?', ['Leave it; it will time out', 'Pull it out manually to OFF', 'Push it again', 'Turn the oil shutoff OFF'], 1, 'If the button fails to snap out, pull it manually to OFF; this prevents the propeller from attempting to unfeather.', S('7.2', 'Feathering Controls')),
  q('PROP-008', 'State pump limits', 'limit', 'What is the feathering pump’s maximum duty cycle?', ['30 seconds', '60 seconds', '2 minutes', 'Unlimited'], 1, 'Maximum duty cycle 60 seconds; the pump has no circuit protection.', S('7.2', 'Feathering Pump')),
  q('PROP-009', 'Unfeather a stopped engine', 'scenario', 'How do you unfeather a propeller on an engine that is not rotating?', ['Push the button briefly and release', 'Push and hold the button until the engine reaches enough RPM and runs on its own', 'Engage the starter only', 'Move the prop lever to high RPM'], 1, 'Push the button in and hold it until sufficient RPM is reached and the engine begins to run on its own power.', S('7.2', 'Feathering System')),
  q('PROP-010', 'Avoid overspeed with shutoff valve', 'scenario', 'You must close an engine’s Oil & Hydraulic Shutoff Valve. When should the handle be turned OFF relative to feathering that propeller?', ['Before feathering', 'After the propeller is feathered', 'It does not matter', 'Never'], 1, 'The propeller may become uncontrollable and overspeed if the shutoff valve handle is turned OFF before the propeller is feathered.', S('7.2', 'Operation')),
  q('PROP-011', 'Respond to oil pressure loss', 'scenario', 'Oil pressure on the left engine drops to zero in flight. What does the manual direct?', ['Reduce power, reduce airspeed and feather the propeller immediately', 'Turn on the boost pump', 'Increase RPM to restore pressure', 'Switch to EMER RICH'], 0, 'With no oil pressure the governor has no oil and the prop will overspeed: immediately reduce power, reduce airspeed and feather.', S('7.2', 'Operation')),
  q('PROP-012', 'Apply RPM avoidance ranges', 'limit', 'Which RPM should you avoid for continuous operation?', ['2200 RPM', '1500 RPM', '2550 RPM', '1800 RPM'], 1, 'Avoid continuous operation between 1300–1700 RPM and 1900–2050 RPM.', S('7.2', 'Limitations')),
];

export const propellerCoverage = [
  C('7.2', 'Introduction', 'covered', ['prop-gov']),
  C('7.2', 'Propeller governor', 'needs-review', ['prop-gov'], 'Governor oil source wording conflicts with the overspeed warning.'),
  C('7.2', 'Feathering system', 'covered', ['prop-feather']),
  C('7.2', 'Operation (warnings)', 'covered', ['prop-warnings']),
  C('7.2', 'Limitations', 'covered', ['prop-warnings']),
  C('7.3', 'Propeller feathering diagram', 'partial', ['prop-feather'], 'Figure not extracted; sequence re-drawn as step schematic from text.'),
  C('7.4', 'Feather system electrical schematic', 'partial', ['prop-feather'], 'Figure not extracted.'),
  C('7.5', 'Propeller unfeathering diagram', 'partial', ['prop-feather'], 'Figure not extracted.'),
];
