// Media inventory: assets the course needs but does not have yet, and why.
import type { MissingAsset } from '../types';

export const MISSING_ASSETS: MissingAsset[] = [
  {
    id: 'all-photos',
    what: 'Photos and diagrams embedded in the GTM chapter PDFs (e.g. fuel strainer, selector valve, gauges, system schematics).',
    reason:
      'This build environment could read the manuals’ text through the Dropbox connector, but its network policy blocks Dropbox’s file-download host, so the page images could not be extracted. Diagram callouts and switch labels were therefore not visually verified against the printed figures.',
    usedInstead: 'A “Manual figure” card on the page that opens the exact source page, plus schematic drawings built only from relationships stated in the text.',
  },
  {
    id: '3d-models',
    what: 'Interactive 3D models of components and installations.',
    reason: 'No verified geometry (dimensioned drawings or photogrammetry) is available in the source set. Building 3D models would mean guessing at shapes and locations.',
    usedInstead: 'Animated 2D step-through schematics where the text establishes the flow or logic (fuel, electrical buses, feathering, hydraulics, gear, de-ice cycle, heater protection, static and vacuum systems), and labeled zone maps for locations.',
  },
  {
    id: 'recorded-narration',
    what: 'Recorded narration audio.',
    reason: 'No recorded audio was supplied.',
    usedInstead: 'Browser text-to-speech reading each page’s narration script. Pages can carry an audio URL later without code changes.',
  },
  {
    id: 'large-files',
    what: 'dc-3-oral-exam.ppt (75 MB), Hamilton Standard Propeller Training manual.pdf (56 MB), DC3 W&B Document.pdf (8.7 MB).',
    reason: 'Larger than the 5 MB text-extraction limit of the Dropbox connector, and not downloadable from this environment.',
    usedInstead: 'Not used as sources yet. Listed in the source inventory for a later pass.',
  },
];
