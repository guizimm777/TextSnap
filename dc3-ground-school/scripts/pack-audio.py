"""Pack per-clip MP3s into one file per chapter: python3 scripts/pack-audio.py <audio/voice dir> <out dir> narration-packs.json"""
import sys, os, json
src, out, packmap = sys.argv[1:4]
pm = json.load(open(packmap))  # clip key -> pack id
os.makedirs(out, exist_ok=True)
packs, clips, bufs = {}, {}, {}
for key, pid in pm.items():
    f = os.path.join(src, key.replace(':', '_') + '.mp3')
    data = open(f, 'rb').read()
    b = bufs.setdefault(pid, bytearray())
    clips[key] = [pid, len(b), len(data)]
    b.extend(data)
for pid, b in bufs.items():
    name = f'{pid}-pack.mp3'
    open(os.path.join(out, name), 'wb').write(b)
    packs[pid] = name
json.dump({'packs': packs, 'clips': clips}, open(os.path.join(out, 'index.json'), 'w'))
print(len(clips), 'clips in', len(packs), 'packs')
