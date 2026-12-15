import { ref } from '../helpers';
import { explain } from './index';

const G = ref('GTM-01');
const F1 = ref('FTM-01');
const F2 = ref('FTM-02');
const NT = ref('NOTES');

explain({
  'gen-1': [
    {
      title: 'Why it matters',
      paras: [
        'The DC-3 is certified as a transport category airplane under FAR Part 25, not as a light twin under Part 23. The Flight Training Manual explains the difference: Part 25 defines guaranteed performance under known conditions, including climb after an engine failure. Many light twins certified under Part 23 have no guaranteed single-engine climb at all.',
        'Because it weighs more than 12,500 pounds, flying it as pilot in command needs a type rating. The FTM is written to follow the ATP and Type Rating Practical Test Standards, starting with the oral equipment examination.',
      ],
      sources: [F1('1.7', 'Basic Multi-Engine Flight Theory'), F1('1.15', 'Flight Training Manual')],
    },
  ],
  'gen-1b': [
    {
      title: 'In practice',
      paras: [
        'Treat known-icing approval as a fact about the individual airplane, not about the type. Before an oral or a flight, look at the paperwork for the airplane you will fly and be ready to say whether it is approved for known icing and what ice protection it has.',
      ],
      sources: [G('1.2', 'Aircraft General')],
    },
  ],
  'gen-2': [
    {
      title: 'How it is used',
      paras: [
        'The compartment letters are not just names. Weight and balance is done by compartment: each lettered area has its own maximum load and its own arm. When you see “compartment C” or “compartment H” on a loading form, it means the forward or rear cargo area.',
      ],
      sources: [G('1.2', 'Fuselage'), G('1.8', 'Compartments')],
    },
  ],
  'gen-3': [
    {
      title: 'How it works',
      paras: [
        'The wing is built in three pieces. The center section stays with the fuselage and carries the engines, nacelles, main gear and all four fuel tanks. The outer panels bolt on at each side, with a floating rib at the joint to spread the stresses evenly.',
        'This is why the fuel and the main gear are so close together near the center of the airplane: they hang from the strongest part of the structure.',
      ],
      sources: [G('1.2', 'Wing')],
    },
  ],
  'gen-4': [
    {
      title: 'Why it matters',
      paras: [
        'With the gear retracted, the wheels are not fully covered: the axle rests against rubber fittings in the nacelle. The manual says these fittings support the gear and protect the nacelle structure if the airplane lands with the gear up. It is a design feature, not a procedure: a gear-up landing is still an emergency.',
      ],
      sources: [G('1.2', 'Nacelles')],
    },
  ],
  'gen-5': [
    {
      title: 'On the walkaround',
      paras: [
        'Fabric-covered surfaces can be damaged by hail, hangar rash or a careless hand. The FTM exterior inspection checks each elevator, the rudder and each aileron, including cotter pins, trim rods, ground straps and static wicks, and it reminds you to remove the rudder and elevator control locks.',
      ],
      sources: [G('1.2', 'Flight Controls'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'gen-6': [
    {
      title: 'Why it matters',
      paras: [
        'The vertical tail is large, and the FTM points out what that means on the ground: in a strong crosswind the wind pushes on the tail and tries to turn the airplane into the wind. During high crosswind taxi you may need constant differential power to hold a straight line.',
      ],
      sources: [G('1.2', 'Empennage'), F1('1.26', 'Taxiing')],
    },
  ],
  'gen-7': [
    {
      title: 'Numbers worth knowing',
      paras: [
        'For the oral, the common ones are the 95 ft wing span, the 64 ft 5 in fuselage length and the tire pressures: main gear 55–60 psi and tail wheel 45–50 psi.',
        'Discrepancy: another operator’s study notes give 50 psi “all around” (55 psi per one modifier). Use the GTM values for this course and confirm with your instructor.',
      ],
      sources: [G('1.3', 'Dimensions and Areas'), NT('2')],
    },
  ],
  'gen-8': [
    {
      title: 'Why it matters',
      paras: [
        'About 16 inches of propeller clearance leaves little margin. A low tire or a compressed strut takes clearance away, and so does letting the tail come up too high on takeoff or landing. Check tire pressures and strut extension on the walkaround and keep the tail low enough on the takeoff roll.',
        'The FTM exterior inspection also checks the tail wheel strut, with a minimum of 4 inches of extension.',
      ],
      sources: [G('1.2', 'Aircraft General'), G('1.3', 'Dimensions and Areas'), F2('2.3', 'Exterior Inspection')],
    },
  ],
  'gen-8b': [
    {
      title: 'How to use it',
      paras: [
        'The turning radius matters because the DC-3 is a tail wheel airplane that turns by pivoting around one main wheel. The FTM warns not to let the inside wheel stop completely during a sharp turn: the weight of the airplane can damage the tire or strut. Make square, slow turns instead.',
      ],
      sources: [G('1.7', 'Turning Radius'), F1('1.26', 'Taxiing')],
    },
  ],
  'gen-9': [
    {
      title: 'How it works',
      paras: [
        'Every item on the nose-heavy list adds drag or changes the downwash over the tail. Expect to retrim each time you lower flaps or gear, open the cowl flaps, or lose an engine. Because elevator trim is sensitive, use small inputs and let the airplane settle before adding more.',
        'The FTM sequence for any change is pitch, power, then trim: set the attitude with the control wheel, set the power, then trim away the remaining pressure.',
      ],
      sources: [G('1.3', 'Trim'), F1('1.10', 'Basic Instrument Flight'), F1('1.30', 'Normal and Crosswind Takeoff')],
    },
    {
      title: 'Checkride tip',
      paras: [
        'On a two-engine go-around, the FTM warns that elevator trim must be adjusted immediately from the landing setting when the CG is between 11% and 16% MAC. Be ready for the nose to rise when you add power.',
      ],
      sources: [F2('2.9', 'Two Engine Go-around')],
    },
  ],
  'gen-10': [
    {
      title: 'In the checkride',
      paras: [
        'The type rating checkride requires approaches to stalls in three configurations (clean, dirty and approach), one of them in a 15–30 degree bank, and none below 3000 ft above field elevation. Announce the first sign of the stall and recover.',
        'The FTM recovery is the same for every configuration: maximum power, wings level, pitch to level, flaps up, positive rate, gear up, accelerate to V2 (84 KIAS), then climb at 84–95 KIAS back to the entry altitude.',
      ],
      sources: [F1('1.39', 'Approaches to Stalls'), F1('1.40', 'Approaches to Stalls')],
    },
    {
      title: 'Why power-on stalls are different',
      paras: [
        'The GTM says a power-on stall comes well below the chart speeds and with a definite tendency to roll. The FTM adds a warning: if an engine fails near the stall with takeoff power on both engines and a high nose, the airplane will roll hard toward the dead engine. If that happens, close both throttles and recover to wings level.',
      ],
      sources: [G('1.3', 'Stalls'), F1('1.39', 'Approaches to Stalls')],
    },
  ],
  'gen-11': [
    {
      title: 'Why it matters',
      paras: [
        'The load limits are modest: +2.83 G with flaps up and +1.58 G with flaps down. A steep, tight turn can approach these numbers quickly in a heavy airplane, which is why the manual warns against high acceleration loads in steep turns.',
      ],
      sources: [G('1.4', 'Load Limits')],
    },
  ],
  'gen-12': [
    {
      title: 'How the speeds fit together',
      paras: [
        'Think of a normal flight in speeds: climb at 115 KIAS, hold at 105–120, fly an instrument approach at 105, final at 88–100, and cross the fence at 84.',
        'The FTM adds the pattern technique: keep at least 105 knots in maneuvering turns with no more than 15 degrees of bank, slow to 97 knots or less on or just after the turn to final so you can extend flaps, and cross the airport boundary at 84 knots.',
      ],
      sources: [G('1.3', 'Operations Speeds'), F2('2.9', 'Approach and Landing Notes')],
    },
    {
      title: 'Callouts',
      paras: [
        'On every approach the pilot not flying calls out airspeed if it drops below 90 knots once stabilized on final, and calls airspeed and altitude at 500 ft above field elevation.',
      ],
      sources: [F2('2.9', 'Airspeed and Altitude')],
    },
  ],
  'gen-13': [
    {
      title: 'How it works',
      paras: [
        'The FTM explains each speed using its Part 25 definition. VMC (76 KIAS) is the lowest speed at which you can keep control with the critical engine failed, using up to 5 degrees of bank. V1, VR and V2 are all 84 KIAS, so V2 is only 8 knots above VMC.',
        'On the DC-3 the right engine is the critical engine, because of the direction the propellers turn.',
      ],
      sources: [G('1.4', 'Speeds'), F1('1.8', 'Definitions'), F1('1.9', 'DC-3 Speeds')],
    },
    {
      title: 'Why VMC moves',
      paras: [
        'VMC was set at maximum takeoff weight, full aft CG and full power on the operating engine. The FTM says lighter weight, a more forward CG or less power usually lower it. Flying out of trim, or with the wings level instead of 5 degrees of bank toward the good engine, raises it. Wings level with the ball centered has raised VMC by as much as 20 knots in some airplanes.',
        'VMC also drops as altitude increases, because the engine makes less thrust. At altitude the airplane may stall before reaching VMC, so be careful not to stall with full power on one engine.',
      ],
      sources: [F1('1.9', 'DC-3 Speeds'), F1('1.10', 'VMC')],
    },
  ],
  'gen-14': [
    {
      title: 'Using the flap and gear speeds',
      paras: [
        'There are three flap speeds to remember: 135 KIAS for the first flaps, 99 for half flaps, and 97 for more than half. That is why the FTM has you slow to 97 knots or less on or right after the turn to final: it lets you set any flap position.',
        'For the gear, you may extend it up to 148 KIAS (VLE) but fly with it down only up to 126 (VLO).',
      ],
      sources: [G('1.4', 'Speeds'), F1('1.9', 'DC-3 Speeds'), F2('2.9', 'Approach and Landing Notes')],
    },
  ],
  'gen-15': [
    {
      title: 'Why it matters',
      paras: [
        'With flaps down the positive limit drops from +2.83 G to +1.58 G. Avoid steep, loaded turns and abrupt pull-ups in the landing configuration, for example during a go-around or while maneuvering low with flaps extended.',
      ],
      sources: [G('1.4', 'Load Limits')],
    },
  ],
  'gen-16': [
    {
      title: 'In practice',
      paras: [
        'The 13-knot crosswind figure is the maximum under normal conditions. It is not a demonstrated limit: the critical crosswind component has not been determined. The FTM technique for a strong crosswind is half flaps or less, the upwind wing held down, touching down on the upwind wheel first, then the downwind wheel, and only then letting the tail settle.',
        'For takeoff in a direct crosswind, the FTM recommends full aileron into the wind at the start of the roll, reducing it as speed builds.',
      ],
      sources: [G('1.4', 'Crosswind Limits'), F1('1.55', 'Normal and Crosswind Approaches and Landings'), F1('1.30', 'Normal and Crosswind Takeoff')],
    },
  ],
});
