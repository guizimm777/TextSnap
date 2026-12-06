// Normal and emergency procedures from the generic checklists that accompany the
// GTM (same operator). The checklist PDFs carry no printed page numbers; page
// numbers here are the PDF pages inferred from page breaks in the extracted text.
import type { Chapter } from '../../types';
import { addSource } from '../sources';
import { cov, makeQ, ref } from '../helpers';

const DIR = '/DC-3 Training Materials/';
addSource({ id: 'NCL', title: 'DC-3 Normal Checklist', file: 'NormalChecklist-050221.pdf', dropboxPath: DIR + 'NormalChecklist-050221.pdf', revision: '2-21-05', pageMap: { kind: 'identity' }, notes: 'Pages are not numbered; PDF page inferred from the extracted text.' });
addSource({ id: 'EMER', title: 'DC-3 Memory Items / Quick Reference Procedures', file: 'DC-3-EMER-CHECKIST.pdf', dropboxPath: DIR + 'DC-3-EMER-CHECKIST.pdf', revision: '3-15-00', pageMap: { kind: 'identity' }, notes: 'Pages are not numbered; PDF page inferred from the extracted text.' });

const N = ref('NCL');
const E = ref('EMER');
const V = 'gtm-r1830';
const ROLES = 'C = Captain, F = First Officer, PF = pilot flying, PNF = pilot not flying, C&F = both.';

