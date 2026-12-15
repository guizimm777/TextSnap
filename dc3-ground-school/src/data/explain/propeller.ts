import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-07');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');
const AOL = ref('AOL');

explain({
  'prop-1': [
    {
      title: 'How it works',
      paras: [
        'A constant-speed propeller holds the RPM you select. The governor changes blade angle as the load changes. If the engine starts to speed up, the blades take a bigger bite to slow it down; if it slows, they flatten.',
        '“Full feathering” means the blades can turn edge-on to the airflow (88 degrees) so a dead engine stops windmilling. That removes most of its drag, which matters greatly on one engine.',
      ],
      sources: [G('7.2', 'Propeller Governor')],
      basis: 'background',
    },
  ],
  'prop-2': [
    {
      title: 'How it is checked',
      paras: [
        'The run-up proves the governors work. With both engines at 1700 RPM, move both propeller levers aft from HIGH RPM. RPM should fall and manifold pressure should rise. Then return them to HIGH RPM. The checklist exercises the propellers twice.',
        'Do not leave the levers back long enough for manifold pressure to rise above 21 in.; the FTM says that strains the engine.',
      ],
      sources: [G('7.2', 'Propeller Governor'), F2('2.6', 'Engine Run-up Checklist'), F2('2.7', 'Propeller governor check')],
    },
  ],
  'prop-3': [
    {
      title: 'Why it matters',
      paras: [
        'If the cable to a governor breaks, you do not lose that engine. The balance spring holds about 2050 RPM, which is the cruise/climb RPM in the power table. You can keep flying, with throttle as your only power control on that engine.',
      ],
      sources: [G('7.2', 'Propeller Governor'), F2('2.8', 'Power Settings')],
    },
  ],
  'prop-4': [
    {
      title: 'Crew coordination',
      paras: [
        'Pushing the wrong feather button on one engine leaves you with no power at all. The FTM procedure: the pilot flying pulls the propeller lever aft on the verified engine and immediately points at that engine’s red feather button. The pilot not flying confirms it is the correct one. Then either pilot may push it.',
        'In training, the FTM requires all crewmembers to agree on the correct button before it is pushed. Below 3000 ft above field elevation, engine failures are only simulated with the throttle.',
      ],
      sources: [G('7.2', 'Feathering Controls'), F1('1.9', 'Engine Failure Procedures'), F1('1.2', 'Standard Operating Procedures')],
    },
  ],
  'prop-5': [
    {
      title: 'Limits to know',
      paras: [
        'The GTM says the feathering pump has a maximum duty cycle of 60 seconds and no circuit protection. Another operator’s study notes make the same point: with no circuit breaker it is very easy to overheat and burn up the pump. Do not hold the button in longer than needed.',
        'The pump is electric. Those notes also say that after a complete electrical failure, feathering is not available.',
      ],
      sources: [G('7.2', 'Feathering Pump'), NT('2')],
    },
    {
      title: 'Checked on every run-up',
      paras: [
        'At 1700 RPM, push the feather button until RPM starts to drop and the load meter shows a load, then pull the button out at once. RPM should rise again. This proves the electric pump runs without actually feathering the propeller.',
      ],
      sources: [F2('2.7', 'Propeller feathering check')],
    },
  ],
  'prop-6': [
    {
      title: 'Why the button must pop out',
      paras: [
        'When the blades reach full feather, the pressure rises and a pressure switch releases the button. If that switch fails, the pump keeps running, the pressure keeps rising, and the system starts to unfeather the propeller.',
        'Boeing’s 1998 bulletin describes a DC-3 accident in which this is believed to have happened. The feather button stayed in, the propeller cycled through feather and back out, and the crew never got it fully feathered. They let the speed fall below stall speed and lost control.',
      ],
      sources: [G('7.2', 'Feathering Controls'), AOL('3', 'Flight Operations Bulletin DC-3-98-01')],
    },
    {
      title: 'What to do',
      paras: [
        'If the button does not pop out once the propeller is feathered, pull it out by hand. Boeing recommends a placard next to the buttons that says so. The pilot on the failed side may be the only one who can see the propeller, so it may be necessary to hand control to the other pilot. Be ready to give up altitude to keep a safe airspeed while you do it.',
        'Boeing also recommends a periodic static full-feather check, at least every 30 days and before the first flight after more than 30 days out of service, to prove the pressure cutout switch works.',
      ],
      sources: [G('7.2', 'Feathering Controls'), AOL('2', 'Placard'), AOL('4', 'Flight Operations Bulletin'), AOL('1', 'AOL 3-014')],
    },
    {
      title: 'A discrepancy to know',
      paras: [
        'The sources disagree on the cutout pressure. The GTM says about 460 psi. Boeing’s bulletin says above 600 psi in the propeller dome. Another operator’s study notes say 300 psi to feather and 600 psi to unfeather. Learn the GTM figure for this course and ask your instructor which applies to your propellers.',
      ],
      sources: [G('7.2', 'Feathering Controls'), AOL('3'), NT('3')],
    },
  ],
  'prop-7': [
    {
      title: 'In flight: the restart checklist',
      paras: [
        'The FTM restart checklist does this, in order. Keep airspeed at 130 KIAS or less. Select the main tank and set the firewall shutoff to ON. Put the propeller lever full aft and the throttle as required. Turn the ignition to BOTH, and hold the feather button in until the engine reaches 800 RPM. Then set the mixture to AUTO RICH, monitor oil pressure, and warm up at 18 in.',
        'Why 18 in.: about zero thrust, so the engine warms up without big, quick changes in temperature and pressure. Bring it up to normal temperatures and pressures before cruise power, unless a greater emergency exists.',
      ],
      sources: [G('7.2', 'Unfeathering'), F3('3.3', 'Engine Restart/Unfeathering In Flight')],
    },
    {
      title: 'If it overspeeds while unfeathering',
      paras: [
        'Check that you are below 130 KIAS. Move the propeller lever full forward, then slowly aft and forward while watching for an RPM response. If the governor still does not take control, use the propeller overspeed checklist.',
      ],
      sources: [F3('3.3', 'Engine Restart/Unfeathering In Flight')],
    },
  ],
  'prop-8': [
    {
      title: 'Overspeed on takeoff',
      paras: [
        'The FTM procedure: reduce the throttle on that engine and pull its propeller lever back to get below 2700 RPM. Fly V2 and clean up the gear and flaps. If needed, hold the RPM down by pressing and releasing the feather button until you have the altitude to finish the checklist. If the propeller cannot be controlled, feather it.',
        'An overspeed above 3050 RPM requires an engine change.',
      ],
      sources: [G('7.2', 'Warning'), F3('3.4', 'Propeller Overspeed During Takeoff')],
    },
    {
      title: 'Why not seize the engine?',
      paras: [
        'The FTM explains why deliberately seizing an overspeeding engine is a last resort. A frozen propeller makes more drag than a windmilling one. If the propeller uncouples, it keeps turning without lubrication. The heat can start a fire in a magnesium nose case that has no fire protection, and the propeller may come off and damage the airplane.',
        'So first slow down, try to regain control of the propeller, fly as low as practical, keep everyone out of the propeller’s plane of rotation and land as soon as possible. Seize the engine only if there is severe vibration or fire and nothing else works.',
      ],
      sources: [F3('3.4', 'Engine Seizure – Deliberate')],
    },
  ],
  'prop-9': [
    {
      title: 'Why avoid them',
      paras: [
        'The GTM does not say why. Another operator’s study notes give the same 1300–1700 RPM range and say it is avoided because of engine vibration.',
        'The limit is on continuous operation: pass through these ranges, but do not set up and stay in them.',
      ],
      sources: [G('7.2', 'Limitations'), NT('3')],
    },
  ],
});
