// One narration channel for the whole app. Starting anything stops whatever was
// playing first, so two tracks can never overlap.
//
// Narration is recorded audio from neural text-to-speech voices (see
// scripts/make-audio.md), one MP3 per page, question stem, answer choice and
// explanation. The browser's built-in synthetic voices are deliberately NOT used.
import { load, save } from './storage';
import { VOICES } from '../data/narrationVoices';

type State = 'idle' | 'playing' | 'paused';
type Listener = (s: { enabled: boolean; state: State; key: string | null; missing: boolean }) => void;

// Clips are stored as one pack of concatenated MP3s per chapter and voice (small
// number of files); a clip is cut out by byte range, which is valid because each
// clip was encoded as its own MP3.
interface PackIndex { packs: Record<string, string>; clips: Record<string, [string, number, number]> }
const indexCache = new Map<string, Promise<PackIndex>>();
const packCache = new Map<string, Promise<ArrayBuffer>>();
const fetchOk = (u: string) => fetch(u).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r; });

async function resolveClip(voice: string, clip: string): Promise<string> {
  const hook = (window as any).__clipUrl; // test hook
  if (hook) return hook(voice, clip);
  let idx = indexCache.get(voice);
  if (!idx) indexCache.set(voice, (idx = fetchOk(`./audio/${voice}/index.json`).then((r) => r.json())));
  const ix = await idx;
  const c = ix.clips[clip];
  if (!c) throw new Error('no clip');
  const url = `./audio/${voice}/${ix.packs[c[0]]}`;
  let pack = packCache.get(url);
  if (!pack) packCache.set(url, (pack = fetchOk(url).then((r) => r.arrayBuffer())));
  const buf = await pack;
  return URL.createObjectURL(new Blob([buf.slice(c[1], c[1] + c[2])], { type: 'audio/mpeg' }));
}

class Narrator {
  enabled = load<boolean>('narration', false);
  state: State = 'idle';
  key: string | null = null; // which page is being read
  missing = false; // the audio for this page could not be loaded
  private token = 0;
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private lastKey = '';
  private lastClips: string[] = [];

  get supported() {
    return typeof Audio !== 'undefined';
  }

  get voice(): string {
    const v = load<string>('narrVoice', VOICES[0].id);
    return VOICES.some((x) => x.id === v) ? v : VOICES[0].id;
  }
  setVoice(id: string) { save('narrVoice', id); }

  get rate(): number { return load<number>('narrRate', 1); }
  setRate(r: number) { save('narrRate', r); if (this.audio) this.audio.playbackRate = r; }

  subscribe(l: Listener) {
    this.listeners.add(l);
    l(this.snapshot());
    return () => this.listeners.delete(l);
  }

  snapshot() {
    return { enabled: this.enabled, state: this.state, key: this.key, missing: this.missing };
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
    this.state = 'idle';
    this.key = null;
    this.missing = false;
    this.emit();
  }

  /** Play a page (clips = [key]) or a question (stem, then each lettered choice). */
  play(key: string, clips: string[]) {
    this.stop();
    if (!clips.length || !this.supported) return;
    const my = ++this.token;
    this.key = key;
    this.lastKey = key;
    this.lastClips = clips;
    const voice = this.voice;
    const finish = () => {
      if (my !== this.token) return;
      this.audio = null;
      this.state = 'idle';
      this.key = null;
      this.emit();
    };
    const next = (i: number) => {
      if (my !== this.token) return;
      if (i >= clips.length) return finish();
      resolveClip(voice, clips[i]).then((url) => {
        if (my !== this.token) { if (url.startsWith('blob:')) URL.revokeObjectURL(url); return; }
        const a = new Audio(url);
        a.playbackRate = this.rate;
        this.audio = a;
        const free = () => { if (url.startsWith('blob:')) URL.revokeObjectURL(url); };
        a.onended = () => { free(); next(i + 1); };
        a.onerror = () => { free(); if (my !== this.token) return; this.missing = true; finish(); };
        a.play().catch(() => { if (my === this.token) finish(); }); // blocked by autoplay policy
      }, () => {
        if (my !== this.token) return;
        this.missing = true;
        finish();
      });
    };
    this.state = 'playing';
    this.emit();
    next(0);
  }

  pause() {
    if (this.state !== 'playing') return;
    this.audio?.pause();
    this.state = 'paused';
    this.emit();
  }

  resume() {
    if (this.state !== 'paused') return;
    this.audio?.play().catch(() => {});
    this.state = 'playing';
    this.emit();
  }

  replay() {
    if (this.lastClips.length) this.play(this.lastKey, this.lastClips);
  }

  /** Test hook: is anything audible right now? */
  isSpeaking() {
    return !!this.audio && !this.audio.paused;
  }
}

/** Clips for a question: stem, then "A" + choice, "B" + choice …, then the explanation when shown. */
export function questionClips(qid: string, order: string[], withRationale: boolean): string[] {
  const c = [`q:${qid}`];
  order.forEach((id, i) => c.push(`letter:${String.fromCharCode(97 + i)}`, `c:${qid}:${id}`));
  if (withRationale) c.push(`r:${qid}`);
  return c;
}

export const narrator = new Narrator();
if (typeof window !== 'undefined') (window as any).__narrator = narrator;