export const normalChapter: Chapter = {
  id: 'normal',
  number: 0,
  title: 'Normal procedures',
  summary: 'The normal checklist flow from before start to termination, with the values it checks.',
  sourceDocs: ['NCL'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'np-start',
      title: 'Before start and engine start',
      pages: [
        {
          type: 'teach', id: 'np-1', title: 'How the checklist is laid out',
          body: [`Each line names who does it. ${ROLES}`, 'Below are the items that carry values or that link to the systems chapters. Always fly from the full checklist for your airplane.'],
          sources: [N('1', 'Before Start')],
        },
        {
          type: 'teach', id: 'np-2', title: 'Before start: values to check',
          body: ['Some Before Start items with values or set positions:'],
          facts: [
            { item: 'Hydraulic pressure', value: 'Checked, 500–1000 PSI', source: N('1', 'Before Start') },
            { item: 'Anti-collision light', value: 'ON', source: N('1', 'Before Start') },
            { item: 'Fuel boost pumps', value: 'Checked / OFF', source: N('1', 'Before Start') },
            { item: 'Propellers', value: 'FORWARD', source: N('1', 'Before Start') },
            { item: 'Mixtures', value: 'IDLE CUTOFF', source: N('1', 'Before Start') },
            { item: 'Firewall shutoffs', value: 'OPEN', source: N('1', 'Before Start') },
            { item: 'Carburetor heat', value: 'COLD', source: N('1', 'Before Start') },
            { item: 'Static source selectors', value: 'NORMAL', source: N('1', 'Before Start') },
            { item: 'Fuel selectors', value: 'MAIN TANKS', source: N('1', 'Before Start') },
            { item: 'Trims', value: '3 checked / 0', source: N('1', 'Before Start') },
            { item: 'Cowl flaps', value: 'OPEN & OFF', source: N('1', 'Before Start') },
            { item: 'Flap and gear handles', value: 'NEUTRAL; gear latch LATCHED', source: N('1', 'Before Start') },
          ],
          sources: [N('1', 'Before Start')],
        },
        {
          type: 'teach', id: 'np-3', title: 'After the paperwork',
          body: ['Both pilots record takeoff weight, % MAC, the elevator trim setting (from the trim table) and the ambient manifold pressure reading (used later in the run-up).'],
          sources: [N('1', 'After Paperwork Complete'), { doc: 'GTM-18', page: '18.5', figure: 'Elevator Trim Table' }],
        },
        {
          type: 'teach', id: 'np-4', title: 'Starting: right engine first',
          body: ['The RIGHT engine is started first. With a fire guard posted and the engine clear:'],
          bullets: [
            'Battery master ON; right boost pump ON',
            'Right starter ENGAGED; count 9 to 12 propeller blades',
            'Mixture AUTO RICH; magnetos BOTH',
            'Throttle ADVANCE SLIGHTLY; primer AS REQUIRED',
            'Starter OFF once running',
          ],
          sources: [N('1', 'Right Engine Start')],
        },
        {
          type: 'teach', id: 'np-5', title: 'After start checks',
          body: ['After each start: oil pressure first (both pilots), then boost pump and primer OFF, fuel pressure checked.'],
          facts: [
            { item: 'Idle RPM', value: '500–800', source: N('1', 'After Start') },
            { item: 'Then set', value: '950–1050 RPM', source: N('1', 'After Start') },
            { item: 'Oil temperature', value: '70–90 °C', source: N('1', 'After Start') },
            { item: 'Main bus voltage (battery switch OFF)', value: '25 V (+1 / −0)', source: N('1', 'After Start') },
          ],
          review: 'The checklist reads “25 volts (+1/−0)” with the battery switch off, but GTM 2.3 gives normal generator voltage as 27.7 ± 0.1 V. The intent of the 25 V check (and whether 70–90 °C oil temperature is a target or a range to wait for) should be confirmed.',
          sources: [N('1', 'After Start'), { doc: 'GTM-02', page: '2.3', section: 'Limitations' }],
        },
        {
          type: 'teach', id: 'np-6', title: 'Checking each generator',
          body: [
            'After the right start, the battery is switched OFF briefly to read the right generator alone on the main bus, then back ON.',
            'After the left start, the battery switch and the RIGHT generator switch go OFF, so the left generator alone supplies the bus; then both go back ON. Inverters ON, then the hydraulic pump, vacuum and cowl flap (OPEN & OFF) of each engine are checked. Avionics master ON last.',
          ],
          sources: [N('1', 'After Start')],
        },
        { type: 'check', id: 'np-start-check', title: 'Check: before start and start', questionIds: ['NP-001', 'NP-002', 'NP-003', 'NP-004', 'NP-005'] },
      ],
    },
    {
      id: 'np-runup',
      title: 'Taxi, run-up and takeoff',
      pages: [
        {
          type: 'teach', id: 'np-7', title: 'Taxi',
          body: ['Captain checks the brakes. First Officer runs the flaps UP, checks the indicator at 0, and returns the flap handle to NEUTRAL. Both set and cross-check altimeters and flight/nav instruments, and check the flight controls tops and bottoms.'],
          sources: [N('2', 'Taxi')],
        },
        {
          type: 'teach', id: 'np-8', title: 'Engine run-up',
          body: ['The Captain runs up:'],
          bullets: [
            'Both engines 1700 RPM; exercise the propellers twice',
            'Feather check, left then right; exercise the propellers',
            'Throttles to 1000 RPM',
            'Each engine in turn: throttle up to the ambient manifold pressure, magneto check, power check at 2300 RPM, then idle',
            'Engine instruments checked',
          ],
          sources: [N('2', 'Engine Run Up'), { doc: 'GTM-06', page: '6.8', section: 'Engine Operating Limitations' }],
        },
        {
          type: 'teach', id: 'np-9', title: 'Before takeoff and final items',
          body: ['Before takeoff: propellers FORWARD, mixtures AUTO RICH, pitot heat ON, annunciator and warning lights checked, flaps 0, trims 0-0-0.'],
          bullets: ['Final items: exterior lights SET', 'Fuel boost pumps ON', 'Transponder SET', 'Cowl flaps TRAIL', 'Tail wheel LOCKED'],
          review: 'Before Takeoff sets the trims to “0, 0, 0”, while the paperwork records an elevator trim setting from the % MAC table. Confirm when the computed elevator trim is applied.',
          sources: [N('2', 'Before Takeoff'), N('2', 'Final Items')],
        },
        {
          type: 'teach', id: 'np-10', title: 'After takeoff and cruise',
          body: [
            'After takeoff (PNF): gear UP, handle NEUTRAL, gear pressure 0; flaps UP, handle NEUTRAL; boost pumps OFF; climb power SET; CHTs checked; cowl flaps TRAIL.',
            'Cruise: cruise power SET; fuel selectors as required; cowl flaps CLOSED & OFF; mixtures AUTO LEAN.',
          ],
          sources: [N('2', 'After Takeoff'), N('2', 'Cruise'), { doc: 'GTM-19', page: '19.2', section: 'Cruise Power' }],
        },
        { type: 'check', id: 'np-run-check', title: 'Check: taxi to cruise', questionIds: ['NP-006', 'NP-007', 'NP-008', 'NP-009'] },
      ],
    },
    {
      id: 'np-landing',
      title: 'Descent, landing and shutdown',
      pages: [
        {
          type: 'teach', id: 'np-11', title: 'Descent and approach',
          body: [
            'Descent: shoulder harnesses ON, directional gyros SET, tail wheel LOCKED, altimeters and airspeed bugs set.',
            'Approach: mixtures AUTO RICH, hydraulic quantity and pressure checked, heater OFF, fuel selectors MAIN TANKS, approach briefing.',
          ],
          sources: [N('2', 'Descent'), N('2', 'Approach')],
        },
        {
          type: 'teach', id: 'np-12', title: 'Before landing',
          body: ['Both pilots confirm the landing gear: DOWN & LATCHED, handle NEUTRAL, pressure UP, green light. Final items: boost pumps ON, flaps SET, propellers FORWARD.'],
          sources: [N('2', 'Before Landing')],
        },
        {
          type: 'teach', id: 'np-13', title: 'After landing and clearing the runway',
          body: [
            'After landing or touch-and-go: elevator trim 0, flap handle UP, tail wheel as required.',
            'After clearing: boost pumps OFF, pitot heat OFF, inverters OFF, cowl flaps OPEN & OFF, transponder STBY, flap handle NEUTRAL, carburetor heat COLD.',
          ],
          sources: [N('3', 'After Landing / Touch & Go'), N('3', 'After Clearing')],
        },
        {
          type: 'teach', id: 'np-14', title: 'Shutdown and termination',
          body: [
            'Shutdown: mixtures IDLE CUT OFF; all rotation stopped; ignition and ignition master OFF; anti-collision OFF; battery OFF; cowl flaps OPEN/OFF; gear handle DOWN; flap handle UP.',
            'Termination: fuel selectors OFF, gear pins and control locks INSTALLED, chocks in, carburetor heat HOT and LOCKED, generator and instrument switches OFF, tail wheel LOCKED.',
          ],
          sources: [N('3', 'Shutdown'), N('3', 'Termination')],
        },
        { type: 'check', id: 'np-land-check', title: 'Chapter check: normal procedures', questionIds: ['NP-010', 'NP-011', 'NP-012'] },
      ],
    },
  ],
};

