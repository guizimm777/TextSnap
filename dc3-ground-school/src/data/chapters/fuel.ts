import type { Chapter, Question } from '../../types';

const S = (page: string, section?: string, figure?: string) => ({ doc: 'GTM-05', page, section, figure });
const V = 'gtm-r1830';

export const fuelChapter: Chapter = {
  id: 'fuel',
  number: 5,
  title: 'Fuel system',
  summary: 'Tanks, selector valves, pumps, indications, fuel management and limitations.',
  sourceDocs: ['GTM-05'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'fuel-tanks',
      title: 'Fuel tanks',
      pages: [
        {
          type: 'teach',
          id: 'fuel-tanks-1',
          title: 'Four tanks, 822 gallons',
          body: [
            'The DC-3 carries fuel in four tanks: two main tanks of 210 gallons each and two auxiliary tanks of 201 gallons each, 822 gallons in total.',
            'Each main tank normally feeds its own engine, but either engine can run from any tank.',
          ],
          facts: [
            { item: 'Main tank (each)', value: '210 gal', source: S('5.2', 'Fuel Tanks') },
            { item: 'Auxiliary tank (each)', value: '201 gal', source: S('5.2', 'Fuel Tanks') },
            { item: 'Total capacity', value: '822 gal', source: S('5.2', 'Fuel Tanks') },
          ],
          sources: [S('5.2', 'Fuel Tanks')],
        },
        {
          type: 'teach',
          id: 'fuel-tanks-2',
          title: 'Where the tanks are',
          body: [
            'The main tanks sit between the front and center spars. Each auxiliary tank is directly behind its main tank, between the center and rear spars.',
            'Tap a label on the drawing to identify each tank.',
          ],
          figure: {
            kind: 'schematic',
            id: 'fig-fuel-tanks',
            title: 'Tank locations (plan view, left side shown on the left)',
            drawing: 'fuelTanksPlan',
            caveat:
              'Schematic, not to scale. The manual gives the tanks’ position relative to the spars and says the filler necks are between each nacelle and the fuselage; exact tank outlines are not given in the text.',
            hotspots: [
              { id: 'lm', label: 'Left main', x: 30, y: 44, info: 'Left main tank, 210 gal. Between the front and center spars. Normally feeds the left engine.', source: S('5.2', 'Fuel Tanks') },
              { id: 'rm', label: 'Right main', x: 70, y: 44, info: 'Right main tank, 210 gal. Between the front and center spars. Normally feeds the right engine.', source: S('5.2', 'Fuel Tanks') },
              { id: 'la', label: 'Left aux', x: 30, y: 66, info: 'Left auxiliary tank, 201 gal. Directly behind the left main tank, between the center and rear spars.', source: S('5.2', 'Fuel Tanks') },
              { id: 'ra', label: 'Right aux', x: 70, y: 66, info: 'Right auxiliary tank, 201 gal. Directly behind the right main tank, between the center and rear spars.', source: S('5.2', 'Fuel Tanks') },
              { id: 'fs', label: 'Front spar', x: 88, y: 33, info: 'The main tanks are mounted between the front and center spars.', source: S('5.2', 'Fuel Tanks') },
              { id: 'rs', label: 'Rear spar', x: 88, y: 77, info: 'The auxiliary tanks are mounted between the center and rear spars.', source: S('5.2', 'Fuel Tanks') },
            ],
          },
          sources: [S('5.2', 'Fuel Tanks')],
        },
        {
          type: 'teach',
          id: 'fuel-tanks-3',
          title: 'Filling, venting and draining',
          body: ['Each tank is serviced, vented and drained on its own.'],
          bullets: [
            'Refuel through filler necks recessed into the upper wing surface between each nacelle and the fuselage.',
            'Each tank vents to the outside air through a port on the lower wing surface.',
            'Each tank has a sump drain that sticks out through the lower surface of the wing center section.',
            'Each tank holds 5 gallons of unusable fuel: 20 gallons unusable in total.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-fuel-drains', caption: 'Main Tank Drain / Aux Tank Drain (photos)', source: S('5.2', 'Fuel Tanks', 'Main Tank Drain, Aux Tank Drain'), status: 'missing-extract' },
          sources: [S('5.2', 'Fuel Tanks')],
        },
        {
          type: 'teach',
          id: 'fuel-tanks-4',
          title: 'Checking the gauges with the fuel stick',
          body: [
            'A fuel measuring stick is kept in the aft cargo compartment. Use it as the preflight checklist directs, to verify that the tank gauges are accurate.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-fuel-stick', caption: 'Fuel Measuring Stick / Fuel Stick in use (photos)', source: S('5.3', 'Fuel Measuring Stick', 'Fuel Measuring Stick; Fuel Stick in use'), status: 'missing-extract' },
          sources: [S('5.3', 'Fuel Measuring Stick')],
        },
        { type: 'check', id: 'fuel-tanks-check', title: 'Check: fuel tanks', questionIds: ['FUEL-001', 'FUEL-002', 'FUEL-003', 'FUEL-004'] },
      ],
    },
    {
      id: 'fuel-feed',
      title: 'From tank to engine',
      pages: [
        {
          type: 'teach',
          id: 'fuel-feed-1',
          title: 'Fuel selector valves',
          body: [
            'Each engine has its own 5-position selector valve. It connects that engine to either main tank, either auxiliary tank, or OFF.',
            'The selector controls are on each side of the control pedestal.',
          ],
          bullets: ['LH MAIN', 'RH MAIN', 'LH AUX', 'RH AUX', 'OFF'],
          figure: { kind: 'manual-figure', id: 'mf-fuel-selector', caption: 'DC-3 Fuel Tank Selector (diagram) and Fuel Selector Valve (photo)', source: S('5.5', undefined, 'DC-3 Fuel Tank Selector'), status: 'missing-extract' },
          sources: [S('5.2', 'Fuel Selector Valves'), S('5.5', undefined, 'DC-3 Fuel Tank Selector')],
          review: 'Position labels checked against the selector diagram on GTM 5.5 (LH MAIN, RH MAIN, LH AUX, RH AUX, OFF). That diagram also shows long-range tanks and a long-range fuel shutoff handle, which the GTM text never mentions; the course treats them as not installed. Confirm for your aircraft.',
        },
        {
          type: 'teach',
          id: 'fuel-feed-2',
          title: 'Strainer and check valve',
          body: [
            'Each engine’s fuel system has a C-3 type strainer with a drain, on the inboard side of the wheel well. It removes foreign matter and acts as a water trap.',
            'A check valve on the outlet side of the strainer stops pressurized fuel from flowing back to the pump.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-fuel-strainer', caption: 'Right C-3 Fuel Strainer (photo)', source: S('5.2', 'Fuel Strainers', 'Right C-3 Fuel Strainer'), status: 'missing-extract' },
          sources: [S('5.2', 'Fuel Strainers'), S('5.2', 'Check Valve')],
        },
        {
          type: 'teach',
          id: 'fuel-feed-3',
          title: 'Boost pump and engine-driven pump',
          body: [
            'Each engine has an electric, vane-type, single-speed boost pump, switched from the right overhead switch panel.',
            'An engine-driven fuel pump on each engine’s accessory section keeps up the fuel pressure the engine needs. Its bypass lets the boost pump feed the engine for starting, or if the engine-driven pump fails.',
          ],
          sources: [S('5.2', 'Boost Pumps'), S('5.2', 'Engine Driven Fuel Pump')],
        },
        {
          type: 'teach',
          id: 'fuel-feed-4',
          title: 'Vapor return: why takeoff and landing are on the mains',
          body: [
            'A vapor vent return line at the carburetor inlet sends vapor, and a small amount of fuel, back to that engine’s main tank.',
            'That is why you take off and land on the main tanks, and why the main tanks must always have room for the returned fuel.',
          ],
          sources: [S('5.3', 'Carburetor')],
        },
        {
          type: 'teach',
          id: 'fuel-feed-5',
          title: 'Trace the flow',
          body: [
            'Choose a tank for each engine and watch the path light up. Try failing an engine-driven pump, then turning on that engine’s boost pump.',
          ],
          sim: 'fuelFlow',
          sources: [S('5.2'), S('5.3', 'Carburetor'), S('5.6', undefined, 'Fuel System Schematic')],
          narration:
            'Trace the flow. Choose a tank for each engine with its selector and watch the path light up from the tank, through the selector, strainer and pumps, to the carburetor. The vapor return always goes back to that engine’s main tank. Fail an engine-driven pump: fuel pressure is lost unless that engine’s boost pump is on.',
        },
        {
          type: 'teach',
          id: 'fuel-feed-6',
          title: 'Primer',
          body: [
            'A single-pole double-throw switch on the overhead console controls the primer for each engine. It opens a solenoid valve on the inlet side of that carburetor, sending fuel to a primer nozzle in the carburetor blower section.',
            'The primer works only with DC power on the DC bus and fuel pressure from any source, including that engine’s engine-driven pump.',
          ],
          sources: [S('5.3', 'Primer')],
        },
        { type: 'check', id: 'fuel-feed-check', title: 'Check: tank to engine', questionIds: ['FUEL-005', 'FUEL-006', 'FUEL-007', 'FUEL-008', 'FUEL-009', 'FUEL-010', 'FUEL-011'] },
      ],
    },
    {
      id: 'fuel-indications',
      title: 'Fuel indications',
      pages: [
        {
          type: 'teach',
          id: 'fuel-ind-1',
          title: 'Where the fuel controls and indicators are',
          body: ['Tap each label to see what is there. This is a zone map of the cockpit, not a panel drawing.'],
          figure: {
            kind: 'schematic',
            id: 'fig-fuel-cockpit',
            title: 'Fuel controls and indicators by cockpit area',
            drawing: 'cockpitZones',
            caveat:
              'Zone map only. The manual names the panel each item is on, not its exact position. The location of the engine warning light cluster is not stated in the fuel chapter.',
            hotspots: [
              { id: 'sel', label: 'Selector valves', x: 50, y: 78, info: 'Fuel selector valve controls: on each side of the control pedestal.', source: S('5.2', 'Fuel Selector Valves') },
              { id: 'boost', label: 'Boost pump switches', x: 72, y: 12, info: 'Fuel boost pump switches: right overhead switch panel.', source: S('5.2', 'Boost Pumps') },
              { id: 'primer', label: 'Primer switch', x: 50, y: 20, info: 'Primer switch (single-pole, double-throw): overhead console.', source: S('5.3', 'Primer') },
              { id: 'qty', label: 'Quantity gauge', x: 80, y: 50, info: 'Fuel quantity gauge and tank selector knob: First Officer’s instrument panel.', source: S('5.3', 'Fuel Quantity Indicator') },
              { id: 'press', label: 'Fuel pressure gauge', x: 50, y: 50, info: 'Dual fuel pressure gauge: center instrument panel. Shows pressure at each carburetor inlet.', source: S('5.3', 'Fuel Pressure Gauge') },
            ],
          },
          sources: [S('5.2'), S('5.3')],
        },
        {
          type: 'teach',
          id: 'fuel-ind-2',
          title: 'Fuel quantity gauge',
          body: [
            'One gauge shows the quantity, in gallons, of the tank chosen with its selector knob. Turn the knob to check each tank in turn.',
            'Turn the knob clockwise only. The gauge needs DC bus power.',
          ],
          caution: 'Rotate the quantity selector knob clockwise only.',
          figure: { kind: 'manual-figure', id: 'mf-fuel-qty', caption: 'Fuel Quantity Indicator (photo)', source: S('5.3', 'Fuel Quantity Indicator', 'Fuel Quantity Indicator'), status: 'missing-extract' },
          sources: [S('5.3', 'Fuel Quantity Indicator')],
        },
        {
          type: 'teach',
          id: 'fuel-ind-3',
          title: 'Fuel pressure gauge and warning light',
          body: [
            'A dual gauge on the center instrument panel shows the fuel pressure at each engine’s carburetor inlet. Normal is 14–16 psi.',
            'An amber warning light for each engine, in the engine warning light cluster, comes on when that engine’s fuel pressure is below 10 psi. A pressure switch on the gauge line in each nacelle operates it.',
          ],
          facts: [
            { item: 'Normal fuel pressure', value: '14–16 psi', source: S('5.4', 'Limitations') },
            { item: 'Fuel pressure warning light', value: 'below 10 psi (amber)', source: S('5.3', 'Fuel Pressure Warning Light') },
          ],
          figure: { kind: 'manual-figure', id: 'mf-fuel-press', caption: 'Fuel Pressure Gauge; Left Engine Warning Lights (photos)', source: S('5.3', 'Fuel Pressure Gauge', 'Fuel Pressure Gauge'), status: 'missing-extract' },
          sources: [S('5.3', 'Fuel Pressure Gauge'), S('5.3', 'Fuel Pressure Warning Light'), S('5.4', 'Limitations')],
          review: 'Discrepancy: GTM 5.3 and 5.4 give the fuel pressure warning light as 10 psi; the powerplant limitations (GTM 6.7) and the warning systems chapter (GTM 4.2, ≈12 psi, sensed downstream of the pumps) give 12 psi.',
        },
        { type: 'check', id: 'fuel-ind-check', title: 'Check: indications', questionIds: ['FUEL-012', 'FUEL-013', 'FUEL-014', 'FUEL-015'] },
      ],
    },
    {
      id: 'fuel-ops',
      title: 'Fuel management',
      pages: [
        {
          type: 'teach',
          id: 'fuel-ops-1',
          title: 'Loading and minimum fuel for takeoff',
          body: [
            'Keep the auxiliary tanks close to empty unless both main tanks are full. This applies to all operations, including balancing and draining fuel.',
            'Minimum fuel for takeoff is 130 gallons, spread evenly between the left and right main tanks. Taxi and run-up normally use 10 gallons.',
          ],
          facts: [
            { item: 'Minimum fuel for takeoff', value: '130 gal', source: S('5.3', 'Minimum Fuel for Takeoff') },
            { item: 'Normal taxi and run-up', value: '10 gal', source: S('5.3', 'Minimum Fuel for Takeoff') },
          ],
          sources: [S('5.3', 'Fuel Loading'), S('5.3', 'Minimum Fuel for Takeoff')],
        },
        {
          type: 'teach',
          id: 'fuel-ops-2',
          title: 'When to use the boost pumps',
          body: ['Use the boost pumps for:'],
          bullets: ['Starting engines', 'Fluctuating fuel pressure', 'Engine-driven fuel pump failure', 'Takeoff and landing', 'Switching tanks in flight'],
          caution: 'Do not run the boost pumps when a leaking or broken fuel line is known or suspected.',
          sources: [S('5.4', 'Use of Boost Pumps')],
        },
        {
          type: 'teach',
          id: 'fuel-ops-3',
          title: 'Normal fuel sequence',
          body: [
            'Take off and land with each engine on its own main tank.',
            'Once at cruising altitude, if each main tank holds less than 160 gallons, use the auxiliary tanks first, then the mains.',
          ],
          sources: [S('5.4', 'Fuel Usage Procedures')],
        },
        {
          type: 'teach',
          id: 'fuel-ops-4',
          title: 'Who does what',
          body: [
            'Tank selection in flight is a shared job. The Captain works the tank selectors; the First Officer monitors tank quantities.',
            'Whoever notices a tank getting low tells the other pilot, and every tank switch is coordinated between both pilots.',
          ],
          sources: [S('5.4', 'Fuel Usage Procedures')],
        },
        { type: 'check', id: 'fuel-ops-check', title: 'Check: fuel management', questionIds: ['FUEL-016', 'FUEL-017', 'FUEL-018', 'FUEL-019', 'FUEL-020'] },
      ],
    },
    {
      id: 'fuel-abnormal',
      title: 'Abnormal fuel operations',
      pages: [
        {
          type: 'teach',
          id: 'fuel-abn-1',
          title: 'Using all the fuel in a tank (emergency)',
          body: ['If you must use all the fuel in a tank:'],
          bullets: [
            'Mixture control: EMER RICH.',
            'That engine’s fuel boost pump: ON.',
            'Run the engine until fuel pressure fluctuates and a pressure drop is seen.',
            'Tank selector: to a tank that has fuel.',
            'When engine operation is stable, fuel boost pump: OFF.',
            'Mixture control: AUTO RICH.',
          ],
          sim: 'fuelRunDry',
          sources: [S('5.4', 'Emergency Procedure for Using All Fuel in Any Tank')],
          narration:
            'Emergency procedure for using all fuel in any tank. Mixture control to emergency rich. Turn on the respective fuel boost pump. Run the engine until fuel pressure fluctuates and a drop is seen. Switch the tank selector to a tank containing fuel. When engine operation is stable, turn off the boost pump. Mixture control to auto rich. A loss of power will not normally be noticed, but the boost pump may be needed to help fuel flow.',
        },
        {
          type: 'teach',
          id: 'fuel-abn-2',
          title: 'What you will notice',
          body: [
            'When the tank runs dry, a loss of power is not normally noticed. The boost pump may still be needed to help fuel flow.',
            'If the engine-driven pump fails, the boost pump can feed the engine through the engine-driven pump’s bypass.',
          ],
          sources: [S('5.4', 'Emergency Procedure for Using All Fuel in Any Tank'), S('5.2', 'Engine Driven Fuel Pump')],
        },
        {
          type: 'teach',
          id: 'fuel-abn-3',
          title: 'Maximum endurance',
          body: ['To stretch the remaining fuel as long as possible, fly these indicated airspeeds at the lowest possible altitude, gear and flaps up, cowl flaps closed (consistent with adequate cooling), and trimmed. Add speed for turbulence or weather to keep adequate control.'],
          facts: [
            { item: '22,000 lb', value: '80 KIAS', source: S('5.4', 'Maximum Endurance') },
            { item: '24,000 lb', value: '83 KIAS', source: S('5.4', 'Maximum Endurance') },
            { item: '25,200 lb', value: '85 KIAS', source: S('5.4', 'Maximum Endurance') },
          ],
          sources: [S('5.4', 'Maximum Endurance'), { doc: 'GTM-01', page: '1.3', section: 'Maximum Endurance Speed' }],
          review:
            'Discrepancy: GTM 5.4 says “Set power to obtain the desired airspeed”; GTM 1.3 says “Set power to the lowest practical fuel consumption.” The speeds are the same in both.',
        },
        { type: 'check', id: 'fuel-abn-check', title: 'Check: abnormal operations', questionIds: ['FUEL-021', 'FUEL-022', 'FUEL-023'] },
      ],
    },
    {
      id: 'fuel-limits',
      title: 'Fuel limitations',
      pages: [
        {
          type: 'teach',
          id: 'fuel-lim-1',
          title: 'Fuel limitations',
          body: ['Know these numbers and rules from memory.'],
          facts: [
            { item: 'Minimum fuel rating', value: '100 octane', source: S('5.4', 'Limitations') },
            { item: 'Minimum fuel for takeoff', value: '130 gal', source: S('5.4', 'Limitations') },
            { item: 'Unusable fuel', value: '20 gal', source: S('5.4', 'Limitations') },
            { item: 'Normal fuel pressure', value: '14–16 psi', source: S('5.4', 'Limitations') },
            { item: 'Normal boost pump pressure', value: '14–16 psi', source: S('5.4', 'Limitations') },
            { item: 'Fuel pressure warning light', value: '10 psi', source: S('5.4', 'Limitations') },
          ],
          sources: [S('5.4', 'Limitations')],
          review: 'Fuel pressure warning light: 10 psi here (GTM 5.4) but 12 psi in the powerplant limitations (GTM 6.7). The powerplant page also lists a maximum fuel pressure of 17 psi.',
        },
        {
          type: 'teach',
          id: 'fuel-lim-2',
          title: 'Low-quantity tank rules',
          body: [
            'Do not run both engines from any one tank that holds 50 gallons or less.',
            'Do not run an engine from any tank with less than 20 gallons, except in an emergency.',
          ],
          sources: [S('5.4', 'Limitations')],
        },
        { type: 'check', id: 'fuel-lim-check', title: 'Chapter check: fuel system', questionIds: ['FUEL-024', 'FUEL-025', 'FUEL-026', 'FUEL-027', 'FUEL-028'] },
      ],
    },
  ],
};

