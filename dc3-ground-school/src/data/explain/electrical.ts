import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-02');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'elec-1': [
    {
      title: 'How it works',
      paras: [
        'Everything electrical is powered from one bus, fed by two generators and two batteries. The GTM describes no separate essential bus. That is why the electrical fire checklist works by removing all power, then restoring items one at a time while you watch for the fault.',
      ],
      sources: [G('2.2', 'Introduction'), F3('3.5', 'Electrical or Radio Fire')],
    },
    {
      title: 'A number to watch',
      paras: [
        'The GTM calls it a 24-volt system, but the bus runs higher in practice. The batteries give 28 volts in series, and normal generator voltage is 27.7 ± 0.1 volts. In the GTM introduction the batteries are called 12-volt, and on the next lines 14-volt. See the batteries page.',
      ],
      sources: [G('2.2', 'Aircraft Batteries'), G('2.3', 'Limitations')],
    },
  ],
  'elec-2': [
    {
      title: 'In the cockpit',
      paras: [
        'Because AC is only for radios, losing the inverter does not affect the engines, gear, flaps or flight controls. The FTM checklists turn the inverters ON after the left engine starts and OFF after clearing the runway.',
      ],
      sources: [G('2.2', 'Introduction'), F2('2.5', 'After Start'), F2('2.9', 'After Landing')],
    },
  ],
  'elec-3': [
    {
      title: 'Two different numbers',
      paras: [
        'The GTM introduction calls the batteries 12-volt, then the next paragraph says two 14-volt, 88 ampere-hour batteries in series give 28 volts. Another operator’s study notes also say two 88 Ah, 12-volt batteries in series. Learn the 88 Ah and series connection, and ask your instructor which voltage label applies to your airplane.',
      ],
      sources: [G('2.2', 'Aircraft Batteries'), NT('3')],
    },
    {
      title: 'Saving the battery',
      paras: [
        'The FTM reminds you that the ship’s battery normally starts the engines. During the interior inspection, do the items that need battery power quickly and turn it off again. Those items are the warning lights, gear lights and horn, engine instruments, boost pumps, fuel quantity and the fire warning test.',
      ],
      sources: [F1('1.3', 'Pre-flight Inspection')],
    },
  ],
  'elec-4': [
    {
      title: 'In the cockpit',
      paras: [
        'BATT CART is the position for external power. If you plug in a ground cart and leave the switch on BATT, the cart does not power the bus. After start, the FTM moves you from external power to the ship’s batteries and confirms the cart is disconnected (no voltage on the overhead voltmeter).',
      ],
      sources: [G('2.2', 'Battery Switch'), G('2.3', 'After Starting Engines')],
    },
  ],
  'elec-5': [
    {
      title: 'Why it matters',
      paras: [
        'One generator plus the batteries is enough for all required equipment. After an engine failure you lose that generator, but you can still run everything you need. The engine failure cleanup items turn the dead engine’s generator OFF.',
      ],
      sources: [G('2.2', 'Generators'), F3('3.2', 'Engine Fire or Failure Cleanup Items')],
    },
    {
      title: 'A discrepancy to know',
      paras: [
        'The GTM rates each generator at 75 amps continuous, with a 200-amp fuse. Another operator’s study notes say “2 200 amp generators”. Learn the GTM figures, and note that 200 amps is the fuse in the GTM, not the generator rating.',
      ],
      sources: [G('2.2', 'Generators'), G('2.3', 'Limitations'), NT('3')],
    },
  ],
  'elec-6': [
    {
      title: 'How it shows up after start',
      paras: [
        'The generator only comes on line at or above about 950 RPM, and the After Start checklist sets each engine at 950–1050 RPM. The FTM then checks the generator by turning the battery switch OFF briefly. With only the generator on the bus, main bus voltage should read 25 volts (+1/−0). Then the battery goes back ON.',
        'For the left engine the right generator is switched OFF for the same check, so you see the left generator alone.',
      ],
      sources: [G('2.2', 'Generator Control Switch'), F2('2.4', 'After Start'), F2('2.5', 'After Start')],
    },
  ],
  'elec-7': [
    {
      title: 'Why it exists',
      paras: [
        'When an engine slows, its generator voltage drops below bus voltage. Without the relay, current would flow from the batteries and the other generator back into the weak generator. The reverse current relay disconnects it automatically, and reconnects it when output is normal again.',
        'Another operator’s study notes add a consequence: if the batteries are dead, the generators will not recharge them, because of the reverse current relay.',
      ],
      sources: [G('2.2', 'Reverse Current Relay'), NT('1')],
    },
  ],
  'elec-8': [
    {
      title: 'What to notice',
      paras: [
        'Try each combination. The bus is powered only when the battery switch matches an available source, or when a generator is ON with its engine above about 950 RPM. Generator power does not depend on the battery switch position, but the generator switch relay is worked by bus voltage.',
      ],
      sources: [G('2.2', 'Battery Switch'), G('2.2', 'Generator Control Switch')],
    },
  ],
  'elec-9': [
    {
      title: 'Caution',
      paras: [
        'Do not press a field flashing switch if the generator is showing voltage. Flashing is only for a generator that shows no output. Press it momentarily, never hold it.',
      ],
      sources: [G('2.2', 'Generator Field Flashing Switches')],
    },
  ],
  'elec-10': [
    {
      title: 'How to read them',
      paras: [
        'The voltmeter shows the bus, not any one source. The ammeters show what each generator is carrying, and in flight the two should share the load. The GTM limits allow at most 20 amps difference between paralleled generators and 75 amps continuous from either.',
        'The run-up check includes generator amperage.',
      ],
      sources: [G('2.3', 'Ammeters'), G('2.3', 'Limitations'), F2('2.7', 'Engine instrument check')],
    },
  ],
  'elec-11': [
    {
      title: 'Why it matters',
      paras: [
        'The feather pump motors have no fuse or circuit breaker. The GTM does not say why. The practical result is that nothing will trip if a pump runs too long, so it is up to you: the propeller chapter gives a 60-second maximum duty cycle.',
        'On the Before Start checklist, circuit breakers are CHECKED. The electrical fire procedure adds that if the fire started in the radios, pull the radio breakers before turning the avionics master back on.',
      ],
      sources: [G('2.3', 'Electrical Control & Protection'), ref('GTM-07')('7.2', 'Feathering Pump'), F2('2.4', 'Before Start'), F3('3.5', 'Electrical or Radio Fire Notes')],
    },
  ],
  'elec-12': [
    {
      title: 'Why the voltage limits',
      paras: [
        'Cranking a big radial is a heavy load, and battery voltage sags while the starter turns. The two limits work together: start with at least 25 volts so the voltage stays at or above the 22-volt minimum during the start. If you cannot, use an external battery cart, which the GTM recommends whenever one is available.',
      ],
      sources: [G('2.3', 'Before Starting Engines'), ref('GTM-06')('6.2', 'Ignition')],
    },
  ],
  'elec-13': [
    {
      title: 'Electrical fire',
      paras: [
        'The FTM checklist has these steps. Land as soon as possible. Turn the generator switches OFF and the battery switch OFF. Once the fire is out, turn off the electrical switches and the avionics master. Then turn the battery back on, each generator back on, and the electrical switches on one at a time. Finally turn the avionics master back on.',
        'Do not use liquids on an electrical fire until power has been removed.',
      ],
      sources: [F3('3.5', 'Electrical or Radio Fire')],
    },
    {
      title: 'Total electrical failure',
      paras: [
        'Another operator’s study notes point out that with a complete electrical failure no propeller feathering is available, because the feathering pumps are electric. Keep that in mind before shedding all electrical power with an engine problem.',
      ],
      sources: [NT('2'), ref('GTM-07')('7.2', 'Feathering Pump')],
    },
  ],
});
