// Media inventory: assets the course needs but does not have yet, and why.
import type { MissingAsset } from '../types';

export const MISSING_ASSETS: MissingAsset[] = [
  {
    id: 'all-photos',
    what: 'Photos and diagrams from the GTM chapter PDFs (55 pictures: engine, cowl flaps, exhaust, oil system, fuel strainer, selector valve and placard, gauges, control pedestal, electrical, hydraulic, feathering, de-ice, heater, fire detection, vacuum and radio power diagrams, gear latch and safety pin).',
    reason:
      'They are extracted from the manuals, which are private, and the repository is public, so the images are not committed. Each one is listed with its exact page and crop in src/data/figures.json and produced locally by “npm run figures” from the PDFs in public/sources/. Some GTM pages print a caption with no picture in the PDF (cargo door unsafe, gear and fire warning lights on GTM 4.3); those cannot be extracted.',
    usedInstead: 'Without the extracted files, each page shows a “Manual figure” card that opens the exact source page.',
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
    reason: 'Larger than the 5 MB text-extraction limit of the Dropbox connector, and not yet reviewed.',
    usedInstead: 'Not used as sources yet. Listed in the source inventory for a later pass.',
  },
];