export const emergencyChapter: Chapter = {
  id: 'emergency',
  number: 0,
  title: 'Emergency procedures',
  summary: 'Memory items and quick reference procedures: fires, engine failures, overspeed, restart, smoke, descent, hydraulic loss and emergency braking.',
  sourceDocs: ['EMER'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'ep-ground',
      title: 'On the ground and on takeoff',
      pages: [
        {
          type: 'teach', id: 'ep-1', title: 'Engine fire during start',
          body: [`${ROLES}`],
          bullets: [
            'F: starter — CONTINUE START',
            'C: primer — RELEASE',
            'C: mixture (affected engine) — ICO',
            'F: fuel boost pump — OFF',
            'C&F: instruments (affected engine) — MONITOR',
            'If fire continues: C throttle CLOSED, starter RELEASE, cowl flaps CLOSED; F engine fire bottle SELECT affected engine, T-handle PULL',
            'If fire still continues: EVACUATE',
          ],
          sources: [E('1', 'Engine Fire During Start')],
        },
        {
          type: 'teach', id: 'ep-2', title: 'Evacuation',
          body: ['First Officer: throttles CLOSED, mixtures ICO, ignition switches and ignition master OFF, boost pumps OFF, fuel tank selectors OFF, firewall shutoffs OFF, battery OFF. Both: EVACUATE.'],
          sources: [E('1', 'Evacuation')],
        },
        {
          type: 'teach', id: 'ep-3', title: 'Landing gear fire and aborted takeoff',
          body: [
            'Landing gear fire: turn into wind; call the tower; shut down the engine on the side NOT affected; increase power on the remaining engine (minimum 2000 RPM); shut it down when fire equipment is in position.',
            'Aborted takeoff (PF): throttles CLOSED, maintain directional control, brakes APPLY. F: advise ATC and passengers.',
          ],
          sources: [E('1', 'Landing Gear Fire'), E('1', 'Aborted Takeoff')],
        },
        {
          type: 'teach', id: 'ep-4', title: 'Engine fire or failure on takeoff',
          body: ['PF memory items:'],
          bullets: [
            'Mixtures AUTO RICH; props FULL FORWARD; throttles 48 in.',
            'Call GEAR UP, then FLAPS UP',
            'Affected engine: IDENTIFY, VERIFY, FEATHER',
            'Call CHECK FOR FIRE',
            'If fire (PNF): mixture ICO, cowl flaps CLOSED, firewall shutoff OFF, fire bottle SELECT, T-handle PULL',
            'Then the cleanup items',
          ],
          sources: [E('1', 'Engine Fire or Failure During Takeoff / Initial Climb')],
        },
        {
          type: 'teach', id: 'ep-5', title: 'Cleanup items after a shutdown',
          body: ['The same cleanup list follows each engine shutdown procedure (PNF, affected engine unless noted):'],
          bullets: [
            'Ignition switch OFF; generator OFF; boost pump OFF',
            'Cowl flaps CLOSED / OFF (operative engine: as required)',
            'Fuel tank selector OFF; firewall shutoff CKD/OFF',
            'Both: maintain fuel balance; monitor CHT and oil temperature of the operative engine',
          ],
          sources: [E('1', 'Cleanup Items'), E('2', 'Cleanup Items')],
        },
        {
          type: 'teach', id: 'ep-6', title: 'Propeller overspeed on takeoff',
          body: ['PNF: reduce throttle and prop control (affected engine). PF: fly V2. PNF: flaps UP, gear UP, control RPM with the feather button. If the prop is uncontrollable: FEATHER and mixture ICO, then cleanup (adding prop control FULL AFT and throttle CLOSED).'],
          sources: [E('1', 'Propeller Overspeed During Takeoff')],
        },
        { type: 'check', id: 'ep-ground-check', title: 'Check: ground and takeoff emergencies', questionIds: ['EP-001', 'EP-002', 'EP-003', 'EP-004', 'EP-005', 'EP-006'] },
      ],
    },
    {
      id: 'ep-flight',
      title: 'In flight',
      pages: [
        {
          type: 'teach', id: 'ep-7', title: 'Engine fire, failure or shutdown en route',
          body: ['PF: mixtures AUTO RICH, props FULL FORWARD, throttles as required, flaps and gear UP; IDENTIFY, VERIFY, FEATHER; mixture (affected) ICO. If fire: cowl flaps CLOSED, firewall shutoff OFF, fire bottle SELECT, T-handle PULL. Then cleanup.'],
          sources: [E('2', 'Engine Fire / Failure / Shutdown — Enroute')],
        },
        {
          type: 'teach', id: 'ep-8', title: 'Propeller overspeed en route',
          body: ['PF: reduce airspeed, reduce throttle and prop control on the affected engine; both monitor. If the overspeed continues: FEATHER, mixture ICO, then cleanup.'],
          sources: [E('2', 'Propeller Overspeed — Enroute')],
        },
        {
          type: 'teach', id: 'ep-9', title: 'Restart and unfeathering in flight',
          body: ['Before restoring cruise power, try to reach normal temperatures and pressures, unless a greater emergency exists.'],
          bullets: [
            'Airspeed MAX 130 KIAS',
            'Fuel tank selector MAIN; firewall shutoff LOCKED / ON',
            'Prop control FULL AFT; throttle as required',
            'Starter ENGAGE (11 blades), then RELEASE; ignition BOTH',
            'Feather button: operate to 800 RPM',
            'Mixture AUTO RICH; monitor oil pressure; throttle 18 in.',
            'Monitor CHT and oil temp, cowl flaps as required, generator ON',
          ],
          sources: [E('2', 'Engine Re-start / Unfeathering — In Flight')],
        },
        {
          type: 'teach', id: 'ep-10', title: 'Electrical smoke or fire',
          body: [
            'Land as soon as possible. PNF: generator switches OFF, battery OFF.',
            'After the fire is out: all electrical switches and avionics master OFF; battery to BATTERY; left then right generator ON; electrical switches ON one at a time; avionics master ON.',
          ],
          sources: [E('2', 'Electrical Smoke or Fire')],
        },
        {
          type: 'teach', id: 'ep-11', title: 'Cabin smoke, smoke evacuation and heater fire',
          body: [
            'Cabin smoke or fire: land as soon as possible; cockpit/cabin door CLOSED; ram air valve as required; cockpit heat and cabin air temperature COLD; attempt to extinguish.',
            'Smoke evacuation: ram air valve CLOSED; heat controls COLD; aft emergency exit window and cabin door as required; F/O sliding window OPEN.',
            'Heater fire: main heater switch OFF, ram air valve CLOSE, CO₂ DISCHARGE.',
          ],
          sources: [E('2', 'Cabin Smoke or Fire'), E('2', 'Smoke Evacuation'), E('2', 'Heater Fire')],
        },
        {
          type: 'teach', id: 'ep-12', title: 'Emergency descent and single-engine go-around',
          body: [
            'Emergency descent: throttles CLOSED, airspeed as required, notify ATC, squawk 7700, gear and flaps as required.',
            'Single-engine go-around: prop FULL FORWARD, throttle 48 in., airspeed V2, flaps UP, gear UP.',
          ],
          sources: [E('2', 'Emergency Descent'), E('2', 'Single Engine Go-Around')],
        },
        {
          type: 'teach', id: 'ep-13', title: 'Hydraulic loss and emergency braking',
          body: [
            'Hydraulic pressure or fluid loss: gear and flap handles NEUTRAL, cowl flaps OFF (continued in the operating manual).',
            'Emergency braking, hydraulic pressure below 675 psi: gear and flap handles NEUTRAL, Captain depresses the brake pedals, First Officer works the hand pump.',
          ],
          sources: [E('2', 'Hydraulic Pressure / Fluid Loss'), E('2', 'Emergency Braking')],
        },
        { type: 'check', id: 'ep-flight-check', title: 'Chapter check: emergency procedures', questionIds: ['EP-007', 'EP-008', 'EP-009', 'EP-010', 'EP-011', 'EP-012'] },
      ],
    },
  ],
};

