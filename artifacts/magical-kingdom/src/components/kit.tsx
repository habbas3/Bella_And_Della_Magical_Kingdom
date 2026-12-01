import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Icon, type IconName } from '@/art/Icon';
import { PrincessArt } from '@/art/Princess';
import { nameOf, useGame } from '@/store/game';
import { isVoiceOn, replay, say, subscribeCaption } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import type { Girl } from '@/store/types';

/* ---------- narration ---------- */
export function useNarrate(text: string, deps: unknown[] = []) {
  useEffect(() => {
    const t = setTimeout(() => say(text), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/* ---------- tap button ---------- */
export function Tap({
  children,
  onTap,
  className = '',
  color = '#fffaf2',
  sound = 'tap',
  disabled,
  testId,
  label,
}: {
  children: ReactNode;
  onTap?: () => void;
  className?: string;
  color?: string;
  sound?: keyof typeof sfx | null;
  disabled?: boolean;
  testId?: string;
  label?: string;
}) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      data-testid={testId}
      disabled={disabled}
      whileTap={{ scale: 0.9, rotate: -2 }}
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
      onClick={() => {
        if (disabled) return;
        if (sound) sfx[sound]();
        onTap?.();
      }}
      className={`storybtn flex items-center justify-center font-display font-semibold text-[var(--ink)] disabled:opacity-40 ${className}`}
      style={{ background: color }}
    >
      {children}
    </motion.button>
  );
}

/* ---------- avatars & stars ---------- */
export function GirlFace({ girl, size = 56 }: { girl: Girl; size?: number }) {
  const { state } = useGame();
  return (
    <div
      className="overflow-hidden rounded-full border-4 border-[var(--ink)] shrink-0"
      style={{ width: size, height: size, background: girl === 'bella' ? '#ffd3dd' : '#c9f0ea' }}
    >
      <PrincessArt p={state.girls[girl].princess} size={size * 1.6} className="-ml-[30%] -mt-[8%]" />
    </div>
  );
}

export function PlayerBadge({ size = 48 }: { size?: number }) {
  const { state } = useGame();
  const p = state.player;
  if (p === 'sister')
    return (
      <div className="flex -space-x-4">
        <GirlFace girl="bella" size={size} />
        <GirlFace girl="della" size={size} />
      </div>
    );
  return <GirlFace girl={p ?? 'bella'} size={size} />;
}

export function StarCount({ value, testId }: { value: number; testId?: string }) {
  return (
    <motion.div
      key={value}
      initial={{ scale: 1.4 }}
      animate={{ scale: 1 }}
      className="flex items-center gap-1 rounded-full border-4 border-[var(--ink)] bg-[#fffaf2] pl-1 pr-3 py-0.5 font-display text-xl font-bold text-[var(--ink)]"
      data-testid={testId}
    >
      <Icon name="star" size={30} />
      {value}
    </motion.div>
  );
}

export function useMyStars() {
  const { state } = useGame();
  if (state.player === 'sister' || !state.player) return state.girls.bella.stars + state.girls.della.stars;
  return state.girls[state.player].stars;
}

/* ---------- scene shell ---------- */
export function Scene({
  title,
  icon,
  bg,
  children,
  backTo = '/map',
  narrate,
}: {
  title: string;
  icon: IconName;
  bg: string;
  children: ReactNode;
  backTo?: string;
  narrate?: string;
}) {
  const [, nav] = useLocation();
  const { state, update } = useGame();
  const stars = useMyStars();
  useNarrate(narrate ?? title, [narrate, title]);
  useEffect(() => {
    if (!state.player) nav('/');
  }, [state.player, nav]);
  const muted = state.settings.muted;
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden" style={{ background: bg }}>
      <header className="sticky top-0 z-30 flex items-center gap-2 px-3 pt-3 pb-2 sm:px-6">
        <Tap onTap={() => nav(backTo)} className="h-16 w-16 shrink-0" color="#fbbf3c" testId="button-back" label="Back" sound="whoosh">
          <Icon name="back" size={36} />
        </Tap>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border-4 border-[var(--ink)] bg-[#fffaf2]/95 px-3 py-1.5 shadow-[0_5px_0_var(--ink)]">
          <Icon name={icon} size={34} className="shrink-0" />
          <h1 className="truncate font-display text-lg font-bold text-[var(--ink)] sm:text-2xl" data-testid="text-scene-title">
            {title}
          </h1>
        </div>
        <div className="hidden sm:block">
          <StarCount value={stars} testId="text-star-count" />
        </div>
        <Tap onTap={() => replay()} className="h-16 w-16 shrink-0" testId="button-replay" label="Say it again" sound={null}>
          <Icon name="speaker" size={36} />
        </Tap>
        <Tap
          onTap={() => update((s) => ({ ...s, settings: { ...s.settings, muted: !s.settings.muted } }))}
          className="hidden h-16 w-16 shrink-0 sm:flex"
          testId="button-mute"
          label="Mute"
        >
          <Icon name={muted ? 'mute' : 'speaker'} size={30} />
        </Tap>
      </header>
      <div className="flex justify-center sm:hidden">
        <StarCount value={stars} testId="text-star-count-mobile" />
      </div>
      <motion.main
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
        className="relative mx-auto w-full max-w-5xl px-3 pb-36 pt-2 sm:px-6"
      >
        {children}
      </motion.main>
    </div>
  );
}

/* ---------- captions (visual fallback) ---------- */
export function Caption() {
  const [text, setText] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () =>
      subscribeCaption((t) => {
        setText(t);
        if (timer.current) clearTimeout(timer.current);
        const ms = isVoiceOn() ? Math.min(7000, 2000 + t.length * 60) : Math.max(6000, t.length * 110);
        timer.current = setTimeout(() => setText(null), ms);
      }),
    [],
  );
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3">
      <AnimatePresence>
        {text && (
          <motion.div
            key={text}
            initial={{ y: 80, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="pointer-events-auto flex max-w-xl items-center gap-3 rounded-[2rem] border-4 border-[var(--ink)] bg-[#fffaf2] p-2 pr-4 shadow-[0_6px_0_var(--ink)]"
            onClick={() => setText(null)}
            data-testid="text-caption"
          >
            <motion.div animate={{ rotate: [0, -10, 10, 0], y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
              <Twinkle size={56} />
            </motion.div>
            <p className="font-display text-base font-semibold leading-snug text-[var(--ink)] sm:text-lg">{text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The kingdom's guide: a little star named Twinkle */
export function Twinkle({ size = 64 }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      <path d="M50 6l12 26 28 4-20 19 5 28-25-14-25 14 5-28-20-19 28-4z" fill="#fbbf3c" stroke="#3a1d47" strokeWidth="5" strokeLinejoin="round" />
      <g className="blink">
        <ellipse cx="41" cy="48" rx="4" ry="5.5" fill="#3a1d47" />
        <ellipse cx="59" cy="48" rx="4" ry="5.5" fill="#3a1d47" />
      </g>
      <path d="M43 59q7 6 14 0" fill="none" stroke="#3a1d47" strokeWidth="4" strokeLinecap="round" />
      <circle cx="34" cy="56" r="4" fill="#f2577a" opacity=".6" />
      <circle cx="66" cy="56" r="4" fill="#f2577a" opacity=".6" />
    </svg>
  );
}

/* ---------- sparkle burst ---------- */
export function Burst({ trigger, color = '#fbbf3c' }: { trigger: number; color?: string }) {
  if (!trigger) return null;
  return (
    <div key={trigger} className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <motion.svg
            key={i}
            viewBox="0 0 20 20"
            width={22}
            height={22}
            className="absolute"
            initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
            animate={{ x: Math.cos(a) * 120, y: Math.sin(a) * 120, scale: 1, opacity: 0, rotate: 180 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill={i % 2 ? color : '#f2577a'} />
          </motion.svg>
        );
      })}
    </div>
  );
}

/* ---------- global star celebration ---------- */
export function CelebrationLayer() {
  const { celebration, clearCelebration } = useGame();
  useEffect(() => {
    if (!celebration) return;
    sfx.star();
    say(celebration.message);
    const t = setTimeout(clearCelebration, 2200);
    return () => clearTimeout(t);
  }, [celebration, clearCelebration]);
  return (
    <AnimatePresence>
      {celebration && (
        <motion.div
          key={celebration.id}
          className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Burst trigger={celebration.id} />
          <motion.div
            initial={{ scale: 0, rotate: -40 }}
            animate={{ scale: [0, 1.3, 1], rotate: 0 }}
            exit={{ scale: 0.3, y: -300 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <Icon name="star" size={140} className="drop-shadow-[0_8px_0_rgba(58,29,71,.35)]" />
            <div className="-mt-2 rounded-full border-4 border-[var(--ink)] bg-[#fffaf2] px-4 py-1 font-display text-2xl font-bold text-[var(--ink)]">
              +{celebration.stars}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- parent gate ---------- */
export function ParentGate({ open, onPass, onClose, reason }: { open: boolean; onPass: () => void; onClose: () => void; reason?: string }) {
  const [q, setQ] = useState(() => makeQ());
  const [wrong, setWrong] = useState(false);
  useEffect(() => {
    if (open) {
      setQ(makeQ());
      setWrong(false);
    }
  }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#3a1d47]/60 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div initial={{ scale: 0.8, y: 40 }} animate={{ scale: 1, y: 0 }} className="paper-card w-full max-w-sm p-5 text-center">
            <div className="mx-auto mb-2 flex w-fit items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#8a6a93]">
              <Icon name="lock" size={22} /> Grown-ups only
            </div>
            {reason && <p className="mb-2 font-bold text-[var(--ink)]">{reason}</p>}
            <p className="font-display text-3xl font-bold text-[var(--ink)]" data-testid="text-gate-question">
              {q.a} &times; {q.b} = ?
            </p>
            <div className={`mt-4 grid grid-cols-2 gap-3 ${wrong ? 'wiggle' : ''}`}>
              {q.options.map((o) => (
                <button
                  key={o}
                  data-testid={`button-gate-${o}`}
                  className="storybtn bg-[#fff1e0] py-3 font-display text-2xl font-bold text-[var(--ink)]"
                  onClick={() => {
                    if (o === q.a * q.b) {
                      sfx.success();
                      onPass();
                    } else {
                      setWrong(true);
                      setQ(makeQ());
                    }
                  }}
                >
                  {o}
                </button>
              ))}
            </div>
            <button className="mt-4 font-bold text-[#8a6a93] underline" onClick={onClose} data-testid="button-gate-cancel">
              Not now
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function makeQ() {
  const a = 6 + Math.floor(Math.random() * 4);
  const b = 3 + Math.floor(Math.random() * 6);
  const ans = a * b;
  const set = new Set<number>([ans]);
  while (set.size < 4) set.add(ans + (Math.floor(Math.random() * 9) - 4) * (Math.random() > 0.5 ? 1 : 2) || ans + 7);
  return { a, b, options: [...set].sort(() => Math.random() - 0.5) };
}

/* ---------- gentle rest reminder ---------- */
export function RestReminder() {
  const { state } = useGame();
  const [show, setShow] = useState(false);
  const mins = state.settings.restMinutes;
  useEffect(() => {
    if (!mins) return;
    const t = setTimeout(() => {
      setShow(true);
      say(`${nameOf(state.player)}, what a lovely time in the kingdom! The moon says it's time to rest your eyes. Let's take a break.`);
    }, mins * 60 * 1000);
    return () => clearTimeout(t);
  }, [mins, show, state.player]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-6 p-6 text-center"
          style={{ background: 'radial-gradient(circle at 50% 30%, #6b4b8f, #2a1640)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.svg viewBox="0 0 200 200" width={220} height={220} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
            <path d="M130 20a80 80 0 1050 120A66 66 0 01130 20z" fill="#fbe7a1" stroke="#3a1d47" strokeWidth="5" />
            <path d="M70 100q10 8 20 0M110 112q10 8 20 0" fill="none" stroke="#3a1d47" strokeWidth="5" strokeLinecap="round" />
            <path d="M92 136q10 6 20 0" fill="none" stroke="#3a1d47" strokeWidth="4" strokeLinecap="round" />
            <text x="160" y="60" fill="#fffaf2" fontFamily="Fredoka" fontSize="26" fontWeight="700">z</text>
            <text x="176" y="36" fill="#fffaf2" fontFamily="Fredoka" fontSize="18" fontWeight="700">z</text>
          </motion.svg>
          <p className="max-w-md font-display text-3xl font-bold text-[#fffaf2]">Time to rest, little stars</p>
          <p className="max-w-sm font-semibold text-[#e9dcf5]">Your animals, art and castle will be right here waiting.</p>
          <button
            className="storybtn bg-[#fbbf3c] px-6 py-3 font-display text-lg font-bold text-[var(--ink)]"
            onClick={() => setShow(false)}
            data-testid="button-rest-ok"
          >
            Okay, Moon
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- small helpers ---------- */
export function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export function Pill({ children, color = '#fffaf2' }: { children: ReactNode; color?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border-[3px] border-[var(--ink)] px-3 py-0.5 font-display text-sm font-bold text-[var(--ink)]" style={{ background: color }}>
      {children}
    </span>
  );
}
