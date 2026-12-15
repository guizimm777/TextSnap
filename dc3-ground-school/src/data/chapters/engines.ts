import type { Chapter } from '../../types';
import { cov, makeQ, ref } from '../helpers';

const S = ref('GTM-06');
const V = 'gtm-r1830';
const q = makeQ('engines', V);
const qo = makeQ('oil', V);
const C = cov('GTM-06');

export const enginesChapter: Chapter = {
  id: 'engines',
  number: 6,
  title: 'Engines',
  summary: 'R-1830-92 radial: starter, ignition, carburetor and mixture, exhaust, cooling, power settings and limits.',
  sourceDocs: ['GTM-06'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'eng-overview',
      title: 'The R-1830-92',
      pages: [
        {
          type: 'teach', id: 'eng-1',
          varies: "Engine model and power ratings differ between airplanes. The R-1830-92 is this course's configuration; other manuals list the -90C, -90D and S1C3G.", title: 'Twin-row radial',
          body: [
            'Each engine is an air-cooled, twin-row radial Pratt & Whitney R-1830-92: 14 cylinders, 1830 cubic inches total displacement.',
            'Each has a Bendix Scintilla high-tension ignition system and a Bendix Stromberg carburetor.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-eng-photo', caption: 'Pratt & Whitney 1830-92 (photo)', source: S('6.2', 'Introduction', 'Pratt & Whitney 1830-92'), status: 'missing-extract' },
          sources: [S('6.2', 'Introduction')],
        },
        {
          type: 'teach', id: 'eng-2', title: 'Starter',
          body: [
            'The starter is a 24-volt DC direct-cranking starter on the rear section of the engine, controlled by switches on the overhead switch panel.',
            'It is protected by circuit breaker No. 21 in the main electrical J-box below the radio rack.',
          ],
          facts: [{ item: 'Starter duty cycle', value: '60 s ON / 60 s OFF, then 60 s ON / 5 min OFF', source: S('6.7', 'Starter System Limits') }],
          caution: 'If a starter fails, do not try to start that engine by any means other than replacing the faulty starter.',
          sources: [S('6.2', 'Starter'), S('6.6', 'Starting Engines'), S('6.7', 'Starter System Limits')],
        },
        {
          type: 'teach', id: 'eng-3', title: 'Ignition and the booster coil',
          body: [
            'The ignition system is two magnetos with integral distributors, an ignition manifold and 28 spark plugs (two per cylinder).',
            'For starting, a booster coil supplies extra ignition power. Its output flows through the system like magneto output and fires the plugs in all cylinders. It gets DC power through circuit breaker No. 21 in the main J-box.',
          ],
          sources: [S('6.2', 'Ignition System')],
        },
        { type: 'check', id: 'eng-ov-check', title: 'Check: engine basics', questionIds: ['ENG-001', 'ENG-002', 'ENG-003', 'ENG-004'] },
      ],
    },
    {
      id: 'eng-induction',
      title: 'Carburetor and mixture',
      pages: [
        {
          type: 'teach', id: 'eng-4', title: 'Air induction and carburetor heat',
          body: [
            'Normally, ram air reaches the carburetor through a duct on top of the ring cowl.',
            'When heated air is needed, the carburetor heat door closes off the ram air duct and opens a passage for heated air from the engine section.',
            'Metered fuel is discharged from a valve directly into the blower chamber; primer fuel goes into the blower chamber through the primer nozzles.',
          ],
          facts: [{ item: 'Carburetor heat: minimum temperature', value: '40 °C', source: S('6.7', 'Carburetor Heat Limits') }],
          figure: { kind: 'manual-figure', id: 'mf-eng-carb', caption: 'DC-3 Carburetor (diagram)', source: S('6.12', undefined, 'DC-3 Carburetor'), status: 'missing-extract' },
          sources: [S('6.2', 'Carburetor and Air Induction'), S('6.7', 'Carburetor Heat Limits')],
        },
        {
          type: 'teach', id: 'eng-4b', title: 'Residual heat doors',
          body: ['Two residual heat doors in the ram air duct droop open until airflow forces them closed.'],
          figure: { kind: 'manual-figure', id: 'mf-eng-rhd', caption: 'Residual Heat Door Scoop (photo)', source: S('6.4', 'Residual Heat Doors', 'Residual Heat Door Scoop'), status: 'missing-extract' },
          sources: [S('6.4', 'Residual Heat Doors')],
        },
        {
          type: 'teach', id: 'eng-5', title: 'Four mixture positions',
          body: ['The mixture control lever is on the control pedestal. It has four positions:'],
          bullets: ['IDLE CUT OFF: stop and before start', 'AUTO RICH: after start, takeoff and climb', 'AUTO LEAN: cruise', 'EMERGENCY RICH'],
          sources: [S('6.2', 'Carburetor Mixture Control')],
        },
        {
          type: 'teach', id: 'eng-6', title: 'AUTO RICH and AUTO LEAN',
          body: [
            'AUTO RICH is the normal position after start and for takeoff and climb. The automatic mixture control keeps the right fuel/air ratio, adjusting for altitude, temperature, propeller setting, supercharger speed and throttle position.',
            'AUTO LEAN is leaner, for cruise in favorable conditions; it may be too lean for good acceleration. The rich jets close and fuel flows only through the lean jet and two vent jets; automatic compensation still works. Maximum RPM in AUTO LEAN is 2050.',
          ],
          sources: [S('6.3', 'Carburetor Mixture Control'), S('6.7', 'Limitations')],
        },
        {
          type: 'teach', id: 'eng-7', title: 'EMER RICH and IDLE CUT OFF',
          body: [
            'EMER RICH opens the automatic mixture control bypass valve for full fuel flow, bypassing the auto mixture unit. At sea level, standard temperature, it gives about the same flow as AUTO RICH; the extra richness increases with altitude.',
            'IDLE CUT OFF closes all fuel ports and stops flow through the carburetor nozzle. It is mainly for stopping the engine without the hazard of backfiring.',
          ],
          sources: [S('6.3', 'Carburetor Mixture Control')],
        },
        { type: 'check', id: 'eng-ind-check', title: 'Check: carburetor and mixture', questionIds: ['ENG-005', 'ENG-006', 'ENG-007', 'ENG-008'] },
      ],
    },
    {
      id: 'eng-cooling',
      title: 'Exhaust and cooling',
      pages: [
        {
          type: 'teach', id: 'eng-8', title: 'Exhaust',
          body: ['The DC-3 Maximizer exhaust system has eight exhaust ducts feeding one stainless steel manifold that exhausts overboard on the outboard side of the nacelle.'],
          figure: { kind: 'manual-figure', id: 'mf-eng-exh', caption: 'DC-3 Exhaust System: Exhaust Manifold, Exhaust Stack (photos)', source: S('6.3', 'Exhaust System', 'DC-3 Exhaust System'), status: 'missing-extract' },
          sources: [S('6.3', 'Exhaust System')],
          review: 'The “Maximizer” exhaust is an installation on the manual’s own aircraft; other DC-3s may differ.',
        },
        {
          type: 'teach', id: 'eng-9', title: 'Cowl flaps',
          body: [
            'Hydraulically actuated cowl flaps at the trailing edge of the ring cowl control airflow over the engine. Their controls are on the right side of the cockpit and have five positions:',
          ],
          bullets: ['CLOSE', 'OFF', 'TRAIL', 'OFF', 'OPEN'],
          figure: { kind: 'manual-figure', id: 'mf-eng-cowl', caption: 'Cowl Flaps, Cowl Flap Actuator, Cowl Flap Controls (photos)', source: S('6.3', 'Engine Cooling', 'Cowl Flap System'), status: 'missing-extract' },
          sources: [S('6.3', 'Engine Cooling'), S('6.4', 'Cowl Flap Controls')],
        },
        {
          type: 'teach', id: 'eng-10', title: 'Using the cowl flap control',
          body: [
            'Normally, move the control to OFF after the cowl flaps have reached CLOSE or OPEN.',
            'GTM 6.4 says that on the termination checklist the control is placed in OPEN, so pressure can be relieved if fluid in the hydraulic lines expands with heat.',
          ],
          sources: [S('6.4', 'Cowl Flap Controls'), { doc: 'GTM-13', page: '13.3', section: 'Cowl Flaps' }],
          review: 'Discrepancy: GTM 13.3 says to place the control in the OPEN/OFF position per the Shutdown Checklist and not to leave it in OPEN. Follow your aircraft’s checklist.',
        },
        {
          type: 'teach', id: 'eng-11',
          varies: 'Cylinder head temperature limits might differ between airplanes and manuals: the GTM red line is 245 °C, a 1952 airline guide gives 260 °C. Use the limits of the airplane you fly.', title: 'Cylinder head temperature',
          body: [
            'CHT is measured on cylinder No. 13 of the left engine and cylinder No. 3 of the right engine.',
            'Adjust the cowl flaps to keep CHT in the desired 90–220 °C range.',
          ],
          facts: [
            { item: 'CHT normal range', value: '90–220 °C', source: S('6.7', 'Cylinder Head Temperature Limits') },
            { item: 'CHT maximum (red line)', value: '245 °C', source: S('6.7', 'Cylinder Head Temperature Limits') },
          ],
          sources: [S('6.4', 'Cylinder Head Temperature'), S('6.7', 'Cylinder Head Temperature Limits')],
        },
        { type: 'check', id: 'eng-cool-check', title: 'Check: exhaust and cooling', questionIds: ['ENG-009', 'ENG-010', 'ENG-011', 'ENG-012'] },
      ],
    },
    {
      id: 'eng-power',
      title: 'Power management',
      pages: [
        {
          type: 'teach', id: 'eng-12', title: 'Changing power: the order',
          body: ['To avoid excessive cylinder pressure:'],
          bullets: [
            'Increasing power: mixture, then propeller, then throttle, then readjust mixture if needed.',
            'Decreasing power: throttle, then propeller, then readjust throttle if needed, then mixture.',
          ],
          sources: [S('6.6', 'Power Settings')],
        },
        {
          type: 'teach', id: 'eng-13',
          varies: 'Takeoff power might differ between airplanes and manuals: the GTM gives 48 in. / 2700 RPM, a 1952 airline guide gives 47 in. / 2750 RPM. Use the limits of the airplane you fly.', title: 'Takeoff power',
          body: [
            'Maximum takeoff manifold pressure, 48 in., may be used regardless of ambient conditions with the mixture in AUTO RICH. It is limited to 1 minute at 2700 ± 25 RPM.',
            '42 in. is the standard takeoff setting; use it to preserve engine life when weight and runway length are not limiting. Mixture leaning is not permitted for takeoff.',
          ],
          sources: [S('6.6', 'Power Settings'), S('6.7', 'Limitations')],
        },
        {
          type: 'teach', id: 'eng-14',
          varies: 'Power ratings and temperatures might differ between engine models and airplanes. Use the limits of the airplane you fly.', title: 'Power ratings',
          body: ['Engine ratings from the limitations page:'],
          facts: [
            { item: 'Max takeoff (1200 HP)', value: '48 in. / 2700 ± 25 RPM, 1 min', source: S('6.7', 'Limitations') },
            { item: 'METO (1050 HP)', value: '42 in. / 2550 RPM', source: S('6.7', 'Limitations') },
            { item: 'Cruise (625 HP)', value: 'chart / 2050 RPM', source: S('6.7', 'Limitations') },
            { item: 'Max RPM in AUTO LEAN', value: '2050', source: S('6.7', 'Limitations') },
            { item: 'Minimum idle', value: '550 ± 50 RPM', source: S('6.7', 'Limitations') },
          ],
          sources: [S('6.7', 'Limitations')],
        },
        {
          type: 'teach', id: 'eng-15', title: 'Manifold pressure limits at 1700 RPM, and descents',
          body: [
            'At 1700 RPM, do not exceed 31 in. MP in AUTO LEAN or 36 in. in AUTO RICH.',
            'On all descents except final approach and ILS approaches, keep a “square” engine: manifold pressure (in.) equal to or greater than RPM (hundreds).',
          ],
          sources: [S('6.7', 'Limitations')],
        },
        {
          type: 'teach', id: 'eng-16', title: 'Operating table: start to climb',
          body: ['From the engine operating limitations table (CHT max 245 °C throughout):'],
          facts: [
            { item: 'Starting', value: 'throttle ⅛–¼, prop full low pitch, IDLE CUTOFF then AUTO RICH, cowl OPEN, oil pressure within 30 s', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'Warm-up', value: '800–1000 RPM, AUTO RICH, cowl OPEN', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'Run-up', value: '30 in. / 2300 RPM, AUTO RICH, cowl OPEN', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'Takeoff 1200 HP', value: '48 in. full throttle / 2700, AUTO RICH, cowl TRAIL, 1 min', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'ATO 1100 HP', value: '42 in. / 2700, AUTO RICH, cowl TRAIL, 1 min', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'METO 1050 HP', value: '42 in. / 2550, AUTO RICH, cowl TRAIL, continuous', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'Climb 800 HP', value: '36 in. / 2350, AUTO RICH, cowl TRAIL, continuous', source: S('6.8', 'Engine Operating Limitations') },
          ],
          sources: [S('6.8', 'Engine Operating Limitations')],
          review: 'Values read from a table extracted as text; the column alignment was reconstructed from the column headings. Verify each row against the printed table on GTM 6.8.',
        },
        {
          type: 'teach', id: 'eng-17', title: 'Operating table: cruise, descent, single engine',
          body: ['Continued (CHT max 245 °C):'],
          facts: [
            { item: 'Cruise/climb 700 HP', value: '31 in. (or chart) / 2050, AUTO RICH, cowl TRAIL, 0–11,000 ft', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'Standard cruise 625 HP', value: 'chart / 2050, AUTO LEAN, cowl CLOSED, 0–10,000 ft, no limit', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'Descent 625 HP', value: 'chart / 2050, AUTO LEAN, cowl CLOSED', source: S('6.8', 'Engine Operating Limitations') },
            { item: 'Single engine continuous', value: '1050 HP max, 42 in. / 2550, AUTO RICH, cowl as required, no limit', source: S('6.8', 'Engine Operating Limitations') },
          ],
          sources: [S('6.8', 'Engine Operating Limitations')],
          review: 'Same caution as the previous page: verify against the printed table on GTM 6.8.',
        },
        {
          type: 'teach', id: 'eng-18', title: 'In-flight magneto check',
          body: ['Check the magnetos in flight only when a malfunction is suspected. Set the mixture to AUTO RICH and carburetor heat to COLD first.'],
          sources: [S('6.6', 'In Flight Ignition Checks')],
        },
        {
          type: 'teach', id: 'eng-19', title: 'Engine fuel pressure limits (and a discrepancy)',
          body: ['The powerplant limitations give fuel pressure normal 14–16 psi, maximum 17 psi, and the low fuel pressure warning light at 12 psi.'],
          facts: [
            { item: 'Normal', value: '14–16 psi', source: S('6.7', 'Engine Fuel Pressure Limits') },
            { item: 'Maximum', value: '17 psi', source: S('6.7', 'Engine Fuel Pressure Limits') },
            { item: 'Warning light (GTM 6.7)', value: '12 psi', source: S('6.7', 'Engine Fuel Pressure Limits') },
            { item: 'Warning light (GTM 5.3, 5.4)', value: '10 psi', source: { doc: 'GTM-05', page: '5.4', section: 'Limitations' } },
          ],
          sources: [S('6.7', 'Engine Fuel Pressure Limits'), { doc: 'GTM-05', page: '5.3', section: 'Fuel Pressure Warning Light' }],
          review: 'Discrepancy: the fuel chapter says the fuel pressure warning light comes on below 10 psi; the powerplant limitations say 12 psi. Questions in this course avoid this value until resolved.',
        },
        { type: 'check', id: 'eng-pwr-check', title: 'Chapter check: engines', questionIds: ['ENG-013', 'ENG-014', 'ENG-015', 'ENG-016', 'ENG-017', 'ENG-018', 'ENG-019'] },
      ],
    },
  ],
};

