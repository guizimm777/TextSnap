import { useEffect, useState } from 'react';
import { narrator } from '../lib/narration';
import { VOICES } from '../data/narrationVoices';

/** Persistent narration controls. Narration never blocks navigation. */
export default function NarrationBar({ pageKey, text, clips, transcriptOpen, onTranscript }: {
  pageKey: string; text: string; clips: string[]; transcriptOpen: boolean; onTranscript: () => void;
}) {
  const [s, setS] = useState({ enabled: narrator.enabled, state: narrator.state, key: narrator.key as string | null, missing: false });
  useEffect(() => narrator.subscribe(setS) as unknown as () => void, []);
  const [voiceId, setVoiceId] = useState(narrator.voice);
  const [rate, setRate] = useState(narrator.rate);
  const playingHere = s.key === pageKey;

  const toggle = () => {
    const on = !s.enabled;
    narrator.setEnabled(on);
    if (on && clips.length) narrator.play(pageKey, clips); // the click is the user gesture browsers require
  };

  return (
    <div className="narr" role="group" aria-label="Narration">
      <button className={`narr-switch ${s.enabled ? 'on' : ''}`} role="switch" aria-checked={s.enabled} onClick={toggle} data-testid="narr-toggle">
        <span className="knob" /> Narration {s.enabled ? 'On' : 'Off'}
      </button>
      <button
        className="narr-btn"
        disabled={!clips.length}
        onClick={() => (playingHere && s.state === 'playing' ? narrator.pause() : playingHere && s.state === 'paused' ? narrator.resume() : narrator.play(pageKey, clips))}
        aria-label={playingHere && s.state === 'playing' ? 'Pause' : 'Play'}
        data-testid="narr-play"
      >
        {playingHere && s.state === 'playing' ? '❚❚ Pause' : '▶ Play'}
      </button>
      <button className="narr-btn" disabled={!clips.length} onClick={() => narrator.play(pageKey, clips)} aria-label="Replay" data-testid="narr-replay">↺ Replay</button>
      <button className={`narr-btn ${transcriptOpen ? 'on' : ''}`} onClick={onTranscript} aria-pressed={transcriptOpen} disabled={!clips.length}>Transcript</button>
      <select className="narr-voice" aria-label="Narration voice" value={voiceId} data-testid="narr-voice"
        onChange={(e) => { narrator.setVoice(e.target.value); setVoiceId(e.target.value); if (clips.length) narrator.play(pageKey, clips); }}>
        {VOICES.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
      </select>
      <select className="narr-voice" aria-label="Narration speed" value={rate} data-testid="narr-rate"
        onChange={(e) => { const r = Number(e.target.value); narrator.setRate(r); setRate(r); }}>
        {[0.85, 1, 1.15, 1.3].map((r) => <option key={r} value={r}>{r === 1 ? 'Normal speed' : `${r}×`}</option>)}
      </select>
      {s.missing && <span className="muted small" role="status">Narration audio for this page is not available.</span>}
      
    </div>
  );
}
