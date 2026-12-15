import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-05');
const G1 = ref('GTM-01');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const F3 = ref('FTM-03');
const NT = ref('NOTES');

explain({
  'fuel-tanks-1': [
    {
      title: 'How it works',
      paras: [
        'Think of the fuel system as two independent engine systems that can borrow from each other. Each engine has its own selector, strainer, boost pump and engine-driven pump. Normally the left engine drinks from the left main tank and the right engine from the right main tank. The selectors let either engine draw from any of the four tanks, so fuel can be balanced or a tank emptied when needed.',
        'Each tank keeps 5 gallons it cannot deliver, so 20 of the 822 gallons are unusable. When you plan fuel or read the gauges, work with usable fuel: 802 gallons with all tanks full.',
      ],
      sources: [G('5.2', 'Fuel Tanks'), G('5.4', 'Limitations')],
    },
    {
      title: 'Why the numbers matter',
      paras: [
        'The 20 gallons of unusable fuel are part of the basic empty weight used for weight and balance. The Flight Training Manual says unusable fuel is counted as 5 gallons per tank, which matches the GTM.',
        'A training flight in the FTM starts with the main tanks full and at least 25 gallons in each auxiliary tank, and every takeoff and landing is made on the mains.',
      ],
      sources: [F1('1.14', 'Weight and Balance'), F1('1.2', 'Standard Operating Procedures')],
    },
  ],
  'fuel-tanks-2': [
    {
      title: 'How it works',
      paras: [
        'All four tanks are in the wing center section, between the spars: the mains between the front and center spars, the auxiliaries right behind them between the center and rear spars. None of the fuel is in the outer wing panels or the fuselage.',
        'Because all the fuel sits close to the center of the airplane, burning it changes the balance very little. An operator’s study notes make the same point: there is no zero-fuel-weight limit because all the fuel is in the center of the aircraft.',
      ],
      sources: [G('5.2', 'Fuel Tanks'), NT('2')],
    },
  ],
  'fuel-tanks-3': [
    {
      title: 'On the walkaround',
      paras: [
        'Each tank has its own sump drain under the center section, and each engine has a strainer drain in its wheel well. The preflight inspection sumps every one of them: the FTM exterior inspection lists the left and right main and aux tank sumps and both carburetor fuel strainers. Its standard operating procedures say all fuel tanks and sumps shall be thoroughly sumped before engine start.',
        'Look at what you drain. Water sinks to the bottom of the tank and the strainer, so it comes out first. Keep draining until the sample is clean fuel.',
      ],
      sources: [G('5.2', 'Fuel Tanks'), F1('1.22', 'Exterior Inspection'), F1('1.2', 'Standard Operating Procedures')],
    },
    {
      title: 'Why the vents matter',
      paras: [
        'Each tank breathes through its own vent port under the wing. As fuel is used, air must come in to replace it. A blocked vent can starve the engine even with fuel in the tank, so check the vent ports are clear on the walkaround.',
      ],
      sources: [G('5.2', 'Fuel Tanks')],
      basis: 'background',
    },
  ],
  'fuel-tanks-4': [
    {
      title: 'In practice',
      paras: [
        'The fuel gauge shows only one tank at a time and needs electrical power, so it is easy to misread or to trust too much. Sticking the tanks gives an independent check. The FTM exterior inspection starts each wing with the main and aux fuel quantity checks, before the engine and gear items.',
        'On the Before Start checklist both pilots confirm fuel required against fuel on board. Use the stick reading, not just the gauge, for that number.',
      ],
      sources: [G('5.3', 'Fuel Measuring Stick'), F1('1.22', 'Exterior Inspection'), F2('2.4', 'Before Start Checklist')],
    },
  ],
  'fuel-feed-1': [
    {
      title: 'How it works',
      paras: [
        'The selector is a rotary valve. The pointer you turn on the pedestal connects that engine’s fuel line to one tank, or shuts it off. The left engine selector is on the left side of the pedestal and the right engine selector on the right; on the numbered pedestal photo they are items 15 and 5.',
        'The selector diagram in the GTM spells out the normal rule: takeoff, landing and ground operation on the main tanks, each to its own engine, and if all tanks are full use the mains first. The two booster pump switches on the same diagram are marked “On as required to maintain fuel pressure.”',
      ],
      sources: [G('5.2', 'Fuel Selector Valves'), G('5.5', undefined, 'DC-3 Fuel Tank Selector'), ref('GTM-06')('6.9', undefined, 'Control Pedestal')],
    },
    {
      title: 'In the cockpit',
      paras: [
        'Switching tanks is a crew action. The Captain turns the selector, the First Officer watches quantities, and every switch is called and coordinated. Turn the boost pump on before switching tanks in flight, so a brief interruption of fuel flow during the switch does not cost you the engine.',
        'For shutdown and overnight parking the termination checklist puts both fuel selectors OFF. If an engine keeps running with the mixture in idle cut-off, the FTM says to turn that engine’s fuel selector OFF and write it up.',
      ],
      sources: [G('5.4', 'Fuel Usage Procedures'), G('5.4', 'Use of Boost Pumps'), F2('2.10', 'Engine Shutdown Notes'), F2('2.10', 'Termination Checklist')],
    },
  ],
  'fuel-feed-2': [
    {
      title: 'How it works',
      paras: [
        'Fuel leaves the selector and passes through the C-3 strainer before it reaches the pumps. The strainer is the lowest point in that line, so dirt and water collect in its bowl, and its drain lets you remove them on the preflight.',
        'The check valve after the strainer is a one-way valve. When the boost pump or engine-driven pump is pressurizing the line, fuel cannot be pushed back toward the strainer and tank.',
      ],
      sources: [G('5.2', 'Fuel Strainers'), G('5.2', 'Check Valve')],
    },
    {
      title: 'On the walkaround',
      paras: [
        'The strainer is on the inboard side of each wheel well. The FTM exterior inspection checks the “carburetor fuel strainer” in the wheel well, together with the downlock mechanisms and gear pins.',
      ],
      sources: [G('5.2', 'Fuel Strainers'), F1('1.22', 'Exterior Inspection')],
    },
  ],
  'fuel-feed-3': [
    {
      title: 'How it works',
      paras: [
        'Two pumps can feed each engine. The engine-driven pump does the work in flight. The electric boost pump pushes fuel from the tank side and can feed the engine through a bypass around the engine-driven pump, which is how the engine gets fuel pressure for starting, before the engine-driven pump is turning.',
        'Normal pressure is the same either way: 14–16 psi from the engine-driven pump, and 14–16 psi from a boost pump alone. On the preflight you turn each boost pump on and see about 14–16 psi on that engine’s fuel pressure gauge, then off and see it fall to zero.',
      ],
      sources: [G('5.2', 'Boost Pumps'), G('5.2', 'Engine Driven Fuel Pump'), G('5.4', 'Limitations'), F1('1.3', 'Pre-Flight Inspection'), F2('2.2', 'Interior Inspection')],
    },
    {
      title: 'Why it matters',
      paras: [
        'The boost pump is your backup for the engine-driven pump, so the checklists turn it on whenever losing fuel pressure would hurt most: for start, and in the Before Takeoff and Before Landing final items. It goes off again after takeoff and after clearing the runway.',
        'Do not run a boost pump when you know or suspect a fuel line is leaking or broken: it would pump fuel out of the break. An operator’s study notes add that no fuel pressure on one engine may be a bad gauge, but it may also be a ruptured line and a fire hazard.',
      ],
      sources: [G('5.4', 'Use of Boost Pumps'), F2('2.7', 'Before Takeoff Checklist'), F2('2.9', 'Before Landing'), F2('2.8', 'After Takeoff Checklist'), NT('1')],
    },
  ],
  'fuel-feed-4': [
    {
      title: 'How it works',
      paras: [
        'Fuel can boil into vapor in a hot line. Vapor in the carburetor would make the engine run rough, so the carburetor inlet has a vapor vent that sends vapor, and some fuel with it, back to a tank. On the DC-3 it always goes back to that engine’s main tank, whichever tank the engine is drawing from.',
        'Two consequences follow. A main tank that is completely full has nowhere to put returned fuel. And while an engine runs on an auxiliary tank, its main tank slowly gains fuel.',
      ],
      sources: [G('5.3', 'Carburetor'), G('5.4', 'Fuel Usage Procedures')],
    },
    {
      title: 'Checkride tip',
      paras: [
        'Expect “Why do you take off and land on the mains?” Answer with the vapor return: the returned fuel goes to the main tank, so the mains must feed the engines in the critical phases and must have room for that fuel.',
      ],
      sources: [G('5.3', 'Carburetor')],
    },
  ],
  'fuel-feed-5': [
    {
      title: 'What to look for',
      paras: [
        'Follow the path for one engine: tank, selector, strainer, check valve, boost pump and engine-driven pump, then the carburetor. The two engine systems meet only at the selectors. In the simulator, try putting both engines on one tank; then remember the limitation that both engines may not run from any one tank holding 50 gallons or less.',
      ],
      sources: [G('5.6', undefined, 'Fuel System Diagram'), G('5.4', 'Limitations')],
    },
  ],
  'fuel-feed-6': [
    {
      title: 'In the cockpit',
      paras: [
        'The FTM technique is to avoid priming unless you need it. A warm engine normally starts without prime. On a cold engine, hold the primer for 5 to 8 seconds after start to help it accelerate, repeating as needed. If an engine does not start within 3 to 5 seconds, use the primer; if it still has not started 10 seconds later, go back to idle cut-off and keep turning it with the starter.',
        'Over-priming is dangerous. The FTM says most engine fires during start come from over-priming or poor throttle technique, and warns against “pumping” the throttles. Releasing the primer is the second item of the Engine Fire During Start memory items.',
      ],
      sources: [G('5.3', 'Primer'), F2('2.5', 'Engine Start Sequence'), F1('1.25', 'Powerplant Start'), F1('1.23', 'Powerplant Start')],
    },
    {
      title: 'Why it needs fuel pressure',
      paras: [
        'The primer is only a valve: it lets pressurized fuel spray into the blower section. With no fuel pressure there is nothing to spray, which is why the boost pump is on for start. The valve is electric, so it also needs DC bus power.',
      ],
      sources: [G('5.3', 'Primer'), G('5.4', 'Use of Boost Pumps')],
    },
  ],
  'fuel-ind-1': [
    {
      title: 'Putting it together',
      paras: [
        'Fuel information is split between the two pilots. The quantity gauge and its selector knob are on the First Officer’s panel, which fits the First Officer’s job of monitoring quantities. The dual fuel pressure gauge is on the center panel where both can see it. The amber low fuel pressure lights are in each pilot’s engine warning light cluster.',
      ],
      sources: [G('5.3', 'Fuel Quantity Indicator'), G('5.3', 'Fuel Pressure Gauge'), G('5.4', 'Fuel Usage Procedures'), ref('GTM-04')('4.2', 'General')],
    },
  ],
  'fuel-ind-2': [
    {
      title: 'In practice',
      paras: [
        'Check all four tanks by stepping the knob clockwise through them; the preflight checklist calls it “Fuel quantity (4 tanks) – checked”. Because the gauge is electric, do this while battery power is on, and keep it quick to save the battery for the start.',
      ],
      sources: [G('5.3', 'Fuel Quantity Indicator'), F2('2.2', 'Interior Inspection'), F1('1.3', 'Pre-Flight Inspection')],
    },
  ],
  'fuel-ind-3': [
    {
      title: 'How it works',
      paras: [
        'The gauge reads pressure at the carburetor inlet, the end of the fuel path, so it shows whether fuel is actually reaching the engine. The warning light is worked by a separate pressure switch on the same gauge line, so it can catch a problem even if you are not looking at the gauge.',
        'All the engine warning lights are on before start, when nothing is turning, and the FTM checks them on the interior inspection. They should go out as pressures come up after start, and the FTM says to check they come on again as the engines stop.',
      ],
      sources: [G('5.3', 'Fuel Pressure Warning Light'), F1('1.3', 'Pre-Flight Inspection'), F2('2.10', 'Engine Shutdown Notes')],
    },
    {
      title: 'If fuel pressure drops',
      paras: [
        'A fluctuating or falling fuel pressure is one of the listed reasons to turn the boost pump on. If it comes back with the boost pump, the engine-driven pump is the likely problem and the boost pump can keep feeding the engine through the bypass. Remember the exception: not if a leaking line is suspected.',
        'The emergency checklist and FTM have a Fuel Pressure Failure procedure; it is covered with the emergency procedures.',
      ],
      sources: [G('5.4', 'Use of Boost Pumps'), G('5.2', 'Engine Driven Fuel Pump'), F3('3.6', 'Fuel Pressure Failure')],
    },
  ],
  'fuel-ops-1': [
    {
      title: 'Why the auxiliaries stay low',
      paras: [
        'The rule is about where weight sits: keep the fuel in the mains until they are full, and only then add fuel to the auxiliaries. It applies to fueling, balancing and draining. Combined with the vapor return to the mains, it means you normally start with mains full and auxiliaries holding only what the trip needs.',
        'The FTM training rule follows the same pattern: depart with the mains full and at least 25 gallons in each auxiliary.',
      ],
      sources: [G('5.3', 'Fuel Loading'), F1('1.2', 'Standard Operating Procedures')],
    },
    {
      title: 'Minimum fuel, in plain words',
      paras: [
        '130 gallons is the least you may take off with, split evenly left and right in the mains. Taxi and run-up normally use about 10 gallons, so plan for it. Keep the two limitations in mind too: no tank under 20 gallons may feed an engine except in an emergency, and both engines may not share a tank with 50 gallons or less.',
      ],
      sources: [G('5.3', 'Minimum Fuel for Takeoff'), G('5.4', 'Limitations')],
    },
  ],
  'fuel-ops-2': [
    {
      title: 'The common thread',
      paras: [
        'Every item on the list is a moment when losing fuel pressure would be dangerous or likely: the engine-driven pump is not yet turning at start, takeoff and landing leave no time to troubleshoot, and a tank switch briefly interrupts the flow. The checklists match: boost pumps checked and off before start, on for each start, on in the final items before takeoff and before landing, off after takeoff and after clearing the runway.',
      ],
      sources: [G('5.4', 'Use of Boost Pumps'), F2('2.4', 'Before Start Checklist'), F2('2.7', 'Before Takeoff Checklist'), F2('2.9', 'Before Landing'), F2('2.8', 'After Takeoff Checklist'), F2('2.9', 'After Landing Checklist')],
    },
  ],
  'fuel-ops-3': [
    {
      title: 'Walk through a flight',
      paras: [
        'Start, taxi, take off and climb on the mains, each to its own engine. In cruise, if the mains have dropped below 160 gallons each, switch to the auxiliaries and use them, then go back to the mains. The cruise checklist has “Fuel tank selectors – as required” for this.',
        'Before landing, the Approach checklist puts the fuel selectors back to MAIN TANKS, so you land on the mains whatever you used in cruise.',
      ],
      sources: [G('5.4', 'Fuel Usage Procedures'), F2('2.8', 'Cruise Checklist'), F2('2.8', 'Descent, Approach, and Before Landing Checklists')],
    },
  ],
  'fuel-ops-4': [
    {
      title: 'Why it is split',
      paras: [
        'Splitting the job means one pilot always has an eye on fuel while the other flies or works the selectors. A wrong selection, or forgetting a tank, can stop an engine. Saying each switch out loud gives the other pilot a chance to catch it.',
      ],
      sources: [G('5.4', 'Fuel Usage Procedures'), F1('1.2', 'Crew Coordination')],
    },
  ],
  'fuel-abn-1': [
    {
      title: 'Why each step',
      paras: [
        'EMER RICH and the boost pump protect the engine while the tank runs dry: the boost pump keeps pressure up as long as there is fuel to pick up, and the richer mixture keeps the engine from running lean as the flow becomes uneven. When pressure starts to fluctuate and drop, switch to a tank with fuel at once, then undo the two protective steps after the engine settles.',
      ],
      sources: [G('5.4', 'Emergency Procedure for Using All Fuel in Any Tank')],
      basis: 'background',
    },
  ],
  'fuel-abn-2': [
    {
      title: 'What the instruments show',
      paras: [
        'Watch fuel pressure, not power. The fuel pressure gauge and the amber low pressure light are the first signs a tank is running dry; the GTM says a power loss will not normally be noticed if you switch promptly.',
      ],
      sources: [G('5.4', 'Emergency Procedure for Using All Fuel in Any Tank'), G('5.3', 'Fuel Pressure Warning Light')],
    },
  ],
  'fuel-abn-3': [
    {
      title: 'How it works',
      paras: [
        'Endurance means time aloft, not distance. The listed speeds are slow, between 80 and 85 KIAS depending on weight, and low altitude, gear and flaps up, cowl flaps closed and good trim all cut drag or fuel flow. Speed up as needed in turbulence: control comes first.',
        'These speeds are close to the stall and control speeds (VS1 68, VMC 76 KIAS). Hold them carefully and keep both engines running smoothly.',
      ],
      sources: [G('5.4', 'Maximum Endurance'), G1('1.3', 'Maximum Endurance Speed'), G1('1.4', 'Speeds')],
    },
  ],
  'fuel-lim-1': [
    {
      title: 'How to remember them',
      paras: [
        'Group the limits by what they protect. Pressure: 14–16 psi normal from either pump, warning light below 10 psi. Quantity: 130 gallons minimum for takeoff, 20 gallons unusable. Grade: 100 octane minimum. Then the two tank rules: 50 gallons for both engines on one tank, 20 gallons for any engine.',
        'The FTM run-up and takeoff notes use a tighter target, 15 ± 1 psi, which sits inside the GTM 14–16 psi range.',
      ],
      sources: [G('5.4', 'Limitations'), F2('2.6', 'Engine Run-up Notes'), F2('2.8', 'Normal Takeoff')],
    },
  ],
  'fuel-lim-2': [
    {
      title: 'Why these rules',
      paras: [
        'A low tank is more likely to unport its outlet in turbulence or a turn, and with two engines drawing from it the tank empties twice as fast. Losing both engines to one dry tank is the worst outcome, so the 50-gallon rule keeps the engines on separate tanks when fuel is low. The 20-gallon rule keeps a margin above the 5 gallons that cannot be used.',
      ],
      sources: [G('5.4', 'Limitations'), G('5.2', 'Fuel Tanks')],
      basis: 'background',
    },
  ],
});
