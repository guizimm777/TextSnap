import { useEffect, useState } from 'react';
import { load, save } from '../lib/storage';
import { narrator, pickVoice, voicesEn } from '../lib/narration';

/** Persistent narration controls. Narration never blocks navigation. */
export default function NarrationBar({ pageKey, text, transcriptOpen, onTranscript }: {
  pageKey: string; text: string; transcriptOpen: boolean; onTranscript: () => void;
}) {
  const [s, setS] = useState({ enabled: narrator.enabled, state: narrator.state, key: narrator.key as string | null });
  useEffect(() => narrator.subscribe(setS) as unknown as () => void, []);
  const [voices, setVoices] = useState(voicesEn());
  const [voiceId, setVoiceId] = useState(pickVoice()?.voiceURI ?? '');
  const [rate, setRate] = useState(load<number>('narrRate', 0.95));
  useEffect(() => {
    if (!narrator.supported) return;
    const u = () => { setVoices(voicesEn()); setVoiceId(pickVoice()?.voiceURI ?? ''); };
    window.speechSynthesis.addEventListener?.('voiceschanged', u);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', u);
  }, []);
  const playingHere = s.key === pageKey;

  const toggle = () => {
    const on = !s.enabled;
    narrator.setEnabled(on);
    if (on && text) narrator.play(pageKey, text); // the click is the user gesture browsers require
  };

  return (
    <div className="narr" role="group" aria-label="Narration">
      <button className={`narr-switch ${s.enabled ? 'on' : ''}`} role="switch" aria-checked={s.enabled} onClick={toggle} data-testid="narr-toggle">
        <span className="knob" /> Narration {s.enabled ? 'On' : 'Off'}
      </button>
      <button
        className="narr-btn"
        disabled={!text}
        onClick={() => (playingHere && s.state === 'playing' ? narrator.pause() : playingHere && s.state === 'paused' ? narrator.resume() : narrator.play(pageKey, text))}
        aria-label={playingHere && s.state === 'playing' ? 'Pause' : 'Play'}
        data-testid="narr-play"
      >
        {playingHere && s.state === 'playing' ? '❚❚ Pause' : '▶ Play'}
      </button>
      <button className="narr-btn" disabled={!text} onClick={() => narrator.play(pageKey, text)} aria-label="Replay" data-testid="narr-replay">↺ Replay</button>
      <button className={`narr-btn ${transcriptOpen ? 'on' : ''}`} onClick={onTranscript} aria-pressed={transcriptOpen} disabled={!text}>Transcript</button>
      {voices.length > 1 && (
        <select className="narr-voice" aria-label="Narration voice" value={voiceId} data-testid="narr-voice"
          onChange={(e) => { save('narrVoice', e.target.value); setVoiceId(e.target.value); if (text) narrator.play(pageKey, text); }}>
          {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
        </select>
      )}
      <select className="narr-voice" aria-label="Narration speed" value={rate} data-testid="narr-rate"
        onChange={(e) => { const r = Number(e.target.value); save('narrRate', r); setRate(r); if (text) narrator.play(pageKey, text); }}>
        {[0.8, 0.95, 1.1, 1.25].map((r) => <option key={r} value={r}>{r === 0.95 ? 'Normal speed' : `${r}×`}</option>)}
      </select>
      {!narrator.supported && <span className="muted small">Speech not available in this browser</span>}
    </div>
  );
}