export const oilChapter: Chapter = {
  id: 'oil',
  number: 7,
  title: 'Oil system',
  summary: 'Tanks, coolers, shutoff valves, the feathering reserve, indications and limits.',
  sourceDocs: ['GTM-06'],
  variant: V,
  status: 'complete',
  lessons: [
    {
      id: 'oil-components',
      title: 'Oil system components',
      pages: [
        {
          type: 'teach', id: 'oil-1', title: 'What is in each oil system',
          body: [
            'Each engine has its own oil system: an oil tank, an oil cooling radiator, an engine-driven oil pump, a scavenging pump, and pressure and temperature indicating systems.',
            'The oil pump is a three-section gear pump: one pressure section and two scavenge sections.',
          ],
          facts: [
            { item: 'Oil', value: 'Phillips SAE 60 radial engine oil', source: S('6.4', 'Oil System - General') },
            { item: 'Tank capacity', value: '29 gal', source: S('6.4', 'Oil System - General') },
            { item: 'Total system capacity (each)', value: '32 gal', source: S('6.4', 'Oil System - General') },
          ],
          figure: { kind: 'manual-figure', id: 'mf-oil-diag', caption: 'DC-3 Oil System / Oil System Diagram', source: S('6.11', undefined, 'Oil System Diagram'), status: 'missing-extract' },
          sources: [S('6.4', 'Oil System - General'), S('6.10', undefined, 'DC-3 Oil System'), S('6.11', undefined, 'Oil System Diagram')],
        },
        {
          type: 'teach', id: 'oil-2',
          varies: 'Oil tank size and the feathering reserve differ between manuals and airplanes (29 gal tank in the GTM; other manuals give 2 to 3 gal reserved for feathering). Use the figures for the airplane you fly.', title: 'Oil tank and filler',
          body: [
            'A 29-gallon aluminum oil tank sits in each nacelle aft of the firewall, vented to the engine accessory case.',
            'The filler neck is reached from the top inboard side of the nacelle. Before flight, check that the oil level is close to the top of the filler neck.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-oil-tank', caption: 'Engine Oil Tank; Oil Filler Neck (photos)', source: S('6.4', 'Oil Tanks', 'Engine Oil Tank'), status: 'missing-extract' },
          sources: [S('6.4', 'Oil Tanks'), S('6.5', 'Oil Filler Neck'), S('6.5', 'Oil Quantity Check')],
        },
        {
          type: 'teach', id: 'oil-3',
          varies: 'The feathering reserve might differ between airplanes and manuals (about 2 to 3 gal). Use the figures for the airplane you fly.', title: 'The standpipe and the feathering reserve',
          body: [
            'Engine oil is drawn from a standpipe inside the tank; propeller feathering oil is drawn from the bottom of the tank.',
            'So if a leak drains the engine oil, 2.8 gallons are left below the standpipe for feathering. Below 2.8 gallons, no oil is available to lubricate the engine.',
          ],
          sources: [S('6.5', 'Oil Filler Neck')],
        },
        {
          type: 'teach', id: 'oil-4', title: 'Oil cooler',
          body: ['A radiator in the oil return line between each engine and its tank cools the oil. A thermostatic control valve on the cooler regulates oil temperature automatically.'],
          figure: { kind: 'manual-figure', id: 'mf-oil-cooler', caption: 'Oil Cooler (photo)', source: S('6.5', 'Oil Coolers', 'Oil Cooler'), status: 'missing-extract' },
          sources: [S('6.5', 'Oil Coolers')],
        },
        {
          type: 'teach', id: 'oil-5', title: 'Oil shutoff valves',
          body: [
            'An oil shutoff valve in each nacelle, aft of the firewall, immediately stops oil flow to its engine when closed.',
            'Their selectors are on the control pedestal next to the left engine fuel tank selector. A slide latch blocks each in OPEN; leave them OPEN unless an emergency requires otherwise.',
          ],
          figure: { kind: 'manual-figure', id: 'mf-oil-shutoff', caption: 'Oil Shutoff Valve; Oil & Hydraulic Shutoff Handles (photos)', source: S('6.5', 'Oil Shutoff Valves', 'Oil & Hydraulic Shutoff Handles'), status: 'missing-extract' },
          sources: [S('6.5', 'Oil Shutoff Valves')],
        },
        { type: 'check', id: 'oil-comp-check', title: 'Check: oil components', questionIds: ['OIL-001', 'OIL-002', 'OIL-003', 'OIL-004', 'OIL-005'] },
      ],
    },
    {
      id: 'oil-indications',
      title: 'Oil indications and limits',
      pages: [
        {
          type: 'teach', id: 'oil-6', title: 'Oil pressure and temperature gauges',
          body: [
            'A dual direct-reading oil pressure gauge and a dual oil temperature gauge are on the center instrument panel.',
            'Normal oil temperature is 70–90 °C.',
          ],
          sources: [S('6.5', 'Oil Gauges & Warning Systems'), S('6.6', 'Oil Temperature Indicator')],
        },
        {
          type: 'teach', id: 'oil-7', title: 'Low oil quantity lights',
          body: [
            'Two red, DC-powered, press-to-test low oil quantity lights are on the pilot’s overhead console, each just above its propeller feather button.',
            'A light comes on when its tank falls below about 13 gallons.',
          ],
          sources: [S('6.6', 'Low Oil Quantity Warning Lights')],
        },
        {
          type: 'teach', id: 'oil-8', title: 'Low oil pressure light (and a discrepancy)',
          body: ['One amber low oil pressure light per engine is in the engine warning lights on each instrument panel, below the flight instrument cluster.'],
          facts: [
            { item: 'Light threshold (GTM 6.6 text)', value: 'below 40 psi (“operating minimum”)', source: S('6.6', 'Oil Pressure Warning Lights') },
            { item: 'Light threshold (GTM 6.7 limits)', value: '10 psi', source: S('6.7', 'Oil Pressure Limits') },
          ],
          sources: [S('6.6', 'Oil Pressure Warning Lights'), S('6.7', 'Oil Pressure Limits')],
          review: 'Discrepancy: GTM 6.6 says the low oil pressure light comes on below 40 psi; the limitations on GTM 6.7 and the warning systems chapter (GTM 4.2, ≈10 psi) list it at 10 psi. Resolve against the aircraft’s AFM.',
        },
        {
          type: 'teach', id: 'oil-9',
          varies: 'Oil quantities and temperatures might differ between airplanes and manuals. Use the limits of the airplane you fly.', title: 'Oil limits',
          body: ['Oil quantity, pressure and temperature limits:'],
          facts: [
            { item: 'Minimum quantity for dispatch', value: '29 gal', source: S('6.7', 'Oil Quantity Limits') },
            { item: 'Minimum oil for feathering', value: '2.8 gal', source: S('6.7', 'Oil Quantity Limits') },
            { item: 'Oil pressure: minimum for power check', value: '55 psi', source: S('6.7', 'Oil Pressure Limits') },
            { item: 'Oil pressure: minimum cruise', value: '65 psi', source: S('6.7', 'Oil Pressure Limits') },
            { item: 'Oil pressure: desired cruise', value: '70–90 psi', source: S('6.7', 'Oil Pressure Limits') },
            { item: 'Oil pressure: maximum, any operation', value: '100 psi', source: S('6.7', 'Oil Pressure Limits') },
            { item: 'Oil temp: minimum for power check', value: '50 °C', source: S('6.7', 'Oil Temperature Limits') },
            { item: 'Oil temp: desired cruise', value: '70–90 °C', source: S('6.7', 'Oil Temperature Limits') },
            { item: 'Oil temp: maximum takeoff and climb', value: '105 °C', source: S('6.7', 'Oil Temperature Limits') },
          ],
          sources: [S('6.7')],
          review: 'GTM 6.7 gives desired cruise oil pressure as 70–90 psi; the operating table on GTM 6.8 lists 70–100 psi and notes maintenance sets oil pressure at 85 psi.',
        },
        { type: 'check', id: 'oil-ind-check', title: 'Chapter check: oil system', questionIds: ['OIL-006', 'OIL-007', 'OIL-008', 'OIL-009', 'OIL-010'] },
      ],
    },
  ],
};

