import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-18');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const NT = ref('NOTES');

explain({
  'wb-1': [
    {
      title: 'Why it matters on a tail-dragger',
      paras: [
        'CG matters for control in the air, and on the DC-3 it also matters on the ground. The FTM points out that the most unfavorable CG for VMC is an aft CG, so an aft-loaded airplane has less margin after an engine failure.',
        'The FTM makes the First Officer responsible for checking the weight and balance and the Captain for making sure it is within limits.',
      ],
      sources: [G('18.2', 'Introduction'), F1('1.8', 'Takeoff Path'), F2('2.2', 'Preflight Procedures'), F1('1.14', 'Responsibilities of the PIC')],
    },
    {
      title: 'Empty weight terms',
      paras: [
        'The FTM defines Basic Empty Weight as including hydraulic fluid and unusable fuel (5 gallons per tank). Basic Operating Weight adds standard allowances for crew, flight kit, tools, extra hydraulic fluid and tie-downs.',
      ],
      sources: [F1('1.14', 'Weight and Balance')],
    },
  ],
  'wb-2': [
    {
      title: 'In practice',
      paras: [
        'The results of the form go straight onto the checklist. After the paperwork, both pilots record the takeoff weight, % MAC, the elevator trim setting and the ambient manifold pressure. A copy of the weight and balance and the passenger manifest stays with ground personnel.',
      ],
      sources: [G('18.2', 'Weight and Balance Form'), F2('2.4', 'Before Start'), F1('1.14', 'Weight and Balance')],
    },
  ],
  'wb-3': [
    {
      title: 'A discrepancy to know',
      paras: [
        'The GTM structural limits are 25,200 lb for both takeoff and landing. Another operator’s weight and balance manifest shows 26,900 lb for both, and their study notes give 26,000 lb as the C-47 design gross weight. These are different airplanes and certifications. For this course use 25,200 lb, and always use the limits in your own airplane’s AFM.',
      ],
      sources: [G('18.2', 'Structural Weight Limits'), NT('21'), NT('13')],
    },
  ],
  'wb-4': [
    {
      title: 'How to think about it',
      paras: [
        'Each of the four limits protects something different: the structure, the runway and climb out at departure, the landing at destination, and terrain clearance en route. Work out all four and take the lowest.',
        'Climb performance matters most after an engine failure. The FTM reminds you that departure procedures may require more than the standard climb gradient, which may not permit a safe takeoff at some weights. Check the departure procedure before you plan the load.',
      ],
      sources: [G('18.2', 'Gross Takeoff Weight Limitations'), F1('1.10', 'Obstacle Clearance')],
    },
  ],
  'wb-5': [
    {
      title: 'How it is used',
      paras: [
        'The CG range runs from 11% to 28% MAC; the % MAC formula on a later page adds 11 to a share of that 17-point span. After loading, % MAC also sets the takeoff trim.',
      ],
      sources: [G('18.2', 'Center of Gravity Limits'), G('18.5', 'Percent MAC')],
    },
  ],
  'wb-6': [
    {
      title: 'Why compartment limits exist',
      paras: [
        'Each compartment limit protects the floor structure in that area. A load can be within the airplane’s weight and CG limits and still overload one compartment. Check each one separately, and secure all cargo.',
      ],
      sources: [G('18.2', 'Compartment Limits'), G('18.3', 'Compartment Limits')],
      basis: 'background',
    },
  ],
  'wb-7': [
    {
      title: 'Why the ballast is at the back',
      paras: [
        'Station 580 is in compartment H, far aft. The GTM uses the water drum on flights with no cargo or payload, when ballast is needed for an acceptable CG. Weight that far aft has a long arm, so a modest amount moves the CG a lot. The Before Start checklist confirms “Aft ballast – secure”, and the interior inspection confirms it is on board.',
      ],
      sources: [G('18.2', 'Ballast'), F2('2.2', 'Interior Inspection'), F2('2.4', 'Before Start')],
    },
  ],
  'wb-8': [
    {
      title: 'Why moments',
      paras: [
        'A moment is weight times distance from a reference point. Adding up moments lets you find the CG of the whole load. The forward and aft limits are given as moments that change with gross weight, so check your total moment against the limits for your weight.',
      ],
      sources: [G('18.2', 'Moment Limits'), G('18.6', 'Quick Reference')],
    },
  ],
  'wb-9': [
    {
      title: 'Practice tip',
      paras: [
        'Work the example yourself once with a calculator, then try a different loaded moment. If the answer falls outside 11–28%, the load is out of limits.',
      ],
      sources: [G('18.5', 'Percent MAC')],
    },
  ],
  'wb-10': [
    {
      title: 'Why it matters',
      paras: [
        'Takeoff trim depends on CG. The FTM adds a related warning for a two-engine go-around: when the CG is between 11% and 16% MAC, elevator trim must be adjusted immediately from the landing setting.',
      ],
      sources: [G('18.5', 'Elevator Trim Setting'), F2('2.9', 'Two Engine Go-around')],
    },
  ],
});
