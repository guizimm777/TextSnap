// Schematic drawings. Each is drawn only from relationships stated in the source
// text (which spar, which panel); none claims physical dimensions. Coordinates use
// a 1000 × 600 box so hotspot percentages map directly (x% × 10, y% × 6).
import type { FC } from 'react';

type D = FC<{ highlight?: string | null }>;

const hl = (on: boolean) => (on ? 'var(--hl)' : undefined);

const Defs = () => (
  <defs>
    <linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#cfd6dd" /><stop offset=".5" stopColor="#9aa5af" /><stop offset="1" stopColor="#6f7a85" />
    </linearGradient>
    <linearGradient id="gTank" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#bcd8f4" stopOpacity=".95" /><stop offset="1" stopColor="#7fb2e8" stopOpacity=".95" />
    </linearGradient>
    <radialGradient id="gProp" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#fff" stopOpacity=".0" /><stop offset="1" stopColor="#9fb4c8" stopOpacity=".28" />
    </radialGradient>
    <filter id="dShadow" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="4" stdDeviation="5" floodOpacity=".35" /></filter>
  </defs>
);

const FuelTanksPlan: D = ({ highlight }) => (
  <svg viewBox="0 0 1000 600" className="drawing" role="img" aria-label="Plan view of the wing center section with four fuel tanks">
    <Defs />
    <text x="500" y="40" textAnchor="middle" className="d-note">FORWARD ↑</text>
    {/* outer wing panels, tapered, and tail surfaces (decorative; not to scale) */}
    <g filter="url(#dShadow)" opacity=".9">
      <path d="M80 170 L8 205 L8 455 L80 490 Z" fill="url(#gMetal)" stroke="#55606b" />
      <path d="M920 170 L992 205 L992 455 L920 490 Z" fill="url(#gMetal)" stroke="#55606b" />
      <path d="M440 520 L330 560 L330 590 L440 580 Z M560 520 L670 560 L670 590 L560 580 Z" fill="url(#gMetal)" stroke="#55606b" />
    </g>
    {/* propeller discs */}
    <ellipse cx="185" cy="66" rx="62" ry="10" fill="url(#gProp)" stroke="#7d8a97" strokeDasharray="4 4" />
    <ellipse cx="815" cy="66" rx="62" ry="10" fill="url(#gProp)" stroke="#7d8a97" strokeDasharray="4 4" />
    {/* wing center section */}
    <rect x="80" y="170" width="840" height="320" rx="20" className="d-struct" />
    {/* fuselage */}
    <rect x="440" y="60" width="120" height="520" rx="50" className="d-body" />
    <text x="500" y="330" textAnchor="middle" className="d-label" transform="rotate(-90 500 330)">FUSELAGE</text>
    {/* nacelles */}
    <rect x="150" y="90" width="70" height="440" rx="30" className="d-body" />
    <rect x="780" y="90" width="70" height="440" rx="30" className="d-body" />
    <text x="185" y="80" textAnchor="middle" className="d-note">L nacelle</text>
    <text x="815" y="80" textAnchor="middle" className="d-note">R nacelle</text>
    {/* spars */}
    {[[198, 'fs', 'front spar'], [330, 'cs', 'center spar'], [462, 'rs', 'rear spar']].map(([y, id, t]) => (
      <g key={id as string}>
        <line x1="80" x2="920" y1={y as number} y2={y as number} className="d-spar" stroke={hl(highlight === id) } />
        <text x="925" y={(y as number) - 6} className="d-note" textAnchor="end">{t as string}</text>
      </g>
    ))}
    {/* tanks */}
    <rect x="235" y="208" width="190" height="112" rx="10" className="d-tank" fill={hl(highlight === 'lm')} />
    <rect x="575" y="208" width="190" height="112" rx="10" className="d-tank" fill={hl(highlight === 'rm')} />
    <rect x="235" y="340" width="190" height="112" rx="10" className="d-tank aux" fill={hl(highlight === 'la')} />
    <rect x="575" y="340" width="190" height="112" rx="10" className="d-tank aux" fill={hl(highlight === 'ra')} />
  </svg>
);