export const enginesQuestions = [
  q('ENG-001', 'Describe the engine', 'mc', 'How many cylinders does each R-1830-92 have?', ['9', '14', '18', '7'], 1, 'Twin-row radial, 14 cylinders, 1830 cubic inches.', S('6.2', 'Introduction')),
  q('ENG-002', 'Locate starter controls and protection', 'identify', 'Which circuit breaker protects the starter circuit and the booster coil?', ['No. 12 in the overhead panel circuit breaker row', 'No. 21 in the main J-box below the radio rack', 'No. 21 on the pedestal side panel', 'The starter circuit has no breaker protection'], 1, 'Both the starter circuit and the booster coil DC supply go through circuit breaker No. 21 in the main electrical J-box below the radio rack.', S('6.2', 'Starter')),
  q('ENG-003', 'Explain the booster coil', 'mc', 'What does the booster coil do?', ['Boosts generator voltage during starting', 'Supplies auxiliary ignition power for starting', 'Primes the engine with fuel during starting', 'Drives the starter motor when the battery is low'], 1, 'For starting, the booster coil supplies an auxiliary source of ignition power that fires the plugs in all cylinders.', S('6.2', 'Ignition System')),
  q('ENG-004', 'Apply starter limits', 'scenario', 'You cranked for 60 seconds, rested 60 seconds and cranked another 60 seconds. What next?', ['Crank again immediately', 'Wait 5 minutes before cranking', 'Wait 30 seconds', 'Hand-prop the engine'], 1, 'Starter duty cycle: 60 s ON / 60 s OFF, then 60 s ON / 5 min OFF. Never start by any means other than a working starter.', S('6.7', 'Starter System Limits')),
  q('ENG-005', 'Explain carb heat', 'flow', 'What does selecting carburetor heat do?', ['Opens an alternate ram air scoop', 'Closes off the ram air duct and lets heated air from the engine section reach the carburetor', 'Heats the fuel with an electric element', 'Opens the residual heat doors'], 1, 'The carburetor heat door closes the ram air duct and opens a passage for heated engine-section air.', S('6.2', 'Carburetor and Air Induction')),
  q('ENG-006', 'Identify mixture positions', 'mc', 'Which mixture position is normal for takeoff and climb?', ['AUTO LEAN', 'AUTO RICH', 'EMER RICH', 'IDLE CUT OFF'], 1, 'AUTO RICH is the normal position after start and for takeoff and climb.', S('6.3', 'Carburetor Mixture Control')),
  q('ENG-007', 'Explain EMER RICH', 'mc', 'How does EMER RICH compare with AUTO RICH?', ['Always much richer', 'About the same at sea level, standard temp; richer as altitude increases', 'Leaner at altitude', 'It shuts off the fuel'], 1, 'EMER RICH bypasses the auto mixture unit. At sea level standard it is about the same as AUTO RICH; the extra richness increases with altitude.', S('6.3', 'Carburetor Mixture Control')),
  q('ENG-008', 'Apply AUTO LEAN limit', 'limit', 'What is the maximum RPM with AUTO LEAN selected?', ['1700', '2050', '2350', '2550'], 1, 'Maximum RPM in AUTO LEAN is 2050.', S('6.7', 'Limitations')),
  q('ENG-009', 'Describe cowl flap control', 'identify', 'Where is the cowl flap control, and what are its positions?', ['Pedestal; positions OPEN and CLOSE only', 'Right side of the cockpit; positions CLOSE, OFF, TRAIL, OFF, OPEN', 'Overhead panel; positions AUTO and MANUAL', 'Left side of the cockpit; positions OPEN, TRAIL, CLOSE'], 1, 'On the right side of the cockpit, five positions: CLOSE, OFF, TRAIL, OFF, OPEN.', S('6.4', 'Cowl Flap Controls')),
  q('ENG-010', 'Use the cowl flap OFF position', 'scenario', 'The cowl flaps have reached the OPEN position you selected. Where does the control normally go next?', ['Leave it in OPEN', 'OFF', 'TRAIL', 'CLOSE'], 1, 'Normally the OFF position is used after the cowl flaps have been positioned to CLOSE or OPEN. (Where to leave it at shutdown differs between GTM 6.4 and 13.3; see the discrepancy note.)', S('6.4', 'Cowl Flap Controls')),
  q('ENG-011', 'Read CHT', 'indication', 'On which cylinders is CHT measured?', ['No. 1 on both engines', 'No. 13 left, No. 3 right', 'No. 3 left, No. 13 right', 'The hottest cylinder, automatically'], 1, 'CHT is measured on No. 13 cylinder of the left engine and No. 3 cylinder of the right engine.', S('6.4', 'Cylinder Head Temperature')),
  q('ENG-012', 'State CHT limits', 'limit', 'What is the CHT red line?', ['220 °C', '232 °C', '245 °C', '260 °C'], 2, 'Normal 90–220 °C; maximum (red line) 245 °C.', S('6.7', 'Cylinder Head Temperature Limits')),
  q('ENG-013', 'Sequence a power increase', 'scenario', 'You are increasing power. In what order do you move the controls?', ['Throttle, propeller, mixture, then readjust the throttle', 'Mixture, propeller, throttle, then readjust mixture', 'Propeller, throttle, mixture, then readjust mixture', 'Mixture, throttle, propeller, then readjust propeller'], 1, 'Increasing: mixture, propeller, throttle, mixture (readjust). Decreasing: throttle, propeller, throttle (readjust), mixture.', S('6.6', 'Power Settings')),
  q('ENG-014', 'Sequence a power reduction', 'scenario', 'You are reducing power. What do you move first?', ['Mixture', 'Propeller', 'Throttle', 'Cowl flaps'], 2, 'Decreasing power: throttle first, then propeller, then readjust throttle, then mixture.', S('6.6', 'Power Settings')),
  q('ENG-015', 'Choose takeoff power', 'mc', 'What is the standard takeoff manifold pressure when weight and runway are not limiting?', ['36 in.', '42 in.', '48 in.', '31 in.'], 1, '42 in. is the standard takeoff setting to preserve engine life; 48 in. maximum may be used in AUTO RICH.', S('6.6', 'Power Settings')),
  q('ENG-016', 'State max takeoff limit', 'limit', 'Maximum takeoff power is 48 in. at 2700 RPM. For how long?', ['30 seconds', '1 minute', '5 minutes', 'No limit'], 1, 'Max T.O. power (1200 HP): 48 in. / 2700 ± 25 RPM, 1 minute.', S('6.7', 'Limitations')),
  q('ENG-017', 'State METO', 'limit', 'What are the METO power settings?', ['48 in. / 2700', '42 in. / 2550', '36 in. / 2350', '31 in. / 2050'], 1, 'METO (1050 HP): 42 in. / 2550 RPM.', S('6.7', 'Limitations')),
  q('ENG-018', 'Apply the square-engine rule', 'scenario', 'In a cruise descent (not final or ILS approach) at 2050 RPM, what manifold pressure rule applies?', ['MP must stay below 20 in.', 'Keep MP equal to or greater than RPM (a square engine)', 'MP 17 in. to silence the horn', 'No rule'], 1, 'On all descents except final and ILS approaches, maintain a square engine: IMP ≥ RPM.', S('6.7', 'Limitations')),
  q('ENG-019', 'Set up a mag check', 'scenario', 'You suspect an ignition problem in cruise. How should mixture and carb heat be set for the magneto check?', ['AUTO LEAN, carb heat HOT', 'AUTO RICH, carb heat COLD', 'EMER RICH, carb heat HOT', 'AUTO LEAN, carb heat COLD'], 1, 'In-flight ignition checks only when a malfunction is suspected: mixture AUTO RICH, carburetor heat COLD.', S('6.6', 'In Flight Ignition Checks')),
];