const qn = makeQ('normal', V);
const qe = makeQ('emergency', V);

export const procedureQuestions = [
  qn('NP-001', 'Check hydraulic pressure before start', 'limit', 'On the Before Start checklist, what hydraulic system pressure is expected?',
    ['500–1000 PSI', '675 PSI minimum', '0 PSI', '1500–2000 PSI'], 0, 'Normal Checklist, Before Start: hydraulic pressure CHECKED (500–1000 PSI).', N('1', 'Before Start')),
  qn('NP-002', 'Know the starting order', 'mc', 'Which engine does the Normal Checklist start first?',
    ['Right engine', 'Left engine', 'Either; alternate each day', 'Both together'], 0, 'Normal Checklist: Right Engine Start comes before Left Engine Start.', N('1', 'Right Engine Start')),
  qn('NP-003', 'Count blades on start', 'mc', 'After engaging the starter, how many propeller blades are counted before the mixture goes to AUTO RICH and mags BOTH?',
    ['9 to 12 blades', '3 to 6 blades', '11 blades exactly', '20 blades'], 0, 'Normal Checklist: propeller 9-to-12 blades, then mixture AUTO RICH and magnetos BOTH.', N('1', 'Right Engine Start')),
  qn('NP-004', 'First check after start', 'indication', 'What is the first item checked after an engine starts?',
    ['Oil pressure', 'Fuel pressure', 'Generator voltage', 'Hydraulic pressure'], 0, 'Normal Checklist, After Start: C&F oil pressure CHECKED is the first item.', N('1', 'After Start')),
  qn('NP-005', 'Isolate the left generator', 'flow', 'After the left start, why are the battery switch and the RIGHT generator switch turned OFF briefly?',
    ['To read the bus voltage supplied by the left generator alone', 'To reset the reverse current relays', 'To shed load for the inverters', 'To check the batteries'], 0,
    'Normal Checklist, After Start (left): battery OFF, right generator OFF, main bus voltage checked, then both back ON.', N('1', 'After Start')),
  qn('NP-006', 'Run-up power check', 'limit', 'In the run-up, at what RPM is each engine power-checked?',
    ['2300 RPM', '1700 RPM', '2050 RPM', '2700 RPM'], 0, 'Normal Checklist, Engine Run Up: power check (2300 RPM). Propellers are exercised and feathering checked at 1700 RPM.', N('2', 'Engine Run Up')),
  qn('NP-007', 'Set cowl flaps for takeoff', 'mc', 'In the takeoff final items, where are the cowl flaps set?',
    ['TRAIL', 'OPEN & OFF', 'CLOSED', 'As required by CHT'], 0, 'Normal Checklist, Final Items (before takeoff): cowl flaps TRAIL; tail wheel LOCKED; boost pumps ON.', N('2', 'Final Items')),
  qn('NP-008', 'After takeoff gear indications', 'indication', 'After the gear is raised, what does the PNF confirm?',
    ['Gear UP, handle NEUTRAL, pressure 0', 'Gear UP, handle UP, pressure UP', 'Gear UP, green light out, handle DOWN', 'Gear UP, latch LATCHED'], 0, 'Normal Checklist, After Takeoff: landing gear UP, handle NEUTRAL, pressure 0.', N('2', 'After Takeoff')),
  qn('NP-009', 'Configure for cruise', 'mc', 'Which pair belongs to the Cruise checklist?',
    ['Cowl flaps CLOSED & OFF; mixtures AUTO LEAN', 'Cowl flaps TRAIL; mixtures AUTO RICH', 'Boost pumps ON; props FORWARD', 'Tail wheel LOCKED; pitot heat OFF'], 0, 'Normal Checklist, Cruise: cowl flaps CLOSED & OFF; mixtures AUTO LEAN.', N('2', 'Cruise')),
  qn('NP-010', 'Confirm the gear before landing', 'indication', 'Before landing, what four things confirm the gear?',
    ['Down & latched, handle NEUTRAL, pressure UP, green light', 'Down, handle DOWN, pressure 0, amber light out', 'Down, latch open, pressure UP, horn silent', 'Down, handle UP, pressure UP, red light'], 0,
    'Normal Checklist, Before Landing: DOWN & LATCHED, handle NEUTRAL, pressure UP, green light.', N('2', 'Before Landing')),
  qn('NP-011', 'Clean up after landing', 'mc', 'Which item is on the After Clearing checklist?',
    ['Cowl flaps OPEN & OFF', 'Gear handle DOWN', 'Carburetor heat HOT', 'Fuel selectors OFF'], 0, 'Normal Checklist, After Clearing: cowl flaps OPEN & OFF (gear handle DOWN is Shutdown; carb heat HOT and selectors OFF are Termination).', N('3', 'After Clearing')),
  qn('NP-012', 'Shut down correctly', 'mc', 'At shutdown, where do the gear and flap handles go?',
    ['Gear handle DOWN; flap handle UP', 'Both NEUTRAL', 'Gear handle NEUTRAL; flap handle DOWN', 'Both DOWN'], 0, 'Normal Checklist, Shutdown: landing gear handle DOWN; flap handle UP.', N('3', 'Shutdown')),
  qe('EP-001', 'Fight a fire during start', 'scenario', 'An engine catches fire during start. What does the First Officer call for the starter?',
    ['CONTINUE START', 'RELEASE immediately', 'Re-engage after 30 seconds', 'Starter has no part in the procedure'], 0, 'Engine Fire During Start: F starter CONTINUE START; C primer RELEASE, mixture ICO.', E('1', 'Engine Fire During Start')),
  qe('EP-002', 'Escalate a start fire', 'flow', 'The start fire continues after the first items. What comes next?',
    ['Throttle CLOSED, starter RELEASE, cowl flaps CLOSED, fire bottle SELECT and T-handle PULL', 'Evacuate at once', 'Restart the engine with full throttle', 'Open the cowl flaps to cool the fire'], 0, 'Engine Fire During Start: if fire continues, throttle CLOSED, starter RELEASE, cowl flaps CLOSED, select bottle, pull T-handle; if it still continues, evacuate.', E('1', 'Engine Fire During Start')),
  qe('EP-003', 'Handle a landing gear fire', 'scenario', 'A brake fire on the left gear after landing. Which engine is shut down first?',
    ['The right engine (the side NOT affected)', 'The left engine', 'Both at once', 'Neither until fire equipment arrives'], 0, 'Landing Gear Fire: shut down the engine on the side not affected; keep at least 2000 RPM on the remaining engine until fire equipment is in position.', E('1', 'Landing Gear Fire')),
  qe('EP-004', 'Engine failure on takeoff', 'flow', 'An engine fails in the initial climb. What are the PF’s first power settings?',
    ['Mixtures AUTO RICH, props FULL FORWARD, throttles 48 in.', 'Mixtures ICO, props FULL AFT, throttles idle', 'Throttles 42 in., props 2550, mixtures AUTO LEAN', 'Throttles CLOSED, brakes APPLY'], 0, 'Engine Fire or Failure During Takeoff: mixtures AUTO RICH, props FULL FORWARD, throttles 48 IMP, then gear up, flaps up, identify, verify, feather.', E('1', 'Engine Fire or Failure During Takeoff / Initial Climb')),
  qe('EP-005', 'Sequence identify-verify-feather', 'flow', 'After GEAR UP and FLAPS UP, what is the order for the failed engine?',
    ['Identify, verify, feather', 'Feather, identify, verify', 'Verify, feather, identify', 'Feather, then check for fire, then identify'], 0, 'EMER checklist: affected engine IDENTIFY, VERIFY, FEATHER, then call CHECK FOR FIRE.', E('1', 'Engine Fire or Failure During Takeoff / Initial Climb')),
  qe('EP-006', 'Control a takeoff overspeed', 'scenario', 'Prop overspeed on takeoff; the prop does not respond to its control. How is RPM controlled before deciding to feather?',
    ['With the feather button', 'With the mixture control', 'By opening the cowl flaps', 'By extending the flaps'], 0, 'Propeller Overspeed During Takeoff: RPM — control with feather button; if uncontrollable, feather and mixture ICO.', E('1', 'Propeller Overspeed During Takeoff')),
  qe('EP-007', 'Restart limits', 'limit', 'What is the maximum airspeed for an in-flight restart / unfeathering?',
    ['130 KIAS', '99 KIAS', '148 KIAS', '120 KIAS'], 0, 'Engine Re-start / Unfeathering: airspeed MAX 130 KIAS.', E('2', 'Engine Re-start / Unfeathering — In Flight')),
  qe('EP-008', 'Unfeather with the button', 'flow', 'During an in-flight restart, the feather button is operated until about what RPM?',
    ['800 RPM', '500 RPM', '1700 RPM', '2050 RPM'], 0, 'Restart: starter engage (11 blades), ignition BOTH, prop feather button OPERATE TO 800 RPM, mixture AUTO RICH, throttle 18 IMP.', E('2', 'Engine Re-start / Unfeathering — In Flight')),
  qe('EP-009', 'Restore power after electrical fire', 'flow', 'After an electrical fire is out, in what order is power restored?',
    ['Battery to BATTERY, left then right generator ON, switches one at a time, avionics master last', 'All switches ON together', 'Avionics master first, then generators', 'Generators stay OFF until landing'], 0, 'Electrical Smoke or Fire: after fire is out, switches and avionics OFF, battery BATTERY, L then R generator ON, electrical switches one at a time, avionics master ON.', E('2', 'Electrical Smoke or Fire')),
  qe('EP-010', 'Fight a heater fire', 'mc', 'What are the heater fire items?',
    ['Main heater switch OFF, ram air valve CLOSE, CO₂ DISCHARGE', 'Fire bottle T-handle PULL', 'Cabin blowers ON, open windows', 'Right engine shut down'], 0, 'Heater Fire: main heater switch OFF; ram air valve CLOSE; CO₂ DISCHARGE.', E('2', 'Heater Fire')),
  qe('EP-011', 'Know emergency braking', 'scenario', 'Hydraulic pressure reads 600 psi on landing roll. What does the emergency braking procedure call for?',
    ['Gear and flap handles NEUTRAL; C presses the brakes; F works the hand pump', 'Pull the parking brake', 'Shut down both engines and coast', 'Gear handle DOWN; flap handle UP'], 0, 'Emergency Braking (hydraulic pressure less than 675 psi): gear and flap handles NEUTRAL; C brake pedals DEPRESS; F hand pump ACTUATE.', E('2', 'Emergency Braking')),
  qe('EP-012', 'Single-engine go-around', 'flow', 'What are the single-engine go-around items?',
    ['Prop FULL FORWARD, throttle 48 in., V2, flaps UP, gear UP', 'Throttle 42 in., flaps 1/2, gear DOWN', 'Feather, then climb at VY', 'Prop FULL AFT, throttle 48 in., gear UP'], 0, 'Single Engine Go-Around: PNF prop FULL FORWARD; PF throttle 48 IMP, airspeed V2; PNF flaps UP, gear UP.', E('2', 'Single Engine Go-Around')),
];

