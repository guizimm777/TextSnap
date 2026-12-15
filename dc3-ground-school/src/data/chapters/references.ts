// Other references added after the GTM course was built: a USAF/Navy C-47 flight
// manual, a 1952 airline flight instructor's guide, and a flight-simulator guide.
// None of them is the course's governing source. This chapter shows where they
// agree with the GTM, where they differ, and what the airline guide adds on
// flight technique. Every difference is flagged for the instructor.
import type { Chapter } from '../../types';
import { addSource } from '../sources';
import { cov, makeQ, ref } from '../helpers';

addSource({
  id: 'C47FM', title: 'USAF/Navy C-47 Flight Manual, T.O. 1C-47-1 / NAVAIR 01-40NC-1', file: '69d52b85a1b5e.pdf', revision: '21 Feb 1968, change 4 (Nov 1969)',
  pageMap: { kind: 'printed' },
  notes: 'Military C-47 series manual (not the civil DC-3). Only a text extract of the first 80 pages (Section I and the start of Section II) could be read, so most items are cited by section rather than by page.',
});
addSource({
  id: 'PAA', title: 'Pan American World Airways System, Flight Instructor’s Guide: DC-3A section', file: 'paa-instruct.pdf', revision: '31 Jul 1952 (syllabus 1 Dec 1951)',
  pageMap: { kind: 'identity' },
  notes: 'An airline’s own 1950s training guide (airline-specific equipment, CAR-era rules). Pages are cited by PDF page.',
});
addSource({
  id: 'SIMGUIDE', title: 'Simulator DC-3 operations guide', file: 'DC-3-Operations-Manual.pdf', revision: 'InDesign file, 2022',
  pageMap: { kind: 'identity' },
  notes: 'A guide for a flight-simulator add-on. It is not a source for the real airplane and no course fact is taken from it.',
});

const V = 'refs-other';
const G = (doc: string) => ref(doc);
const P = ref('PAA');
const C = ref('C47FM');
const q = makeQ('refs', V);
const CV = cov('PAA');

const GEN = G('GTM-01'), PWR = G('GTM-06'), OIL = G('GTM-06'), HYD = G('GTM-13'), GEAR = G('GTM-14'), WB = G('GTM-18'), PERF = G('GTM-19'), FC = G('GTM-15'), FUEL = G('GTM-05');

