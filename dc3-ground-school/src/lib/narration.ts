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
    // Short sentence-sized utterances sound more natural than one long block, and
    // avoid the cut-off some browsers apply to long utterances.
    const chunks = spokenText(text).match(/[^.!?;:]+[.!?;:]*\s*/g) ?? [text];
    const voice = pickVoice();
    chunks.forEach((c, i) => {
      const u = new SpeechSynthesisUtterance(c.trim());
      u.rate = load<number>('narrRate', 0.95);
      u.pitch = 1;
      u.lang = voice?.lang ?? 'en-US';
      if (voice) u.voice = voice;
      if (i === chunks.length - 1) u.onend = done;
      u.onerror = (e) => { if ((e as SpeechSynthesisErrorEvent).error !== 'canceled' && (e as SpeechSynthesisErrorEvent).error !== 'interrupted') done(); };
      if (my === this.token) window.speechSynthesis.speak(u);
    });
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

/** Say aviation abbreviations the way a pilot would. Display text is unchanged. */
export function spokenText(t: string): string {
  return t
    .replace(/(\d)\s?°\s?C\b/g, '$1 degrees Celsius')
    .replace(/\bin\.\s?Hg\b/g, 'inches of mercury')
    .replace(/\bpsi\b/gi, 'P S I')
    .replace(/\bRPM\b/g, 'R P M')
    .replace(/\bCHT\b/g, 'C H T')
    .replace(/\bBHP\b/g, 'brake horsepower')
    .replace(/\bKIAS\b/g, 'knots indicated')
    .replace(/\bgal\b\.?/g, 'gallons')
    .replace(/\blb\b\.?/g, 'pounds')
    .replace(/\bMP\b/g, 'manifold pressure')
    .replace(/\bF\/O\b/g, 'First Officer');
}

const PREFER = [/natural/i, /neural/i, /premium/i, /enhanced/i, /siri/i, /samantha|ava|allison|evan|zoe|nicky/i, /google us english/i, /google uk english/i, /daniel|serena|karen/i];

export function voicesEn(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return (window.speechSynthesis.getVoices?.() ?? []).filter((v) => /^en[-_]/i.test(v.lang));
}

/** The user's saved choice, else the most natural-sounding English voice installed. */
export function pickVoice(): SpeechSynthesisVoice | undefined {
  const vs = voicesEn();
  const saved = load<string>('narrVoice', '');
  const s = vs.find((v) => v.voiceURI === saved);
  if (s) return s;
  const score = (v: SpeechSynthesisVoice) => {
    const i = PREFER.findIndex((r) => r.test(v.name));
    return (i < 0 ? 99 : i) + (/en[-_]US/i.test(v.lang) ? 0 : 0.5) + (v.localService ? 0.2 : 0);
  };
  return [...vs].sort((a, b) => score(a) - score(b))[0];
}
