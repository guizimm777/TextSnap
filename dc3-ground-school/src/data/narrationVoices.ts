// Natural neural voices recorded for the course. Add a voice by generating its
// audio into public/audio/<id>/ (scripts/make-audio.md) and listing it here.
export interface NarrationVoice { id: string; label: string }
export const VOICES: NarrationVoice[] = [
  { id: 'ryan', label: 'Ryan · US male' },
  { id: 'amy', label: 'Amy · US female' },
];