export const referencesChapter: Chapter = {
  id: 'refs',
  number: 0,
  title: 'Other references: where they differ',
  summary: 'A C-47 flight manual, a 1952 airline instructor’s guide and a simulator guide compared with the GTM, plus flight-technique notes for the checkride.',
  sourceDocs: ['C47FM', 'PAA', 'SIMGUIDE'],
  variant: V,
  status: 'partial',
  lessons: [
    {
      id: 'refs-about',
      title: 'The new references',
      pages: [
        {
          type: 'teach', id: 'refs-1', title: 'Three files added to the folder',
          body: [
            'Three more documents were added to the training folder. None replaces the Ground Training Manual (GTM): the course still follows the GTM, and this chapter only shows how the new documents compare with it.',
          ],
          facts: [
            { item: 'C-47 Flight Manual', value: 'USAF/Navy T.O. 1C-47-1, 21 Feb 1968, change 4 (Nov 1969). Military C-47 series (R-1830-92, -90C and -90D engines).', source: C('Title page') },
            { item: 'Flight Instructor’s Guide, DC-3A', value: 'Pan American World Airways, revised 31 Jul 1952. Question set, instrument syllabus, type-rating syllabus and flight technique.', source: P('1') },
            { item: 'Simulator DC-3 operations guide', value: 'A guide for a flight-simulator add-on, based on a wartime pilot’s manual. Not a source for the real airplane.', source: G('SIMGUIDE')('1') },
          ],
          caution: 'The C-47 manual is a military document and the Pan Am guide is one airline’s guide from 1952. Their equipment and numbers can differ from the GTM airplane.',
          sources: [C('Title page'), P('1'), G('SIMGUIDE')('1')],
        },
        {
          type: 'teach', id: 'refs-2', title: 'Integrity check of the new files',
          body: ['What was checked on each file as it sits in the Drive folder:'],
          facts: [
            { item: 'Pan Am guide', value: 'Complete: 47 pages, 142,780 bytes (matches the Drive listing), valid PDF, not encrypted. Every page has text except the last, which is blank.', source: P('1') },
            { item: 'Simulator guide', value: 'Complete: 23 pages, 8,434,234 bytes (matches the Drive listing), valid PDF, not encrypted. The last page has no text (cover).', source: G('SIMGUIDE')('1') },
            { item: 'C-47 flight manual', value: 'Only partly checked. The file is 23.5 MB, over the 10 MB download limit, so its bytes could not be verified. The text of its first 80 pages reads cleanly (title page, list of effective pages, Section I, start of Section II) and stops at page 2-22.', source: C('Title page') },
          ],
          caution: 'Sections III to IX of the C-47 manual (limitations, emergency procedures, systems operation, flight characteristics, operating data) were not available. Nothing in the course is taken from them.',
          sources: [C('Title page'), P('1')],
        },
        {
          type: 'teach', id: 'refs-3', title: 'How the course uses them',
          body: [
            'The GTM governs. Where a new document disagrees, the course shows both values, says which document each comes from, and flags the difference for your instructor.',
            'Numbers from another operator or another model are for comparison only. Never use them in place of the limits of the airplane you fly.',
            'The simulator guide is not used for any fact. It describes a simulation: its fuel tank sizes (202 and 200 gal), its hydraulic range (675–925 psi) and its start procedures are the simulator’s and are not the real airplane’s.',
          ],
          sources: [G('SIMGUIDE')('1'), P('1')],
        },
      ],
    },
    {
      id: 'refs-agree',
      title: 'Where the references agree',
      pages: [
        {
          type: 'teach', id: 'refs-4', title: 'Numbers that match the GTM',
          body: ['Independent sources that agree make a number easier to trust. Speeds in the 1952 guide are in miles per hour; 1 knot is about 1.15 mph.'],
          facts: [
            { item: 'Fuel tanks · GTM', value: 'Main 210 gal, auxiliary 201 gal each', source: FUEL('5.2', 'Fuel Tanks') },
            { item: 'Fuel tanks · Pan Am 1952', value: 'LM 210, LA 201, RM 210, RA 201 gal', source: P('4') },
            { item: 'Maximum speed to lower flaps · GTM', value: 'Relief valve lets flaps extend below about 97 KIAS', source: FC('15.3', 'Wing Flaps') },
            { item: 'Maximum speed to lower flaps · Pan Am 1952', value: '112 mph (about 97 kt)', source: P('12') },
            { item: 'VMC · GTM', value: '76 KIAS', source: GEN('1.4', 'Speeds') },
            { item: 'Minimum control speed · Pan Am 1952', value: '88 mph (about 76 kt)', source: P('22') },
            { item: 'Best single-engine climb · GTM', value: 'VYSE 95 KIAS', source: GEN('1.4', 'Speeds') },
            { item: 'Best single-engine climb · Pan Am 1952', value: '108 mph (about 94 kt)', source: P('22') },
          ],
          sources: [FUEL('5.2', 'Fuel Tanks'), P('4'), P('12'), P('22')],
        },
      ],
    },
    {
      id: 'refs-differ',
      title: 'Where they differ',
      pages: [
        {
          type: 'teach', id: 'refs-5',
          varies: 'Other manuals and other DC-3s differ on this: engine model (R-1830 variant and supercharger), power settings, temperature limits, tank and system capacities, pressures and weights depend on the individual airplane and its equipment. Use these numbers for this course and check the limitations of the airplane you fly.', title: 'Engine power and temperatures',
          body: ['Both documents describe Pratt & Whitney R-1830 engines, but the numbers are not identical.'],
          facts: [
            { item: 'Takeoff power · GTM', value: '48 in. / 2700 RPM, 1200 BHP, 1 minute', source: PERF('19.3', 'Limitations · Powerplant') },
            { item: 'Takeoff power · Pan Am 1952', value: '47 in. / 2750 RPM, 1200 HP, 1 minute (S1C3G engines)', source: P('6') },
            { item: 'Maximum continuous (METO) · Pan Am 1952', value: '1050 HP at 41.5 in. / 2550 RPM, no time limit', source: P('7') },
            { item: 'CHT maximum · GTM', value: '245 °C', source: PWR('6.7', 'Cylinder Head Temperature Limits') },
            { item: 'CHT · Pan Am 1952', value: '150 °C minimum for takeoff; 205 °C maximum before starting takeoff; 150–260 °C in takeoff and climb', source: P('6') },
            { item: 'Superchargers · C-47 manual', value: 'R-1830-92 and -90D: single-speed (impeller ratio 7.15:1). R-1830-90C: single-stage two-speed (7.15:1 low, 8.47:1 high blower).', source: C('1-4', 'Supercharger') },
          ],
          review: 'Takeoff manifold pressure and RPM (48/2700 in the GTM, 47/2750 in the 1952 guide) and the CHT limit (245 vs 260 °C) differ between sources. The GTM governs for this course; confirm against the AFM of the airplane you fly. The two-speed blower applies only to some C-47 engines.',
          sources: [PERF('19.3', 'Limitations · Powerplant'), P('6'), P('7'), C('1-4', 'Supercharger')],
        },
        {
          type: 'teach', id: 'refs-6',
          varies: 'Other manuals and other DC-3s differ on this: engine model (R-1830 variant and supercharger), power settings, temperature limits, tank and system capacities, pressures and weights depend on the individual airplane and its equipment. Use these numbers for this course and check the limitations of the airplane you fly.', title: 'Oil, hydraulics, brakes and electrical',
          body: ['Several system values depend on the exact build of the airplane.'],
          facts: [
            { item: 'Oil tank · GTM', value: '29 gal tank; 32 gal total system capacity', source: OIL('6.4', 'Oil System - General') },
            { item: 'Oil tank · Pan Am 1952', value: '32 gal tank, 29 gal can be filled; 2 gal kept for feathering', source: P('16') },
            { item: 'Oil tank · C-47 manual', value: '29 US gal, 3 gal reserved for feathering only; fill to 25 gal to allow for expansion', source: C('Section I', 'Oil System') },
            { item: 'Hydraulic pressure · GTM', value: 'Regulator 950 ± 50 psi; relief valve 1100 ± 50 psi', source: HYD('13.4', 'Limitations') },
            { item: 'Hydraulic pressure · Pan Am 1952', value: 'Cut-in 650, cut-out 850 psi; relief 1050 psi', source: P('15') },
            { item: 'Hydraulic pressure · C-47 manual', value: 'Regulator 600–875 psi; relief about 1000 psi; accumulator air precharge 250 psi; reservoir 10 quarts', source: C('Section I', 'Hydraulic Power Supply System') },
            { item: 'Minimum brake pressure · GTM', value: '500 psi system pressure for brakes', source: GEAR('14.4', 'Limitations') },
            { item: 'Minimum brake pressure · Pan Am 1952', value: '450 psi for satisfactory braking; 500 psi to park', source: P('13') },
            { item: 'Batteries · Pan Am 1952', value: 'Two 12-volt batteries in parallel (12 V)', source: P('17') },
            { item: 'Batteries · C-47 manual', value: 'Two 12-volt, 88 amp-hour batteries wired in series (24–28 V system); about 18 V needed to close the battery relay', source: C('Section I', 'Electrical Power Supply System') },
          ],
          review: 'The three sources give different oil reserves for feathering (about 2.8 gal in the course, 2 gal in the Pan Am guide, 3 gal in the C-47 manual) and different hydraulic ranges. Use the GTM and the limitations of your airplane. Ask your instructor which values the checkride expects.',
          sources: [OIL('6.4', 'Oil System - General'), HYD('13.4', 'Limitations'), P('15'), P('16'), C('Section I', 'Hydraulic Power Supply System')],
        },
        {
          type: 'teach', id: 'refs-7',
          varies: 'Other manuals and other DC-3s differ on this: engine model (R-1830 variant and supercharger), power settings, temperature limits, tank and system capacities, pressures and weights depend on the individual airplane and its equipment. Use these numbers for this course and check the limitations of the airplane you fly.', title: 'Weights, CG and equipment',
          body: ['Weight limits and equipment vary with the operator and the model.'],
          facts: [
            { item: 'Maximum takeoff / landing weight · GTM', value: '25,200 lb / 25,200 lb', source: WB('18.2', 'Structural Weight Limits') },
            { item: 'Takeoff / landing weight · Pan Am 1952', value: '25,200 lb takeoff, 24,400 lb landing', source: P('23') },
            { item: 'Design gross weight · C-47 manual', value: '26,000 lb for normal operation; permissible weight varies with other criteria', source: C('Section I', 'Aircraft Gross Weight') },
            { item: 'CG limits · GTM', value: '11.0 % to 28.0 % MAC', source: WB('18.2', 'Balance Limitations') },
            { item: 'CG limits · Pan Am 1952', value: '20 % to 26.5 % (the airline’s own limits); most desirable about 23 %', source: P('23') },
            { item: 'Cabin heating · Pan Am 1952', value: 'Steam from a flash boiler in the right engine exhaust stack (5 quarts of water)', source: P('18') },
            { item: 'Flotation · Pan Am 1952', value: 'Three flotation tanks in each wing, out to the tip joints', source: P('18') },
          ],
          review: 'The Pan Am guide’s CG limits are that airline’s own, on its own loading form, so they cannot be compared directly with the GTM’s % MAC limits. The steam heater is an older installation: the GTM airplane has a Janitrol combustion heater.',
          sources: [WB('18.2', 'Structural Weight Limits'), P('23'), P('18'), C('Section I', 'Aircraft Gross Weight')],
        },
      ],
    },
    {
      id: 'refs-flight',
      title: 'Flight technique (Pan Am guide)',
      pages: [
        {
          type: 'teach', id: 'refs-8', title: 'Takeoff and climb technique',
          body: [
            'The guide treats every takeoff as a short-field takeoff: full power without hesitation, holding the brakes until 30–35 in. is set on a short field.',
            'The sequence it teaches is the same as today’s: let the tail come up, lift off, brake the wheels, call gear up, then reduce power.',
          ],
          facts: [
            { item: 'Lift off', value: '80–90 mph', source: P('37') },
            { item: 'Gear up', value: 'At 108 mph; reduce to 2450 RPM and 35 in.; build up to 120 mph', source: P('37') },
            { item: 'At 300 ft day / 500 ft night', value: 'Accelerate to 130 mph, reduce to climb power', source: P('38') },
            { item: 'Maximum-performance climb', value: '105 mph until clear of obstructions; clock the takeoff power time', source: P('39') },
            { item: 'Emergency (rated power) climb', value: '122 mph, flaps and gear up, cowls trail', source: P('40') },
          ],
          caution: 'Speeds are 1952 indicated airspeeds in mph for that airline’s DC-3A. Do not substitute them for the GTM speeds in knots.',
          sources: [P('37'), P('38'), P('39'), P('40')],
        },
        {
          type: 'teach', id: 'refs-9', title: 'Approach and landing technique',
          body: ['The pattern is flown at 120 mph, gear down at the downwind end of the runway, with a standard-rate descending turn to final.'],
          facts: [
            { item: 'Descending turn to final', value: 'Start 15 seconds past the downwind end; level off at minimum 350 ft, minimum 110 mph', source: P('37') },
            { item: 'Crossing the fence', value: '85–90 mph; hold off tail low and let go smoothly', source: P('38') },
            { item: 'No-flap approach', value: '110 mph turning final; 105–110 on final; 90–95 over the fence', source: P('38') },
            { item: 'Missed approach', value: 'Gear down, full flaps, 110 mph or less: 33 in., props full low pitch, full power; flaps up at 90 mph; then gear up; climb at 105 mph', source: P('39') },
            { item: 'Crosswind takeoff', value: 'Full upwind aileron, reduce as speed builds; keep the tail wheel on longer; crab into wind after lift off', source: P('39') },
          ],
          sources: [P('37'), P('38'), P('39')],
        },
        {
          type: 'teach', id: 'refs-10', title: 'Air work: turns, stalls, slow flight, unusual attitudes',
          body: ['The guide’s maneuvers are the same family as the checkride air work:'],
          bullets: [
            'Steep turns: 45° bank, cruise power, gear handle neutral; hold bank and altitude by cross-checking all instruments.',
            'Approach to stall, clean: cowls trail, reduce to 15 in., hold altitude until the approach to stall, apply rated power, stop the descent at 95 mph, accelerate to 122 mph, then climb.',
            'Approach to stall, gear and flaps down: 15 in., hold altitude, apply full power, recover from 90 mph, call flaps up and then gear up.',
            'Slow flight: about 90 mph, adding power to hold altitude; 20° bank turns of 180° in each direction.',
            'Full stalls are not done in multi-engine airplanes; recovery starts at the first physical sign of a stall, such as buffet.',
          ],
          caution: 'Unusual attitudes (instruments only): stop any turn first with aileron and rudder, throttle back if speed is building, do not pull on the yoke in a tight spiral, and push forward at once if airspeed is falling toward a stall.',
          sources: [P('40'), P('41'), P('28')],
        },
        {
          type: 'teach', id: 'refs-11', title: 'One engine and emergencies',
          body: ['The guide’s one-engine rules still match the course’s checklist logic:'],
          bullets: [
            'The DC-3 will not hold altitude at sea level on one engine with gear and flaps down.',
            'Do not lower the gear until landing is assured, and do not put the flaps down all at once.',
            'Keep 110 mph on final, use flaps to control the descent, and center all trim tabs before landing.',
            'Engine fire on takeoff: feather, cowls trail, pull the fluid shutoff, discharge the extinguisher on that engine, tell the tower and return.',
            'Loss of fuel pressure on takeoff: wobble pump for pressure; if the engine runs, continue on crossfeed at the pilot’s discretion only.',
            'Do not ask a student to feather an engine on takeoff or in any critical position. Simulate engine failure by throttling to about 15 in.',
          ],
          facts: [
            { item: 'Absolute ceiling, one engine', value: '13,500 ft at 24,000 lb', source: P('45') },
            { item: 'Wing position, one engine', value: '1–3° wing low on the live-engine side for zero yaw and least drag', source: P('22') },
          ],
          sources: [P('45'), P('38'), P('22'), P('31')],
        },
        {
          type: 'teach', id: 'refs-12', title: 'Subjects an examiner can quiz',
          body: ['The guide lists the topics an instructor quizzes “from time to time.” It is a good checklist for an oral exam:'],
          bullets: [
            'Operating manual, performance, limitations, knowledge of the airplane and engines.',
            'Electrical system, emergency electrical and warning systems, lighting (switches, spare bulbs and fuses), autopilot.',
            'Hydraulic system and sub-systems, emergency hand pump.',
            'Engine type, power settings and how long each can be used; temperatures and pressures.',
            'Fuel system and control (normal and emergency, crossfeed), oil system capacity and limits, fluid cut-off system.',
            'Oxygen, CO₂ and fire control: engine fire during starting, engine fire zones 1, 2 and 3, cockpit, cabin, cargo and electrical fires.',
            'De-icing: carburetor and pitot. Instruments and their power supply, normal and emergency.',
            'Location of flares and emergency equipment, emergency exits, operations specifications, gross weights and CG limits, ventilation and heating.',
          ],
          sources: [P('26'), P('27')],
        },
        {
          type: 'teach', id: 'refs-13', title: 'Instrument and radio procedures (historical)',
          body: [
            'The guide’s instrument section is built around 1950s radio aids: range legs, cones, the manual loop and ADF.',
            'Its general points still apply: tell control your position, altitude and ETA, run the landing check, slow to letdown speed (120 mph), fly the procedure turn as published, fly the final at 120 mph, and lower the gear at the low station or when contact.',
            'The loop orientation procedure (aural null, one-minute timing, time to station = 60 × minutes flown ÷ degrees of bearing change) is historical and not part of a modern practical test.',
          ],
          caution: 'Use the current Practical Test Standards and the course’s Flight Training Manual material for instrument tasks. These 1950s procedures are shown for background only.',
          sources: [P('42'), P('44')],
        },
      ],
    },
    {
      id: 'refs-checks',
      title: 'Checks',
      pages: [
        { type: 'check', id: 'refs-check-1', title: 'Check: comparing the references', questionIds: ['REF-001', 'REF-002', 'REF-003', 'REF-004', 'REF-005', 'REF-006'] },
        { type: 'check', id: 'refs-check-2', title: 'Check: flight technique', questionIds: ['REF-007', 'REF-008', 'REF-009', 'REF-010', 'REF-011', 'REF-012'] },
      ],
    },
  ],
};

