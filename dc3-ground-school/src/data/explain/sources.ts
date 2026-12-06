// Extra sources used by the explanations: Flight Training Manual, study notes, Boeing letter.
import { addSource } from '../sources';

const DIR = '/DC-3 Training Materials/';
const ftm = (id: string, n: number, file: string, title: string) =>
  addSource({ id, title: `DC-3 Flight Training Manual — ${title}`, file, dropboxPath: DIR + file, revision: '4-07-04', pageMap: { kind: 'chapter', chapter: n } });

ftm('FTM-01', 1, 'FTM01.040704.pdf', 'Training Introduction and PTS');
ftm('FTM-02', 2, 'FTM02.040704.pdf', 'Normal Procedures');
ftm('FTM-03', 3, 'FTM03.040704.pdf', 'Emergency Procedures');
addSource({
  id: 'NOTES', title: 'C-47/DC-3 Study Notes (another operator’s notes)', file: 'DC-3 Study Notes.pdf', dropboxPath: DIR + 'DC-3 Study Notes.pdf', revision: '4-2015',
  pageMap: { kind: 'identity' },
  notes: 'Scanned typed and handwritten notes from a C-47 operator, read by OCR. Not the GTM: where they differ, the GTM governs.',
});
addSource({
  id: 'AOL', title: 'Boeing All Operator Letter AOL 3-014: Propeller Feathering', file: 'Boeing DC3 Propeller Feathering.pdf', dropboxPath: DIR + 'Boeing DC3 Propeller Feathering.pdf', revision: '3-3-98',
  pageMap: { kind: 'identity' }, notes: 'Scanned; read by OCR.',
});
