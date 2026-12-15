# Narration audio

The course narrates with recorded neural voices (Piper, open source), not the
browser's synthetic voices. The MP3s are generated, not committed (`public/audio/` is
git-ignored), the same way the manual figures are.

```
npx vite-node scripts/dump-narration.ts narration-texts.json   # text of every clip
python3 -m venv .venv && .venv/bin/pip install piper-tts
# download a voice (.onnx + .onnx.json) into voices/ from https://huggingface.co/rhasspy/piper-voices
.venv/bin/python scripts/make-audio.py en_US-ryan-high         # writes audio/<voice>/*.mp3
```

Copy `audio/<voice>/` to `public/audio/<id>/` (id as listed in `src/data/narrationVoices.ts`),
then `npm run build`. One MP3 per teaching page, question stem, answer choice,
explanation and option letter; file name = clip key with `:` replaced by `_`.