const C1 = cov('NCL');
const C2 = cov('EMER');
const PAGE_NOTE = 'Unnumbered pages; PDF page inferred from page breaks in the extracted text.';
export const procedureCoverage = [
  C1('1', 'Before Start; After Paperwork', 'covered', ['np-start'], PAGE_NOTE),
  C1('1', 'Right and left engine start; After Start', 'needs-review', ['np-start'], '25 V bus check vs 27.7 V normal generator voltage (GTM 2.3). ' + PAGE_NOTE),
  C1('2', 'Taxi; Engine Run Up', 'covered', ['np-runup'], PAGE_NOTE),
  C1('2', 'Before Takeoff; Final Items', 'needs-review', ['np-runup'], 'Trims 0-0-0 vs computed elevator trim. ' + PAGE_NOTE),
  C1('2', 'After Takeoff; Cruise; Descent; Approach; Before Landing', 'covered', ['np-runup', 'np-landing'], PAGE_NOTE),
  C1('3', 'After Landing; After Clearing; Shutdown; Termination', 'covered', ['np-landing'], PAGE_NOTE),
  C2('1', 'Engine fire during start; Evacuation; Landing gear fire; Aborted takeoff', 'covered', ['ep-ground'], PAGE_NOTE),
  C2('1', 'Engine fire/failure on takeoff; Prop overspeed on takeoff; cleanup items', 'covered', ['ep-ground'], PAGE_NOTE),
  C2('1', 'Procedures referred to the Pilot’s Handbook ch. 1 (gear malfunctions, hydraulic failure, engine-driven fuel pump failure, broken fuel line, fire control, anti-icing, severe icing)', 'not-covered', [], 'The referenced handbook is not in the source set.'),
  C2('2', 'En route fire/failure; Prop overspeed en route; Restart/unfeathering', 'covered', ['ep-flight'], PAGE_NOTE),
  C2('2', 'Electrical smoke/fire; Cabin smoke/fire; Heater fire; Smoke evacuation', 'covered', ['ep-flight'], PAGE_NOTE),
  C2('2', 'Emergency descent; Single-engine go-around; Hydraulic loss; Emergency braking', 'partial', ['ep-flight'], 'Hydraulic loss is “continued in POM”, which is not in the source set. ' + PAGE_NOTE),
];
