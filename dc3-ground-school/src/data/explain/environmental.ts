import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-11');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');

explain({
  'env-1': [
    {
      title: 'Why it matters',
      paras: [
        'The heater burns airplane fuel in a combustion chamber inside the fuselage, right behind the cockpit. That is why it has its own fire-resistant enclosure, its own CO₂ bottle and its own fire procedure. Its 1.5 gallons per hour also comes out of the right engine’s fuel supply, so include it when you plan fuel.',
      ],
      sources: [G('11.2', 'Heating System'), ref('GTM-08')('8.2', 'Heater Fire Extinguisher'), F3('3.5', 'Heater Fire')],
    },
  ],
  'env-2': [
    {
      title: 'On the checklists',
      paras: [
        'The heater controls are OFF on the interior inspection and the Before Start checklist, and the heater annunciator lights are checked. The Approach checklist turns the heater control switch OFF. The heater cannot run below about 52 KIAS anyway.',
      ],
      sources: [G('11.2', 'Heater Control Panel'), F2('2.2', 'Interior Inspection'), F2('2.4', 'Before Start'), F2('2.8', 'Approach')],
    },
  ],
  'env-3': [
    {
      title: 'Why it matters',
      paras: [
        'Because heater fuel comes from the right engine’s fuel pressure gauge line, the heater depends on the right side fuel system. The FTM engine failure cleanup turns that engine’s boost pump, fuel selector and firewall shutoff OFF. If the right engine is secured that way, the heater loses its fuel.',
      ],
      sources: [G('11.2', 'Heater Fuel System'), F3('3.2', 'Cleanup Items')],
    },
  ],
  'env-4': [
    {
      title: 'Why not after a fire',
      paras: [
        'The exception exists because using the boost pump means pushing fuel through the right side lines. After a fire on that side you want those lines dry, not pressurized. For any other shutdown, the heater can keep running on the boost pump with the mixture still in IDLE CUT OFF, as long as the right selector is on a tank with fuel.',
      ],
      sources: [G('11.4', 'Heater Fuel Pressure')],
      basis: 'background',
    },
  ],
  'env-5': [
    {
      title: 'Why a ram air switch',
      paras: [
        'The heater needs a strong flow of air through it to run safely. Above about 74 KIAS there is enough ram air, so the switch closes and the heater can light. Below about 52 KIAS it opens and the heater shuts down. The gap between the two numbers keeps the switch from chattering on and off near one speed.',
      ],
      sources: [G('11.2', 'Ram Air Safety Switch'), G('11.4', 'Limitations')],
      basis: 'background',
    },
  ],
  'env-6': [
    {
      title: 'What to remember',
      paras: [
        'The cycling switch turns the heater fuel off at 138 °C duct temperature and back on as it cools; it does not affect ignition. That is normal operation, not a fault.',
        'The overheat switch is the backup. If the cycling switch fails and duct temperature reaches 177 °C, the overheat switch shuts off both fuel and ignition and turns on the amber malfunction light.',
      ],
      sources: [G('11.2', 'Heater Protection'), G('11.4', 'Limitations')],
    },
  ],
  'env-7': [
    {
      title: 'Where to look',
      paras: [
        'Two lights tell you which part of the heater circuit is complete. The green cycling light means the cycling switch is closed and the heater may operate. The amber ram air switch light, by the bypass switch, means the circuit is complete at the ram air switch. The whole heater circuit is protected by circuit breaker No. 30.',
      ],
      sources: [G('11.2', 'Heater Electrical System'), G('11.2', 'Ram Air Safety Switch')],
    },
  ],
  'env-8': [
    {
      title: 'In a fire or smoke',
      paras: [
        'The FTM cabin smoke and fire checklist sets the cockpit heat valve and cabin air temperature control to COLD, so the heater is not feeding hot air into the problem.',
      ],
      sources: [G('11.3', 'Heater Air System'), F3('3.5', 'Cabin Smoke or Fire')],
    },
  ],
  'env-9': [
    {
      title: 'Smoke evacuation',
      paras: [
        'After a fire is out, the FTM smoke evacuation checklist uses the ventilating system. Ram air valve CLOSED, cockpit heat and cabin temperature COLD. Then, as required, open the aft emergency exit window and the cabin-to-cockpit door, and open the First Officer’s sliding window.',
        'Before putting out a fire, consider cutting off fresh air circulation. The FTM also says ventilation should be kept as long as possible and restored as soon as possible.',
      ],
      sources: [G('11.3', 'Ventilating System'), F3('3.5', 'Smoke Evacuation'), F3('3.5', 'Cabin, Cargo Compartment, or Cockpit Fire Notes')],
    },
  ],
  'env-10': [
    {
      title: 'Why ground only',
      paras: [
        'In flight the ram air does the work and the blowers are not needed. On the ground with the doors closed, they are the only way to move air through the cabin. Tying them to the anti-collision light switch means they run only when the airplane is in use.',
      ],
      sources: [G('11.3', 'Blowers')],
      basis: 'background',
    },
  ],
  'env-11': [
    {
      title: 'How to think about it',
      paras: [
        'There is one heat source and several places to send it. The cabin-cockpit control splits it between cabin and cockpit. The heat-defrost control splits the cockpit share between your feet and the windshield. The spill valve dumps the excess overboard. Do not spill heat until you are sure the cabin is warm enough.',
      ],
      sources: [G('11.3', 'Heat Controls'), G('11.4', 'Heat Spill Valve')],
    },
  ],
  'env-12': [
    {
      title: 'In practice',
      paras: [
        'Read the setup as routing all heat forward: cabin-cockpit pulled toward the cockpit, heat-defrost pushed toward the floor outlets, spill valve set, and the cold air valve closed so it does not dilute the heat.',
      ],
      sources: [G('11.3', 'Cockpit Heat')],
    },
  ],
  'env-13': [
    {
      title: 'In practice',
      paras: [
        'For the cabin, push the cabin-cockpit control toward the cabin. At most about two-thirds of the heat can go there. In very cold weather the cockpit may get the rest whether you want it or not; that is what the spill valve is for.',
      ],
      sources: [G('11.3', 'Cabin Heat'), G('11.4', 'Heat Spill Valve')],
    },
  ],
});