export const oilQuestions = [
  qo('OIL-001', 'State oil capacities', 'limit', 'What are the oil tank capacity and total system capacity per engine?', ['29 gal and 32 gal', '32 gal and 29 gal', '25 gal and 29 gal', '13 gal and 29 gal'], 0, 'Tank 29 gallons; total system 32 gallons.', S('6.4', 'Oil System - General')),
  qo('OIL-002', 'Explain the feathering reserve', 'flow', 'An oil line leaks and engine oil runs out. Why can the propeller still be feathered?', ['A separate feathering oil tank', 'Engine oil comes from a standpipe; feathering oil from the tank bottom, leaving 2.8 gal', 'The feathering pump uses hydraulic fluid', 'The accumulator holds feathering oil'], 1, 'Engine oil is taken from a standpipe; feathering oil from the bottom of the tank, which assures 2.8 gallons for feathering.', S('6.5', 'Oil Filler Neck')),
  qo('OIL-003', 'Describe the oil pump', 'mc', 'What type of oil pump does each engine have?', ['Single vane pump', 'Three-section gear pump: one pressure, two scavenge', 'Two-section piston pump', 'Electric gear pump'], 1, 'A three-section gear type pump made up of one pressure pump and two scavenge pumps.', S('6.4', 'Oil System - General')),
  qo('OIL-004', 'Locate the oil shutoff selectors', 'identify', 'Where are the oil shutoff valve selectors?', ['Overhead console', 'On the control pedestal next to the left engine fuel tank selector', 'In each nacelle', 'Right side of the cockpit'], 1, 'On the control pedestal next to the left engine fuel tank selector, latched OPEN by a slide latch.', S('6.5', 'Oil Shutoff Valves')),
  qo('OIL-005', 'Explain the oil cooler', 'flow', 'Where is the oil cooler in the system?', ['In the pressure line before the engine', 'In the return line between the engine and its tank', 'Inside the tank', 'In the feathering line'], 1, 'A radiator is in the oil return line between each engine and its oil tank, with a thermostatic control valve.', S('6.5', 'Oil Coolers')),
  qo('OIL-006', 'Interpret low oil quantity light', 'indication', 'The red low oil quantity light comes on. About how much oil is left in that tank?', ['2.8 gal', 'About 13 gal', '29 gal', '20 gal'], 1, 'The red press-to-test light comes on when the tank falls below about 13 gallons.', S('6.6', 'Low Oil Quantity Warning Lights')),
  qo('OIL-007', 'Locate low oil quantity lights', 'identify', 'Where are the low oil quantity lights?', ['Center panel below the oil gauges', 'Pilot’s overhead console, above each prop feather button', 'In the engine warning light cluster', 'On the F/O panel'], 1, 'On the pilot’s overhead console just above the respective prop feather button.', S('6.6', 'Low Oil Quantity Warning Lights')),
  qo('OIL-008', 'State oil quantity for dispatch', 'limit', 'What is the minimum oil quantity for dispatch?', ['13 gal', '20 gal', '29 gal', '32 gal'], 2, 'Minimum for dispatch 29 gallons; minimum for feathering 2.8 gallons.', S('6.7', 'Oil Quantity Limits')),
  qo('OIL-009', 'State oil pressure limits', 'limit', 'What is the maximum oil pressure for any operation?', ['90 psi', '100 psi', '85 psi', '120 psi'], 1, 'Max any operation 100 psi; minimum cruise 65 psi; minimum for power check 55 psi.', S('6.7', 'Oil Pressure Limits')),
  qo('OIL-010', 'State oil temperature limits', 'limit', 'What is the maximum oil temperature for takeoff and climb?', ['90 °C', '100 °C', '105 °C', '120 °C'], 2, 'Max takeoff and climb 105 °C; desired cruise 70–90 °C; minimum for power check 50 °C.', S('6.7', 'Oil Temperature Limits')),
];

