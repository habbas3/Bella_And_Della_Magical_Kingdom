let ctx: AudioContext | null = null;
let muted = false;

export function setSoundMuted(m: boolean) {
  muted = m;
}

function ac(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const C =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/*
 * iOS (Safari and the app's WKWebView) only lets audio start from a user
 * gesture. Unlock the audio context on the very first touch by playing a
 * silent buffer, and wake it again when the app returns from the background.
 */
export function unlockAudio() {
  const a = ac();
  if (!a) return;
  try {
    const b = a.createBuffer(1, 1, 22050);
    const src = a.createBufferSource();
    src.buffer = b;
    src.connect(a.destination);
    src.start(0);
  } catch {
    /* nothing to unlock */
  }
}

if (typeof window !== 'undefined') {
  const firstTouch = () => {
    unlockAudio();
    window.removeEventListener('pointerdown', firstTouch, true);
    window.removeEventListener('touchend', firstTouch, true);
  };
  window.addEventListener('pointerdown', firstTouch, true);
  window.addEventListener('touchend', firstTouch, true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && ctx && ctx.state !== 'running') void ctx.resume();
  });
}

function tone(
  freq: number,
  dur: number,
  opts: { type?: OscillatorType; delay?: number; gain?: number; to?: number } = {},
) {
  if (muted) return;
  const a = ac();
  if (!a) return;
  const t = a.currentTime + (opts.delay ?? 0);
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = opts.type ?? 'sine';
  o.frequency.setValueAtTime(freq, t);
  if (opts.to) o.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
  const peak = opts.gain ?? 0.18;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sfx = {
  tap: () => tone(660, 0.12, { type: 'triangle', to: 880, gain: 0.12 }),
  pop: () => tone(420, 0.14, { type: 'sine', to: 1100, gain: 0.2 }),
  soft: () => tone(520, 0.18, { type: 'sine', to: 440, gain: 0.1 }),
  whoosh: () => tone(300, 0.35, { type: 'sine', to: 1200, gain: 0.08 }),
  success: () => {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, { type: 'triangle', delay: i * 0.09, gain: 0.16 }));
  },
  star: () => {
    [1319, 1568, 2093, 2637].forEach((f, i) => tone(f, 0.3, { type: 'sine', delay: i * 0.06, gain: 0.1 }));
  },
  tryAgain: () => {
    tone(440, 0.18, { type: 'sine', gain: 0.1 });
    tone(523, 0.22, { type: 'sine', delay: 0.15, gain: 0.1 });
  },
  munch: () => {
    [0, 0.14, 0.28].forEach((d) => tone(180, 0.08, { type: 'square', delay: d, gain: 0.05, to: 120 }));
  },
  splash: () => {
    [0, 0.07, 0.15, 0.22].forEach((d, i) => tone(900 + i * 200, 0.1, { type: 'sine', delay: d, gain: 0.08, to: 300 }));
  },
  boing: () => tone(200, 0.4, { type: 'sine', to: 700, gain: 0.16 }),
  magic: () => {
    [784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => tone(f, 0.35, { type: 'sine', delay: i * 0.05, gain: 0.08 }));
  },
  paint: () => tone(260, 0.12, { type: 'sine', to: 390, gain: 0.1 }),
};
