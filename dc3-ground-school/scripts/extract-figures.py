#!/usr/bin/env python3
"""Extract the real GTM photos and diagrams listed in src/data/figures.json.

The manuals are private, so neither the PDFs nor the extracted images are
committed. Copy the PDFs from Google Drive "/DC-3 Training Materials" into
public/sources/, then run:   npm run figures
(needs Python 3 and PyMuPDF:  pip install pymupdf)

Each entry gives the PDF, the 1-based PDF page and a clip rectangle in PDF
points; the clip is rendered to public/figures/<id>.jpg.
"""
import json, os, sys

try:
    import pymupdf
except ImportError:
    sys.exit('PyMuPDF is required: pip install pymupdf')

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(root, 'public', 'sources')
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(root, 'public', 'figures')
manifest = json.load(open(os.path.join(root, 'src', 'data', 'figures.json')))
os.makedirs(out, exist_ok=True)

done, missing = 0, set()
docs = {}
for fid, e in manifest.items():
    path = os.path.join(src, e['pdf'])
    if not os.path.exists(path):
        missing.add(e['pdf'])
        continue
    doc = docs.setdefault(path, pymupdf.open(path))
    page = doc[e['page'] - 1]
    clip = pymupdf.Rect(e['rect'])
    # small photos are rendered at a higher resolution so they stay sharp when enlarged
    dpi = 300 if clip.width < 250 else 200
    page.get_pixmap(clip=clip, dpi=dpi).save(os.path.join(out, fid + '.jpg'), jpg_quality=85)
    done += 1

print(f'{done} of {len(manifest)} figures written to {out}')
for m in sorted(missing):
    print('  missing PDF:', m)