export const enginesCoverage = [
  C('6.2', 'Engine description', 'covered', ['eng-overview']),
  C('6.2', 'Starter', 'covered', ['eng-overview']),
  C('6.2', 'Ignition system', 'covered', ['eng-overview']),
  C('6.2', 'Carburetor and air induction', 'covered', ['eng-induction']),
  C('6.2', 'Carburetor mixture control', 'covered', ['eng-induction']),
  C('6.3', 'Exhaust system', 'covered', ['eng-cooling']),
  C('6.3', 'Engine cooling / cowl flaps', 'needs-review', ['eng-cooling'], 'Shutdown position: OPEN (6.4) vs OPEN/OFF, not OPEN (13.3).'),
  C('6.4', 'Residual heat doors', 'covered', ['eng-induction']),
  C('6.4', 'Cylinder head temperature', 'covered', ['eng-cooling']),
  C('6.4', 'Oil system', 'covered', ['oil-components']),
  C('6.5', 'Oil gauges and warning systems', 'needs-review', ['oil-indications'], 'Low oil pressure light 40 psi (6.6) vs 10 psi (6.7).'),
  C('6.6', 'Starting engines', 'partial', ['eng-overview'], 'Refers to the FTM Normal Procedures chapter; not yet read.'),
  C('6.6', 'Power settings', 'covered', ['eng-power']),
  C('6.6', 'In-flight ignition checks', 'covered', ['eng-power']),
  C('6.7', 'Oil system limitations', 'covered', ['oil-indications']),
  C('6.7', 'Engine fuel pressure limits', 'needs-review', ['eng-power'], 'Warning light 12 psi (6.7) vs 10 psi (5.3/5.4).'),
  C('6.7', 'Throttle warning horn 17 in. MP', 'covered', ['gear-warn'], 'Explained in GTM 14.3 as the gear warning horn threshold.'),
  C('6.8', 'Engine operating limitations table', 'needs-review', ['eng-power'], 'Table columns reconstructed from extracted text.'),
  C('6.9', 'Control pedestal diagram', 'covered', ['eng-induction', 'eng-power'], 'Numbered photo shown (also on trim, tail wheel lock and parking brake pages).'),
  C('6.10', 'Oil system', 'covered', ['oil-components'], 'Diagram shown.'),
  C('6.11', 'Oil system diagram', 'covered', ['oil-components'], 'Diagram shown.'),
  C('6.12', 'Carburetor', 'covered', ['eng-induction'], 'Diagram shown.'),
];