export const referencesQuestions = [
  q('REF-001', 'Know which source governs', 'mc', 'The simulator guide and the course’s GTM give different hydraulic pressure ranges. Which governs this course?',
    ['The GTM, with the difference flagged', 'The simulator guide, because it is newer', 'Whichever number is higher', 'The Pan Am guide, because it is an airline source'], 0,
    'The course follows the GTM. The simulator guide describes a simulation and is not used for any fact.', G('SIMGUIDE')('1')),
  q('REF-002', 'Compare takeoff power', 'limit', 'The 1952 Pan Am guide gives takeoff power for its S1C3G engines as which setting?',
    ['47 in. at 2750 RPM, 1200 HP, for 1 minute', '48 in. at 2700 RPM, 1050 HP, for 5 minutes', '41.5 in. at 2550 RPM, 1200 HP, for 1 minute', '42 in. at 2550 RPM, 1050 HP, unlimited'], 0,
    'Pan Am 1952: takeoff HP 1200, 47 in. MP, 2750 RPM, for 1 minute. The GTM gives 48 in. / 2700 RPM.', P('6')),
  q('REF-003', 'Compare the CHT limit', 'limit', 'The GTM gives a maximum cylinder head temperature of 245 °C. Which maximum does the Pan Am guide give for takeoff and climb?',
    ['260 °C', '205 °C', '220 °C', '150 °C'], 0,
    'Pan Am 1952: 150–260 °C during takeoff and climb (205 °C is the maximum before starting the takeoff roll). The GTM red line is 245 °C.', P('6')),
  q('REF-004', 'Compare the C-47 superchargers', 'mc', 'Which C-47 engines have a single-speed supercharger with a 7.15 to 1 impeller ratio?',
    ['R-1830-92 and R-1830-90D', 'R-1830-90C only', 'All three models have a two-speed supercharger', 'None: all C-47 engines use a turbosupercharger'], 0,
    'C-47 manual: the -92 and -90D have a single-speed integral supercharger (7.15:1). The -90C has a single-stage two-speed supercharger (7.15:1 and 8.47:1).', C('1-4', 'Supercharger')),
  q('REF-005', 'Compare the hydraulic regulator', 'limit', 'Which regulator range does the C-47 manual give for its main hydraulic system?',
    ['600 to 875 psi', '650 to 850 psi', '950 ± 50 psi', '675 to 925 psi'], 0,
    'C-47 manual: 600–875 psi. The Pan Am guide gives 650 cut-in and 850 cut-out; the GTM gives 950 ± 50 psi; the simulator guide’s 675–925 psi is not a source.', C('Section I', 'Hydraulic Power Supply System')),
  q('REF-006', 'Compare brake pressure', 'limit', 'What minimum hydraulic pressure does the Pan Am guide give for satisfactory braking?',
    ['450 psi', '500 psi', '350 psi', '650 psi'], 0,
    'Pan Am 1952: 450 psi for satisfactory braking, and 500 psi system pressure to set the parking brake. The GTM gives 500 psi for brakes.', P('13')),
  q('REF-007', 'Recall approach-to-stall recovery', 'scenario', 'In the guide’s clean approach to a stall, what do you do at the first sign of the stall?',
    ['Nose down slightly, apply rated power, stop the descent at 95 mph and accelerate to 122 mph', 'Pull the nose up and hold full back pressure until the buffet stops', 'Reduce power to idle and lower full flaps', 'Retract the gear and feather one propeller'], 0,
    'Pan Am 1952 technique: hold altitude until the approach to stall, nose down slightly, apply rated power, stop the descent at 95 mph, accelerate to 122 mph, then climb.', P('40')),
  q('REF-008', 'Recall the missed approach sequence', 'flow', 'In the guide’s missed approach from a full-flap approach, which sequence is correct?',
    ['Full takeoff power, flaps up at 90 mph, then gear up and climb at 105 mph', 'Gear up first, then full flaps up at 110 mph, then power', 'Reduce power, flaps up, gear up, then add power', 'Feather the live engine, then retract the gear'], 0,
    'Pan Am 1952: apply 33 in., props full low pitch and full power; flap up at 90 mph; when the climb is established call gear up; accelerate to 105 mph.', P('39')),
  q('REF-009', 'Recall the one-engine landing rule', 'scenario', 'On a one-engine approach, when does the guide say to lower the landing gear?',
    ['Only when the landing is assured', 'As soon as the engine fails', 'At the downwind end of the runway, as usual', 'After the flaps are fully down'], 0,
    'Pan Am 1952: do not lower the gear until landing is assured, and do not put the flaps down all at once.', P('45')),
  q('REF-010', 'Recall unusual attitude recovery', 'scenario', 'Instruments only, you are in a tight diving spiral. What does the guide say to do first?',
    ['Stop the turn with aileron and rudder before using the elevators', 'Pull back hard on the yoke to stop the dive', 'Add full power to stabilize the airplane', 'Lower the gear to slow down'], 0,
    'Pan Am 1952: do not use the elevators to check speed until the turn has been stopped: using them in a spiral tightens the turn.', P('41')),
  q('REF-011', 'Recall the training rule on feathering', 'mc', 'What does the guide forbid an instructor to require of a student?',
    ['Feathering an engine on takeoff or in another critical position', 'Feathering an engine at altitude', 'Unfeathering an engine in flight', 'Demonstrating the feathering procedure on the ground'], 0,
    'Pan Am 1952 (instrument syllabus): no instructor will require a student to feather an engine on takeoff or in any critical position where failure of the other engine would endanger safety.', P('27')),
  q('REF-012', 'Recall the engine-fire-on-takeoff steps', 'flow', 'In the guide, which steps follow an engine fire on takeoff?',
    ['Feather, cowls trail, pull the fluid shutoff, discharge the extinguisher, tell the tower and land', 'Discharge the extinguisher, then restart the engine', 'Climb to altitude first, then feather', 'Close the throttles on both engines and land straight ahead'], 0,
    'Pan Am 1952: engine feathering procedure, cowls trail, pull the fluid shutoff, discharge the fire extinguisher on that engine, advise the tower, return and land.', P('38')),
];

