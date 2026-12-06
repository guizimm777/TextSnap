// One narration channel for the whole app. Starting anything stops whatever was
// playing first, so two tracks can never overlap. Recorded audio is used when a
// page has it; otherwise the browser's text-to-speech reads the script.
import { load, save } from './storage';

type State = 'idle' | 'playing' | 'paused';
type Listener = (s: { enabled: boolean; state: State; key: string | null }) => void;

class Narrator {
  enabled = load<boolean>('narration', false);
  state: State = 'idle';
  key: string | null = null; // which page is being read
  private token = 0;
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private lastText = '';
  private lastAudio: string | undefined;

  get supported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  subscribe(l: Listener) {
    this.listeners.add(l);
    l(this.snapshot());
    return () => this.listeners.delete(l);
  }

  private snapshot() {
    return { enabled: this.enabled, state: this.state, key: this.key };
  }

  private emit() {
    const s = this.snapshot();
    this.listeners.forEach((l) => l(s));
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    save('narration', on);
    if (!on) this.stop();
    this.emit();
  }

  /** Stop immediately and invalidate any pending callbacks. */
  stop() {
    this.token++;
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
    if (this.supported) window.speechSynthesis.cancel();
    this.state = 'idle';
    this.key = null;
    this.emit();
  }

  play(key: string, text: string, audioUrl?: string) {
    this.stop();
    if (!text && !audioUrl) return;
    const my = ++this.token;
    this.key = key;
    this.lastText = text;
    this.lastAudio = audioUrl;
    const done = () => {
      if (my !== this.token) return;
      this.state = 'idle';
      this.key = null;
      this.emit();
    };
    if (audioUrl) {
      const a = new Audio(audioUrl);
      this.audio = a;
      a.onended = done;
      a.onerror = () => {
        if (my !== this.token) return;
        this.audio = null;
        this.speak(my, text, done); // fall back to TTS
      };
      a.play().catch(() => done()); // blocked by autoplay policy
    } else {
      this.speak(my, text, done);
    }
    this.state = 'playing';
    this.emit();
  }

  private speak(my: number, text: string, done: () => void) {
    if (!this.supported) return done();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1;
    u.lang = 'en-US';
    u.onend = done;
    u.onerror = done;
    if (my === this.token) window.speechSynthesis.speak(u);
  }

  pause() {
    if (this.state !== 'playing') return;
    if (this.audio) this.audio.pause();
    else if (this.supported) window.speechSynthesis.pause();
    this.state = 'paused';
    this.emit();
  }

  resume() {
    if (this.state !== 'paused') return;
    if (this.audio) this.audio.play().catch(() => {});
    else if (this.supported) window.speechSynthesis.resume();
    this.state = 'playing';
    this.emit();
  }

  replay() {
    if (this.key || this.lastText || this.lastAudio) this.play(this.key ?? 'replay', this.lastText, this.lastAudio);
  }

  /** Test hook: is anything audible right now? */
  isSpeaking() {
    return (this.supported && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) || (!!this.audio && !this.audio.paused);
  }
}

export const narrator = new Narrator();
if (typeof window !== 'undefined') (window as any).__narrator = narrator;
