type Listener = (text: string) => void;

export const speechAvailable =
  typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

let muted = false;
let narration = true;
let last = '';
let voice: SpeechSynthesisVoice | null = null;
const listeners = new Set<Listener>();

function pickVoice() {
  if (!speechAvailable) return;
  const vs = window.speechSynthesis.getVoices();
  voice =
    vs.find((v) => v.lang.startsWith('en') && /samantha|karen|moira|tessa|zira|female|google us english/i.test(v.name)) ??
    vs.find((v) => v.lang.startsWith('en')) ??
    null;
}
if (speechAvailable) {
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

export function configureSpeech(o: { muted: boolean; narration: boolean }) {
  muted = o.muted;
  narration = o.narration;
  if (!isVoiceOn() && speechAvailable) window.speechSynthesis.cancel();
}

export function isVoiceOn() {
  return speechAvailable && !muted && narration;
}

export function say(text: string) {
  last = text;
  listeners.forEach((l) => l(text));
  if (!isVoiceOn()) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.92;
    u.pitch = 1.15;
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  } catch {
    /* visual captions carry it */
  }
}

export function replay() {
  if (last) say(last);
}

export function stopSpeaking() {
  if (speechAvailable) window.speechSynthesis.cancel();
}

export function subscribeCaption(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