const q = (
  id: string,
  objective: string,
  type: Question['type'],
  stem: string,
  choices: string[],
  correctIndex: number,
  rationale: string,
  source: Question['source'],
): Question => ({
  id,
  chapter: 'fuel',
  objective,
  variant: V,
  type,
  stem,
  choices: choices.map((text, i) => ({ id: String.fromCharCode(97 + i), text })),
  answer: String.fromCharCode(97 + correctIndex),
  rationale,
  source,
});

export const fuelQuestions: Question[] = [
  q('FUEL-001', 'State tank capacities', 'limit', 'What is the capacity of each main fuel tank?', ['201 gal', '210 gal', '160 gal', '411 gal'], 1, 'Each main tank holds 210 gallons; each auxiliary tank holds 201 gallons.', S('5.2', 'Fuel Tanks')),
  q('FUEL-002', 'State total and unusable fuel', 'limit', 'Total fuel capacity is 822 gallons. How much of it is unusable?', ['5 gal', '10 gal', '20 gal', '50 gal'], 2, 'Each of the four tanks holds 5 gallons of unusable fuel: 20 gallons in total (also listed in the limitations).', S('5.2', 'Fuel Tanks')),
  q('FUEL-003', 'Locate the tanks', 'identify', 'Where are the auxiliary tanks?', ['Outboard of the nacelles in the outer wing panels', 'Between the front and center spars, inboard of the mains', 'Directly behind the main tanks, between the center and rear spars', 'Under the cabin floor'], 2, 'Main tanks are between the front and center spars; each aux tank is directly behind its main tank, between the center and rear spars.', S('5.2', 'Fuel Tanks')),
  q('FUEL-004', 'Describe how tanks are checked', 'mc', 'Where is the fuel measuring stick kept, and what is it for?', ['Cockpit side pocket; to check oil quantity', 'Aft cargo compartment; to verify tank gauge accuracy as the preflight checklist directs', 'Forward cargo compartment; to measure unusable fuel', 'Left wheel well; to check the strainers for water'], 1, 'The measuring stick is in the aft cargo compartment and is used per the preflight checklist to verify gauge accuracy.', S('5.3', 'Fuel Measuring Stick')),
  q('FUEL-005', 'Describe the selector valve', 'mc', 'What can each engine’s fuel selector valve select?', ['Its own main tank or OFF only', 'Either main tank, either auxiliary tank, or OFF', 'Its own main or own auxiliary tank only', 'Main tanks only; aux tanks are transferred'], 1, 'Each engine has a 5-position selector: either main, either aux, or OFF. Any engine can run from any tank.', S('5.2', 'Fuel Selector Valves')),
  q('FUEL-006', 'Locate the selector controls', 'identify', 'Where are the fuel selector valve controls?', ['Right overhead switch panel', 'First Officer’s instrument panel', 'On each side of the control pedestal', 'Center instrument panel'], 2, 'The selector valve controls are on each side of the control pedestal.', S('5.2', 'Fuel Selector Valves')),
  q('FUEL-007', 'Identify the strainer', 'identify', 'What type of fuel strainer does each engine have, and where is it?', ['C-3 type, inboard side of the wheel well', 'Finger screen, in the tank sump', 'C-3 type, on the engine accessory section', 'Cartridge filter, in the cockpit floor'], 0, 'Each engine fuel system has a C-3 type strainer and drain on the inboard side of the wheel well; it also acts as a water trap.', S('5.2', 'Fuel Strainers')),
  q('FUEL-008', 'Explain the check valve', 'flow', 'What does the check valve on the strainer outlet do?', ['Stops fuel siphoning out of the tank vents', 'Stops pressurized fuel from returning to the pump', 'Limits fuel pressure to 16 psi', 'Lets the primer bypass the carburetor'], 1, 'The main engine fuel line has a check valve on the strainer outlet side to prevent pressurized fuel returning to the pump.', S('5.2', 'Check Valve')),
  q('FUEL-009', 'Explain the engine-driven pump bypass', 'scenario', 'In cruise, the left engine-driven fuel pump fails. What lets the engine keep getting fuel?', ['The primer solenoid opens automatically', 'The right engine-driven pump crossfeeds', 'The left boost pump supplies fuel through the engine-driven pump’s bypass', 'Gravity feed from the main tank'], 2, 'The engine-driven pump has a bypass that lets the boost pump supply fuel for operation if the engine-driven pump fails. Engine-driven pump failure is one of the listed uses of the boost pump.', S('5.2', 'Engine Driven Fuel Pump')),
  q('FUEL-010', 'Explain the vapor return', 'flow', 'Why should you take off and land on the main tanks?', ['The auxiliary tanks have no boost pumps to feed the engine', 'The carburetor vapor return sends vapor and some fuel back to the main tank, which needs room for it', 'The auxiliary tanks cannot be selected below a set altitude', 'Only the main tanks have fuel strainers to protect the carburetor'], 1, 'A vapor vent return line at the carburetor inlet returns vapor and a small amount of fuel to the respective main tank, so take off and land on the mains and keep space in them.', S('5.3', 'Carburetor')),
  q('FUEL-011', 'State primer requirements', 'mc', 'What does the primer need in order to work?', ['AC power from the inverter only', 'DC bus power and fuel pressure from any source', 'Boost pump ON and the mixture at EMER RICH', 'Engine-driven pump pressure alone'], 1, 'The primer solenoid needs DC power on the DC bus, and fuel pressure from any source, including the engine-driven pump.', S('5.3', 'Primer')),
  q('FUEL-012', 'Use the quantity gauge', 'indication', 'How should you check each tank’s quantity on the fuel quantity gauge?', ['Turn the selector knob clockwise only, with DC bus power on', 'Turn the knob either way; the gauge needs no power', 'Press to test, then read the four needles', 'Read it on the center panel dual gauge'], 0, 'The single gauge reads the selected tank. It needs DC bus power and the knob should only be turned clockwise.', S('5.3', 'Fuel Quantity Indicator')),
  q('FUEL-013', 'Locate the quantity gauge', 'identify', 'Where are the fuel quantity gauge and its selector knob?', ['Captain’s instrument panel', 'First Officer’s instrument panel', 'Overhead console', 'Control pedestal'], 1, 'The fuel quantity gauge and selector knob are on the First Officer’s instrument panel.', S('5.3', 'Fuel Quantity Indicator')),
  q('FUEL-014', 'Read fuel pressure indications', 'indication', 'Where does the fuel pressure gauge measure pressure?', ['At the tank outlet', 'At the boost pump outlet', 'At the carburetor inlet of each engine', 'At the strainer'], 2, 'The dual gauge on the center panel shows fuel pressure at each engine’s carburetor inlet.', S('5.3', 'Fuel Pressure Gauge')),
  q('FUEL-015', 'Interpret the warning light', 'indication', 'The amber fuel pressure light for the right engine comes on. What does it mean?', ['Right engine fuel pressure is low', 'Right tank is below 20 gal', 'Right boost pump is ON', 'Right fuel pressure is above 16 psi'], 0, 'Each light is worked by a pressure switch on the gauge line in the nacelle and comes on when fuel pressure is low (GTM 5.3: below 10 psi; GTM 6.7 lists 12 psi — see the discrepancy note).', S('5.3', 'Fuel Pressure Warning Light')),
  q('FUEL-016', 'Apply fuel loading rules', 'scenario', 'You are loading fuel for a short flight. Both main tanks are not full. How should the auxiliary tanks be loaded?', ['Fill both aux tanks first', 'Keep the aux tanks to minimal fuel', 'Load the aux tanks evenly with the mains', 'Leave exactly 50 gal in each aux tank'], 1, 'In all operations, including balancing and draining, the aux tanks should hold minimal fuel unless both main tanks are full.', S('5.3', 'Fuel Loading')),
  q('FUEL-017', 'State minimum takeoff fuel', 'limit', 'What is the minimum fuel for takeoff, and how should it be distributed?', ['100 gal, all in one main', '130 gal, evenly between the left and right mains', '130 gal, evenly across all four tanks', '160 gal, evenly between the mains'], 1, 'Minimum takeoff fuel is 130 gallons, evenly distributed between the left and right mains. Taxi and run-up normally use 10 gallons.', S('5.3', 'Minimum Fuel for Takeoff')),
  q('FUEL-018', 'List boost pump uses', 'mc', 'Which of these is NOT a listed use of the boost pumps?', ['Starting engines', 'Switching tanks in flight', 'Takeoff and landing', 'A suspected broken fuel line'], 3, 'Boost pumps are used for starting, pressure fluctuation, engine-driven pump failure, takeoff and landing, and switching tanks. They must NOT be run with a known or suspected leaking or broken fuel line.', S('5.4', 'Use of Boost Pumps')),
  q('FUEL-019', 'Apply the fuel sequence', 'scenario', 'You level off at cruise with 150 gallons in each main tank and fuel in both aux tanks. What is the normal sequence?', ['Stay on the mains until they reach 50 gal', 'Use the auxiliary tanks first, then the mains', 'Run both engines from one aux tank', 'Alternate tanks every 30 minutes'], 1, 'At cruise, when each main has less than 160 gallons, use the aux tanks first, then the mains. Takeoff and landing are on the mains.', S('5.4', 'Fuel Usage Procedures')),
  q('FUEL-020', 'State crew duties', 'mc', 'In flight, who operates the fuel tank selectors?', ['The First Officer', 'The Captain', 'Either pilot, without telling the other', 'The flight engineer'], 1, 'The Captain operates the tank selectors; the First Officer monitors quantities. Tank switching is coordinated between both pilots.', S('5.4', 'Fuel Usage Procedures')),
  q('FUEL-021', 'Run a tank dry (emergency)', 'scenario', 'You must use all the fuel in a tank. After setting the mixture to EMER RICH, what is next?', ['Turn the respective boost pump ON', 'Switch to a full tank', 'Set the mixture to AUTO LEAN', 'Turn off the engine-driven pump'], 0, 'Sequence: mixture EMER RICH; boost pump ON; run until pressure fluctuates and drops; select a tank with fuel; boost OFF once stable; mixture AUTO RICH.', S('5.4', 'Emergency Procedure for Using All Fuel in Any Tank')),
  q('FUEL-022', 'Recognize a dry tank', 'indication', 'Running a tank dry with the boost pump on, what tells you to switch tanks?', ['A large loss of power', 'Fuel pressure fluctuates and drops', 'The quantity gauge needle flickers', 'The fire warning bell'], 1, 'Run the engine until fuel pressure fluctuates and a drop is noted. A loss of power will not normally be noticed.', S('5.4', 'Emergency Procedure for Using All Fuel in Any Tank')),
  q('FUEL-023', 'Use maximum endurance speeds', 'limit', 'At 24,000 lb, what indicated airspeed gives maximum endurance?', ['80 KIAS', '83 KIAS', '85 KIAS', '105 KIAS'], 1, 'Maximum endurance: 80 KIAS at 22,000 lb, 83 KIAS at 24,000 lb, 85 KIAS at 25,200 lb, at the lowest possible altitude.', S('5.4', 'Maximum Endurance')),
  q('FUEL-024', 'State fuel grade', 'limit', 'What is the minimum fuel rating?', ['80 octane', '91 octane', '100 octane', 'Jet A'], 2, 'Minimum fuel rating: 100 octane.', S('5.4', 'Limitations')),
  q('FUEL-025', 'Apply single-tank limit', 'scenario', 'The left main has 45 gallons. May both engines be run from it?', ['Yes, in cruise only', 'Yes, with both boost pumps on', 'No: not both engines on any one tank with 50 gallons or less', 'No: not below 160 gallons'], 2, 'Do not operate both engines on any one tank containing 50 gallons or less.', S('5.4', 'Limitations')),
  q('FUEL-026', 'Apply low-tank limit', 'limit', 'Except in an emergency, an engine must not be run from a tank holding less than…', ['5 gal', '10 gal', '20 gal', '50 gal'], 2, 'Do not operate an engine from any tank containing less than 20 gallons except in an emergency.', S('5.4', 'Limitations')),
  q('FUEL-027', 'State normal pressures', 'limit', 'What are the normal fuel pressure and normal boost pump pressure?', ['Both 14–16 psi', '10 psi and 14–16 psi', 'Both 4–6 psi', '14–16 psi and 20–25 psi'], 0, 'Normal fuel pressure 14–16 psi; normal boost pump pressure 14–16 psi; warning light 10 psi.', S('5.4', 'Limitations')),
  q('FUEL-028', 'Locate boost pump switches', 'identify', 'Where are the fuel boost pump switches?', ['Right overhead switch panel', 'Each side of the control pedestal', 'Center instrument panel', 'Captain’s side console'], 0, 'The boost pumps are controlled by switches on the right overhead switch panel.', S('5.2', 'Boost Pumps')),
];