const CockpitZones: D = ({ highlight }) => {
  const z = (id: string, x: number, y: number, w: number, h: number, t: string) => (
    <g key={t}>
      <rect x={x} y={y} width={w} height={h} rx="12" className="d-zone" fill={hl(highlight === id)} />
      <text x={x + 8} y={y + 22} className="d-note">{t}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 1000 600" className="drawing" role="img" aria-label="Cockpit zone map">
      {z('primer', 360, 40, 280, 160, 'Overhead console')}
      {z('boost', 650, 20, 200, 100, 'Right overhead switch panel')}
      {z('cap', 40, 230, 280, 200, 'Captain’s instrument panel')}
      {z('press', 340, 230, 320, 200, 'Center instrument panel')}
      {z('qty', 680, 230, 280, 200, 'First Officer’s instrument panel')}
      {z('sel', 400, 440, 200, 150, 'Control pedestal')}
      <text x="500" y="595" textAnchor="middle" className="d-note">zone map · not a panel drawing</text>
    </svg>
  );
};


const PedestalZones: D = ({ highlight }) => {
  const z = (id: string, x: number, y: number, w: number, h: number, t: string) => (
    <g key={id}>
      <rect x={x} y={y} width={w} height={h} rx="10" className="d-zone" fill={hl(highlight === id)} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" className="d-note">{t}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 1000 600" className="drawing" role="img" aria-label="Control pedestal zone map, seen from behind the pilots">
      <text x="500" y="30" textAnchor="middle" className="d-note">FORWARD ↑ · Captain left, First Officer right</text>
      {z('top', 380, 60, 240, 230, 'Pedestal (throttle quadrant)')}
      {z('lside', 180, 80, 180, 210, 'Left side of pedestal')}
      {z('rside', 640, 80, 180, 210, 'Right side of pedestal')}
      {z('lower', 300, 320, 400, 200, 'Lower panel of pedestal')}
      <line x1="500" y1="330" x2="500" y2="510" className="d-spar" />
      <text x="400" y="545" textAnchor="middle" className="d-note">left half</text>
      <text x="600" y="545" textAnchor="middle" className="d-note">right half</text>
      <text x="500" y="590" textAnchor="middle" className="d-note">zone map · not a panel drawing</text>
    </svg>
  );
};


const AnnunciatorZones: D = ({ highlight }) => {
  const z = (id: string, x: number, y: number, w: number, h: number, t: string) => (
    <g key={id}>
      <rect x={x} y={y} width={w} height={h} rx="12" className="d-zone" fill={hl(highlight === id)} />
      <text x={x + w / 2} y={y + 26} textAnchor="middle" className="d-note">{t}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 1000 600" className="drawing" role="img" aria-label="Where the twelve warning lamps are">
      {z('ovh', 330, 30, 340, 150, 'Overhead panel (near ignition master)')}
      {z('cap', 40, 240, 420, 320, 'Captain’s lower sub panel')}
      {z('fo', 540, 240, 420, 320, 'First Officer’s lower sub panel')}
      <text x="500" y="590" textAnchor="middle" className="d-note">zone map · lamp positions within each panel are not stated in the text</text>
    </svg>
  );
};

// Illustration supplied by the course author (not extracted from a manual).
const FuelTanksImage: D = () => (
  <img src="./drawings/fuel-tanks.jpg" alt="Plan view of the DC-3 with the four fuel tanks outlined: left and right main 210 US gal each, left and right aux 201 US gal each" className="drawing" style={{ width: '100%', display: 'block' }} />
);

export const DRAWINGS: Record<string, D> = {
  annunciatorZones: AnnunciatorZones,
  pedestalZones: PedestalZones,
  fuelTanksPlan: FuelTanksPlan,
  fuelTanksImage: FuelTanksImage,
  cockpitZones: CockpitZones,
};

export function registerDrawing(name: string, d: D) {
  DRAWINGS[name] = d;
}
