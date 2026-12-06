import { useEffect, useState } from 'react';
import { narrator } from '../lib/narration';

/** Persistent narration controls. Narration never blocks navigation. */
export default function NarrationBar({ pageKey, text, transcriptOpen, onTranscript }: {
  pageKey: string; text: string; transcriptOpen: boolean; onTranscript: () => void;
}) {
  const [s, setS] = useState({ enabled: narrator.enabled, state: narrator.state, key: narrator.key as string | null });
  useEffect(() => narrator.subscribe(setS) as unknown as () => void, []);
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
      {!narrator.supported && <span className="muted small">Speech not available in this browser</span>}
    </div>
  );
}
