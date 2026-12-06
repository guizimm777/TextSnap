// Inventory of /DC-3 Training Materials in the learner's Dropbox (47 files, no subfolders),
// as listed on 2026-12-06. "use" says how the course treats each file.
export interface InventoryItem {
  file: string;
  kind: 'manual' | 'checklist' | 'weight-balance' | 'study' | 'reference' | 'paperwork';
  scope: 'generic' | 'N345VJ' | 'N2805J' | 'unknown';
  date: string;
  size: string;
  use: 'source' | 'excluded-aircraft-specific' | 'too-large' | 'not-yet-used' | 'not-technical';
  note?: string;
}

const g = (file: string, kind: InventoryItem['kind'], date: string, size: string, use: InventoryItem['use'], note?: string, scope: InventoryItem['scope'] = 'generic'): InventoryItem => ({ file, kind, date, size, use, note, scope });

export const INVENTORY: InventoryItem[] = [
  ...[
    ['GTM-00-050130-Preface.pdf', '1-30-05', '73 KB'],
    ['GTM-01-050130-Aircraft-Gen.pdf', '1-30-05', '261 KB'],
    ['GTM-02-050130-Electrical.pdf', '1-30-05', '166 KB'],
    ['GTM-03-050130-Lighting.pdf', '1-30-05', '78 KB'],
    ['GTM-04-050130-Warning-Sys.pdf', '1-30-05', '76 KB'],
    ['GTM-05-050130-Fuel-System.pdf', '1-30-05', '250 KB'],
    ['GTM-06-050221-Powerplant.pdf', '2-21-05', '502 KB'],
    ['GTM-07-050130-Propeller.pdf', '1-30-05', '248 KB'],
    ['GTM-08-050130-Fire-Prot.pdf', '1-30-05', '107 KB'],
    ['GTM-09-050130-Pneumatics.pdf', '1-30-05', '51 KB'],
    ['GTM-10-050130_IceRain.pdf', '1-30-05', '149 KB'],
    ['GTM-11-050130-environmental.pdf', '1-30-05', '136 KB'],
    ['GTM-12-050130-Press.pdf', '1-30-05', '49 KB'],
    ['GTM-13-050130-Hydraulics.pdf', '1-30-05', '274 KB'],
    ['GTM-14-050130-LGearBrakes.pdf', '1-30-05', '277 KB'],
    ['GTM-15-050130-Flt-Controls.pdf', '1-30-05', '80 KB'],
    ['GTM-16-050130-Avionics.pdf', '1-30-05', '154 KB'],
    ['GTM-17-050130-MiscSystems.pdf', '1-30-05', '55 KB'],
    ['GTM-18-050301-WtBal.pdf', '3-1-05', '245 KB'],
    ['GTM-19-050221-Performance.pdf', '2-21-05', '94 KB'],
  ].map(([f, d, s]) => g(f, 'manual', d, s, 'source', 'Ground Training Manual chapter (text extracted via Dropbox; figures not extracted).')),
  g('FTM01.040704.pdf', 'manual', '7-4-04', '4.0 MB', 'source', 'Flight Training Manual part 1: training introduction and checkride (PTS) maneuvers. Used for the lesson explanations.'),
  g('FTM02.040704.pdf', 'manual', '7-4-04', '610 KB', 'source', 'Flight Training Manual part 2: normal procedures. Used for the lesson explanations.'),
  g('FTM03.040704.pdf', 'manual', '7-4-04', '491 KB', 'source', 'Flight Training Manual part 3: emergency procedures. Used for the lesson explanations.'),
  g('Pre-FlightChecklist-050221.pdf', 'checklist', '2-21-05', '104 KB', 'not-yet-used'),
  g('NormalChecklist-050221.pdf', 'checklist', '2-21-05', '118 KB', 'source', 'Normal procedures chapter. Pages unnumbered.'),
  g('DC-3-EMER-CHECKIST.pdf', 'checklist', '3-15-00', '114 KB', 'source', 'Emergency procedures chapter. Pages unnumbered.'),
  g('DC-3 - N345VJ Normal Checklist rev. original 1-2023.pdf', 'checklist', '1-2023', '189 KB', 'excluded-aircraft-specific', 'Superseded by rev. 1.', 'N345VJ'),
  g('DC-3 - N345VJ Normal Checklist rev. original 1-2023.docx', 'checklist', '1-2023', '93 KB', 'excluded-aircraft-specific', undefined, 'N345VJ'),
  g('DC-3 - N345VJ Normal Checklist rev. 1, 3-2024.pdf', 'checklist', '3-2024', '189 KB', 'excluded-aircraft-specific', undefined, 'N345VJ'),
  g('DC-3 - N345VJ Normal Checklist rev. 1, 3-2024.docx', 'checklist', '3-2024', '94 KB', 'excluded-aircraft-specific', undefined, 'N345VJ'),
  g('CHECKLIST REVISION COMPARISON - 3-2024.docx', 'checklist', '3-2024', '67 KB', 'excluded-aircraft-specific', undefined, 'N345VJ'),
  g('N345VJ Weight & Balance Calculator rev. original 2-3-2023.xls', 'weight-balance', '2-2023', '74 KB', 'excluded-aircraft-specific', undefined, 'N345VJ'),
  g('N345VJ Weight & Balance Calculator rev. original 2-3-2023.xlsx', 'weight-balance', '2-2023', '37 KB', 'excluded-aircraft-specific', undefined, 'N345VJ'),
  g('N2805J Weight & Balance.xls', 'weight-balance', '3-2024', '58 KB', 'excluded-aircraft-specific', 'Different aircraft.', 'N2805J'),
  g('DC3 W&B.xls 09-2022.xls', 'weight-balance', '9-2022', '76 KB', 'excluded-aircraft-specific', 'Aircraft-specific loading data.', 'unknown'),
  g('DC3 W&B.xls 09-2022.xlsx', 'weight-balance', '9-2022', '36 KB', 'excluded-aircraft-specific', undefined, 'unknown'),
  g('DC3 W&B Document.pdf', 'weight-balance', '7-2022', '8.7 MB', 'too-large', 'Over the 5 MB extraction limit.', 'unknown'),
  g('Aircraft Specification.pdf', 'reference', '9-2021', '69 KB', 'not-yet-used', 'Likely an individual aircraft’s specification; check before use.', 'unknown'),
  g('Boeing DC3 Propeller Feathering.pdf', 'reference', '9-2021', '2.2 MB', 'source', 'Boeing AOL 3-014 and Flight Operations Bulletin DC-3-98-01 (scanned; read by OCR). Used in the propeller and emergency explanations.'),
  g('Hamilton Standard Propeller Training manual.pdf', 'reference', '3-2024', '56 MB', 'too-large'),
  g('dc-3-oral-exam.ppt', 'study', '3-2024', '75 MB', 'too-large'),
  g('DC-3 Study Notes.pdf', 'study', '4-2015', '1.6 MB', 'source', 'Another operator’s C-47/DC-3 study notes (scanned; read by OCR). Used selectively in explanations, always labeled; where it differs from the GTM the difference is flagged and the GTM governs.'),
  g('DC-3 Questions.pdf', 'study', '4-2015', '324 KB', 'not-yet-used'),
  g('DC-3 FAR 61.58 documentation.pdf', 'paperwork', '7-2013', '125 KB', 'not-technical'),
  g('61.58 Letter from John Boatright.pdf', 'paperwork', '7-2013', '1.4 MB', 'not-technical'),
  g('Boatright email 61.58.pdf', 'paperwork', '7-2013', '60 KB', 'not-technical'),
];
