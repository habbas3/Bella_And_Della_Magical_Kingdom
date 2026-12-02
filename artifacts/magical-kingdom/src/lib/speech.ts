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
  // iOS only allows speech after the first touch. Speak a silent utterance on
  // that touch so narration triggered later (e.g. on page load) is allowed.
  const unlock = () => {
    window.removeEventListener('pointerdown', unlock, true);
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      window.speechSynthesis.speak(u);
    } catch {
      /* captions still show */
    }
  };
  window.addEventListener('pointerdown', unlock, true);
  // Speech is paused by iOS when the app goes to the background.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') window.speechSynthesis.cancel();
  });
}

let speakTimer: ReturnType<typeof setTimeout> | null = null;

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
    const synth = window.speechSynthesis;
    const busy = synth.speaking || synth.pending;
    synth.cancel();
    if (speakTimer) clearTimeout(speakTimer);
    const speakNow = () => {
      speakTimer = null;
      if (!isVoiceOn()) return;
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.92;
      u.pitch = 1.15;
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang;
      }
      synth.speak(u);
    };
    // WebKit can silently drop an utterance queued in the same tick as
    // cancel(), so wait a moment when something was already speaking.
    if (busy) speakTimer = setTimeout(speakNow, 80);
    else speakNow();
  } catch {
    /* visual captions carry it */
  }
}

export function replay() {
  if (last) say(last);
}

export function stopSpeaking() {
  if (speakTimer) clearTimeout(speakTimer);
  speakTimer = null;
  if (speechAvailable) window.speechSynthesis.cancel();
}

export function subscribeCaption(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