export const referencesCoverage = [
  CV('4', 'Fuel system questions and capacities', 'covered', ['refs-agree']),
  CV('6-7', 'Engine power and temperature limits', 'needs-review', ['refs-differ'], 'Differs from the GTM.'),
  CV('13-16', 'Brakes, hydraulics, feathering, oil', 'needs-review', ['refs-differ'], 'Differs from the GTM.'),
  CV('17-18', 'Electrical, flotation, heating', 'covered', ['refs-differ']),
  CV('19', 'Instruments and autopilot', 'not-covered', [], 'Older autopilot installation; not part of this course.'),
  CV('20-25', 'Emergency equipment, flares, oxygen, load distribution', 'partial', ['refs-differ', 'refs-flight'], 'Equipment positions are airline-specific and not taught.'),
  CV('26-35', 'Instrument and type-rating syllabus', 'covered', ['refs-flight']),
  CV('36-46', 'Flight technique', 'covered', ['refs-flight']),
  cov('C47FM')('Section I', 'Description (engines, oil, hydraulics, electrical)', 'partial', ['refs-differ'], 'Compared where the GTM has a matching number.'),
  cov('C47FM')('Sections III-IX', 'Limitations, emergency procedures, systems operation, operating data', 'not-covered', [], 'Not readable: the file exceeds the Drive connector’s download limit and only the first 80 pages were available as text.'),
  cov('SIMGUIDE')('1-23', 'Simulator operations guide', 'not-applicable', [], 'Describes a simulation, not the real airplane.'),
];
