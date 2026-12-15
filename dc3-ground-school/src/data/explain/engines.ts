import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-06');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'eng-1': [
    {
      title: 'How it works',
      paras: [
        'In a twin-row radial the 14 cylinders sit in two rows of seven around the crankcase, and the air flowing past cools them directly. There is no liquid cooling. You control cooling with the cowl flaps and watch it on the cylinder head temperature gauge.',
        'Radials hold some oil in the lower cylinders after shutdown, which is why the start procedure counts propeller blades before the ignition is switched on (see the starter page).',
      ],
      sources: [G('6.2', 'Engines'), F2('2.5', 'Engine Start Checklist')],
    },
  ],
  'eng-2': [
    {
      title: 'In the cockpit: the start sequence',
      paras: [
        'The FTM start goes like this. The boost pump for that engine goes ON, then the starter is engaged and held. Count the propeller blades as they pass a fixed point: 9 blades (three revolutions) minimum, or 12 for a cold engine. Then move the mixture out of IDLE CUT OFF, set the magnetos to BOTH and crack the throttle. As soon as the engine runs, release the starter and turn the boost pump OFF.',
        'The right engine is started first. The DC-3 cannot be taxied on one engine, so the left engine follows once the right is stable at idle.',
      ],
      sources: [F1('1.4', 'Engine Start'), F2('2.4', 'Engine Start Checklist'), F2('2.5', 'Starting Engines – Notes'), F1('1.25', 'Powerplant Start')],
    },
    {
      title: 'Why count blades: hydraulic lock',
      paras: [
        'Oil can drain into the lower cylinders of a radial while it sits. If a cylinder is full of oil when the piston comes up, the liquid cannot compress and the engine can be badly damaged. That is why the walkaround warns you not to pull the propeller through by hand.',
        'If the engines have been standing for more than four hours, turn each one with the starter for at least 12 blades with the ignition OFF before the start. If the engine stops turning on its own, release the starter at once.',
      ],
      sources: [F2('2.3', 'Exterior Inspection'), F2('2.5', 'Caution')],
    },
    {
      title: 'Checkride tip',
      paras: [
        'If oil pressure does not show within 30 seconds, move the mixture to IDLE CUT OFF and investigate. Keep cowl flaps OPEN and OFF during start and warm-up. Do not exceed 1000 RPM until oil temperature reaches 40 °C (the After Start caution in FTM chapter 2 says 1050 RPM).',
      ],
      sources: [F2('2.5', 'Caution'), F2('2.6', 'After Start'), F1('1.25', 'Powerplant Start')],
    },
  ],
  'eng-3': [
    {
      title: 'How it is checked',
      paras: [
        'Two magnetos fire two plugs in every cylinder. The run-up mag check proves each magneto works alone. At field barometric pressure (about 2300 RPM) switch from BOTH to L, back to BOTH, then to R and back. The FTM says a normal drop is 25–50 RPM, and up to 100 RPM is acceptable if the engine runs smoothly.',
        'The FTM says not to do a magneto check in flight at cruise power. The GTM allows an in-flight check only when a malfunction is suspected (see the in-flight magneto check page).',
      ],
      sources: [G('6.2', 'Ignition'), F2('2.6', 'Engine Run-up Notes'), F2('2.7', 'Ignition check'), F1('1.7', 'Flight Records')],
    },
    {
      title: 'When a mag check is rough: cleanout',
      paras: [
        'A rough engine on the mag check is often fouled plugs from long ground running. The FTM cleanout procedure has these steps. Bring manifold pressure up to 8 in. above field pressure for 10 seconds, then idle for 5 seconds. Bring it back up to 8 in. above field pressure slowly, over 10–20 seconds, hold about 10 seconds, then repeat the mag check.',
        'Do the cleanout no more than twice; more risks overheating. If the engine is still rough, return to the ramp.',
      ],
      sources: [F2('2.7', 'Engine Cleanout Procedure')],
    },
  ],
  'eng-4': [
    {
      title: 'When to use carburetor heat',
      paras: [
        'The FTM says carburetor heat is not normally needed while taxiing, but keep watching the carburetor air temperature. If you have any doubt about the carburetors, do a static run-up for one minute with heat ON before takeoff.',
        'Do not check carburetor heat during the run-up, because heat can temporarily affect the auto-rich feature of the carburetors. Check it in flight if you want to, or before engine shutdown.',
      ],
      sources: [G('6.2', 'Induction'), F1('1.26', 'Taxiing'), F1('1.28', 'Pre-Takeoff Checks')],
    },
    {
      title: 'Recognizing carburetor ice',
      paras: [
        'Another operator’s study notes list the signs of carburetor ice as a drop in manifold pressure and a rough engine. Use heat at the first sign: ice that keeps building restricts the airflow to the engine.',
      ],
      sources: [NT('7')],
      basis: 'background',
    },
  ],
  'eng-4b': [
    {
      title: 'How it works',
      paras: [
        'The residual heat doors work without a control. At low airspeed (on the ground, during start and taxi) they hang open. As airflow increases, it pushes them shut. They are part of the ram air duct described in the induction pages.',
      ],
      sources: [G('6.4', 'Residual Heat Doors')],
    },
  ],
  'eng-5': [
    {
      title: 'When each position is used',
      paras: [
        'Follow one flight through the mixture lever. It starts in IDLE CUT OFF for engine start and moves to AUTO RICH when the engine fires. It stays in AUTO RICH for taxi, takeoff and climb. The Cruise checklist moves it to AUTO LEAN, and the Approach checklist puts it back to AUTO RICH. At shutdown it returns to IDLE CUT OFF.',
        'EMERGENCY RICH is not part of normal operation; it bypasses the automatic mixture unit.',
      ],
      sources: [G('6.2', 'Mixture Control'), F2('2.4', 'Engine Start Checklist'), F2('2.8', 'Cruise Checklist'), F2('2.10', 'Engine Shutdown')],
    },
  ],
  'eng-6': [
    {
      title: 'Why it matters',
      paras: [
        'AUTO LEAN saves fuel in cruise but may be too lean for good acceleration, so it is a cruise setting only. Any time you will need power quickly (approach, go-around, takeoff) the mixture should be in AUTO RICH. The Before Takeoff and Approach checklists both set AUTO RICH.',
        'The maximum RPM in AUTO LEAN is 2050, the same as the cruise/climb RPM in the FTM power table.',
      ],
      sources: [G('6.3', 'Mixture Control'), G('6.7', 'Limitations'), F2('2.7', 'Before Takeoff Checklist'), F2('2.8', 'Power Settings')],
    },
    {
      title: 'Another operator’s limit',
      paras: [
        'Another operator’s study notes say AUTO LEAN is permitted between 1700 and 2050 RPM and below 232 °C CHT. The 232 °C figure does not appear in the GTM limitations. Use the GTM limits and ask your instructor whether your operator uses a CHT limit for AUTO LEAN.',
      ],
      sources: [NT('3'), G('6.7', 'Limitations')],
    },
  ],
  'eng-7': [
    {
      title: 'IDLE CUT OFF at shutdown',
      paras: [
        'IDLE CUT OFF stops the engine by starving it of fuel rather than by switching off the ignition. That avoids backfiring. The FTM shutdown order is mixture to IDLE CUT OFF, wait for all engine rotation to stop, and only then turn the ignition OFF.',
        'If an engine keeps running with the mixture in IDLE CUT OFF, turn that fuel selector OFF and write it up in the logbook.',
      ],
      sources: [G('6.3', 'Mixture Control'), F2('2.10', 'Engine Shutdown Notes')],
    },
    {
      title: 'Fuel overloading on start',
      paras: [
        'If fuel drips from the drain under the blower section, the engine is overloaded with fuel. Do not try to start it in AUTO RICH. Keep the mixture in IDLE CUT OFF, open the throttle fully and keep turning the engine with the starter to clear the fuel. If it starts, pull the throttle back at once to prevent an overspeed and move the mixture to AUTO RICH to keep it running.',
      ],
      sources: [F2('2.6', 'Fuel Overloading')],
    },
  ],
  'eng-8': [
    {
      title: 'On the walkaround',
      paras: [
        'The FTM exterior inspection checks the exhaust stacks along with the cylinders and cowling on each engine. Look for cracks, burned areas or exhaust staining that could mean a leak.',
      ],
      sources: [G('6.3', 'Exhaust'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'eng-9': [
    {
      title: 'When each position is used',
      paras: [
        'The checklists use the cowl flaps like this:',
        'Start, warm-up and after landing: OPEN and OFF. Lineup (Before Takeoff final items): TRAIL. After takeoff: TRAIL. Cruise: CLOSED and OFF. Overnight termination: OPEN.',
        'Do not try to warm the engine faster by closing the cowl flaps on the ground. The FTM forbids it.',
      ],
      sources: [G('6.3', 'Cowl Flaps'), F2('2.5', 'Caution'), F2('2.7', 'Before Takeoff Checklist'), F2('2.8', 'After Takeoff Checklist'), F2('2.10', 'Termination')],
    },
    {
      title: 'In an emergency',
      paras: [
        'For an engine fire, close the cowl flaps on that engine to starve the fire of air. In the engine-fire-during-start procedure, the Captain closes the cowl flaps before the fire bottle is pulled.',
      ],
      sources: [F3('3.2', 'Engine Fire During Start')],
    },
  ],
  'eng-10': [
    {
      title: 'Why OPEN at termination',
      paras: [
        'The cowl flaps are worked by hydraulic pressure. As the airplane sits and the fluid in the lines heats and expands, pressure has nowhere to go. Leaving the control in OPEN at termination lets that pressure relieve. The FTM shutdown notes say the same: leave the cowl flaps OPEN and OFF, but OPEN for overnight parking to allow for thermal expansion.',
      ],
      sources: [G('6.4', 'Cowl Flaps'), F2('2.10', 'Engine Shutdown Notes')],
    },
  ],
  'eng-11': [
    {
      title: 'How it works',
      paras: [
        'CHT is measured on one cylinder per engine. The cowl flaps are your main tool: open them to cool, trail or close them as speed increases. After takeoff the PNF checks cylinder head temperatures as part of the After Takeoff checklist, and again in cruise.',
        'Before shutdown, the FTM says to cool CHT to at least 150 °C if possible by reducing slowly to 800–1000 RPM.',
      ],
      sources: [G('6.4', 'Cylinder Head Temperature'), F2('2.8', 'After Takeoff and Cruise Checklists'), F2('2.10', 'Engine Shutdown Notes')],
    },
    {
      title: 'A discrepancy to know',
      paras: [
        'The GTM operating table gives a maximum CHT of 245 °C. Another operator’s study notes say 270 °C. Use the GTM figure for this course and ask your instructor which one applies to your airplane.',
      ],
      sources: [G('6.8', 'Operating Limitations'), NT('3')],
    },
  ],
  'eng-12': [
    {
      title: 'Why the order matters',
      paras: [
        'Manifold pressure is the load on the engine and RPM is its speed. High manifold pressure at low RPM means high pressure inside each cylinder. So when adding power, first raise the RPM with the propeller, then the manifold pressure with the throttle. When reducing, bring the throttle back first, then the propeller.',
        'The mixture goes first when adding power (rich before more power) and last when reducing. The FTM adds: make power changes smoothly. Sudden changes can exceed the governor’s ability to hold RPM within limits.',
      ],
      sources: [G('6.6', 'Power Changes'), F2('2.8', 'Power Settings')],
    },
  ],
  'eng-13': [
    {
      title: 'In practice',
      paras: [
        'In normal operations the FTM uses 42 in. for every takeoff unless more is needed. The 42 in. mark on the manifold pressure gauge is where a green radial meets a yellow radial. At high density altitude the throttle will sit further forward to get it.',
        '48 in. is for when performance demands it, including an engine failure on takeoff. The FTM warns that more than 48 in. is an overboost, and calls the use of firewall power not recommended unless ground contact is a factor.',
      ],
      sources: [G('6.6', 'Takeoff Power'), F1('1.5', 'Takeoff'), F3('3.3', 'Single Engine Go-around'), F1('1.33', 'Powerplant Failure During Takeoff')],
    },
  ],
  'eng-14': [
    {
      title: 'The power table you will fly',
      paras: [
        'The FTM gives these settings in manifold pressure (in.), RPM and horsepower:',
        'Takeoff: 48 in., 2700 RPM, 1200 BHP. Alternate takeoff: 42 in., 2700 RPM, 1100 BHP. METO: 42 in., 2550 RPM, 1050 BHP. Climb: 36 in., 2350 RPM, 800 BHP. Cruise/climb: 31 in., 2050 RPM, 600 BHP.',
        'After takeoff in VMC with both engines, set METO at 100 KIAS, climb power at 400 ft above field elevation, and cruise/climb at 1000 ft.',
      ],
      sources: [G('6.7', 'Limitations'), F2('2.8', 'Power Settings/Reductions After Takeoff'), F1('1.5', 'Takeoff')],
    },
    {
      title: 'A discrepancy to know',
      paras: [
        'The FTM lists climb power as 800 BHP. Another operator’s study notes list 36 in. and 2350 RPM as 850 HP. Use the FTM value for this course and ask your instructor if you see 850 HP elsewhere.',
      ],
      sources: [F2('2.8', 'Power Settings'), NT('2')],
    },
  ],
  'eng-15': [
    {
      title: 'Why a “square” engine',
      paras: [
        'At high RPM and low manifold pressure, the propeller drives the engine instead of the engine driving the propeller. Another operator’s study notes explain that this puts high inertia loads on the master rod bearings. Their rule of thumb: each 100 RPM needs at least 1 inch of manifold pressure, for example 23 in. at 2300 RPM. That is the same idea as the GTM’s square engine on descent.',
      ],
      sources: [G('6.7', 'Limitations'), NT('6'), NT('9')],
    },
  ],
  'eng-16': [
    {
      title: 'How to read it',
      paras: [
        'The table lists each phase with its power, RPM, mixture, CHT limit, cowl flap setting, and oil temperature and pressure. Learn it by flight phase: start and warm-up with cowl flaps open, takeoff in AUTO RICH, then climb.',
        'The run-up checks the same numbers in practice. Fuel pressure should be 15 ± 1 psi, oil pressure and temperature in the green, and CHT 90–220 °C.',
      ],
      sources: [G('6.8', 'Operating Limitations'), F2('2.6', 'Engine Run-up Notes')],
    },
  ],
  'eng-17': [
    {
      title: 'Single-engine power',
      paras: [
        'With one engine out, the table allows METO (42 in., 2550 RPM) continuously in AUTO RICH. The FTM says to use maximum continuous power, 42 in. and 2550 RPM, from 400 ft above field elevation and for later engine-out climbs. Watch CHT on the good engine and use its cowl flaps as needed.',
      ],
      sources: [G('6.8', 'Operating Limitations'), F3('3.3', 'Engine Failure or Fire Notes')],
    },
  ],
  'eng-18': [
    {
      title: 'Why AUTO RICH and COLD first',
      paras: [
        'Setting AUTO RICH and carburetor heat COLD removes two other causes of roughness. If the engine runs rough on one magneto, you then know it is ignition, not mixture or induction ice.',
        'The FTM adds that the normal magneto check is done during the run-up, not in flight at cruise power.',
      ],
      sources: [G('6.6', 'In-flight Magneto Check'), F1('1.7', 'Flight Records')],
    },
  ],
  'eng-19': [
    {
      title: 'What the numbers look like in practice',
      paras: [
        'The FTM run-up and takeoff checks look for 15 ± 1 psi, which is inside the GTM 14–16 psi range. When you check each boost pump before start, fuel pressure should rise to about 14–16 psi.',
        'If fuel pressure is lost but the engine keeps running normally, the FTM says the likely cause is a broken pressure gauge line, which is a fire hazard. Shut the engine down and turn the fuel off.',
      ],
      sources: [G('6.7', 'Limitations'), F2('2.6', 'Engine Run-up Notes'), F1('1.3', 'Pre-flight Inspection'), F3('3.6', 'Fuel Pressure Failure')],
    },
  ],
});