import type { CoverageItem } from '../../types';
const C = (page: string, topic: string, status: CoverageItem['status'], lessonIds: string[], note?: string): CoverageItem => ({ doc: 'GTM-05', page, topic, status, lessonIds, note });
export const fuelCoverage: CoverageItem[] = [
  C('5.2', 'Fuel tanks', 'covered', ['fuel-tanks']),
  C('5.2', 'Fuel selector valves', 'covered', ['fuel-feed'], 'Position labels checked against the selector diagram on 5.5; photo shown.'),
  C('5.2', 'Fuel strainers', 'covered', ['fuel-feed'], 'Photo shown.'),
  C('5.2', 'Boost pumps', 'covered', ['fuel-feed', 'fuel-ops']),
  C('5.2', 'Check valve', 'covered', ['fuel-feed']),
  C('5.2', 'Engine driven fuel pump', 'covered', ['fuel-feed', 'fuel-abnormal']),
  C('5.3', 'Carburetor (vapor return)', 'covered', ['fuel-feed']),
  C('5.3', 'Primer', 'covered', ['fuel-feed']),
  C('5.3', 'Fuel quantity indicator', 'covered', ['fuel-indications']),
  C('5.3', 'Fuel measuring stick', 'covered', ['fuel-tanks']),
  C('5.3', 'Fuel pressure gauge', 'covered', ['fuel-indications']),
  C('5.3', 'Fuel pressure warning light', 'needs-review', ['fuel-indications'], '10 psi here vs 12 psi on GTM 6.7.'),
  C('5.3', 'Fuel loading', 'covered', ['fuel-ops']),
  C('5.3', 'Minimum fuel for takeoff', 'covered', ['fuel-ops']),
  C('5.4', 'Use of boost pumps', 'covered', ['fuel-ops']),
  C('5.4', 'Fuel usage procedures', 'covered', ['fuel-ops']),
  C('5.4', 'Emergency procedure for using all fuel in any tank', 'covered', ['fuel-abnormal']),
  C('5.4', 'Maximum endurance', 'needs-review', ['fuel-abnormal'], 'Wording differs from GTM 1.3.'),
  C('5.4', 'Limitations', 'covered', ['fuel-limits']),
  C('5.5', 'Fuel tank selector diagram', 'needs-review', ['fuel-feed'], 'Diagram shown. It includes long-range tanks and a long-range shutoff handle not described in the text.'),
  C('5.6', 'Fuel system schematic', 'covered', ['fuel-tanks', 'fuel-feed'], 'Diagram shown; flow also animated as a schematic from the text.'),
];
