import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@/art/Icon';
import { Burst, Scene } from '@/components/kit';
import { newId, useGame } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import { DECOR } from './decor';

const INK = '#3a1d47';

function Room() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <rect width="400" height="200" fill="#ffd3dd" />
      {Array.from({ length: 11 }).map((_, i) => (
        <rect key={i} x={i * 40} y="0" width="20" height="200" fill="#ffc2d0" />
      ))}
      <path d="M0 0h400v24c-20 14-30 14-50 0s-30-14-50 0-30 14-50 0-30-14-50 0-30 14-50 0-30-14-50 0-30 14-50 0z" fill="#a78bfa" stroke={INK} strokeWidth="3" />
      <path d="M60 60a40 40 0 0180 0v80H60zM260 60a40 40 0 0180 0v80h-80z" fill="#c9f0ea" stroke={INK} strokeWidth="4" />
      <path d="M100 20v120M60 90h80M300 20v120M260 90h80" stroke={INK} strokeWidth="3" />
      <circle cx="320" cy="60" r="10" fill="#fbbf3c" />
      <rect y="196" width="400" height="104" fill="#ffd08a" stroke={INK} strokeWidth="4" />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${i * 50} 200l-30 100`} stroke="#f5b66b" strokeWidth="3" />
      ))}
    </svg>
  );
}

export default function CastlePage() {
  const { state, update } = useGame();
  const roomRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const drag = useRef<{ id: string; moved: boolean } | null>(null);
  const shared = state.shared;

  const add = (item: string, need: number, label: string) => {
    if (shared < need) {
      sfx.soft();
      say(`${label} opens at ${need} kingdom stars. Play together to collect more!`);
      return;
    }
    sfx.pop();
    setBurst((b) => b + 1);
    say(`${label}! Drag it anywhere you like.`);
    const id = newId();
    update((s) => ({ ...s, castle: [...s.castle, { id, item, x: 30 + Math.random() * 40, y: 55 + Math.random() * 20 }] }));
    setSelected(id);
  };

  const moveTo = (id: string, clientX: number, clientY: number) => {
    const r = roomRef.current?.getBoundingClientRect();
    if (!r) return;
    const x = Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100));
    const y = Math.max(5, Math.min(98, ((clientY - r.top) / r.height) * 100));
    update((s) => ({ ...s, castle: s.castle.map((p) => (p.id === id ? { ...p, x, y } : p)) }));
  };

  return (
    <Scene
      title="Our Castle"
      icon="crown"
      bg="linear-gradient(180deg,#e9dcf5 0%,#ffd3dd 60%,#ffe1a8 100%)"
      narrate="This is Bella and Della's castle! Tap a treasure at the bottom, then drag it into the room."
    >
      <div className="mb-3 flex items-center justify-center gap-2">
        <div className="flex items-center gap-1 rounded-full border-4 border-[var(--ink)] bg-[#fbbf3c] px-4 py-1 font-display text-xl font-bold text-[var(--ink)]" data-testid="text-kingdom-stars">
          <Icon name="star" size={28} /> {shared} kingdom stars
        </div>
      </div>
      <div
        ref={roomRef}
        className="paper-card relative mx-auto aspect-[4/3] w-full max-w-3xl touch-none overflow-hidden"
        onPointerMove={(e) => {
          if (!drag.current) return;
          drag.current.moved = true;
          moveTo(drag.current.id, e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          if (drag.current?.moved) sfx.tap();
          drag.current = null;
        }}
        onPointerLeave={() => (drag.current = null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelected(null);
        }}
        data-testid="castle-room"
      >
        <Room />
        <Burst trigger={burst} />
        {[...state.castle]
          .sort((a, b) => a.y - b.y)
          .map((p) => {
            const d = DECOR.find((x) => x.id === p.item);
            if (!d) return null;
            return (
              <motion.div
                key={p.id}
                data-testid={`placed-${p.item}-${p.id}`}
                className="absolute cursor-grab touch-none"
                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${d.size}%`, aspectRatio: '1', translate: '-50% -100%', zIndex: Math.round(p.y) }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 14 }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  drag.current = { id: p.id, moved: false };
                  setSelected(p.id);
                }}
              >
                <div className={`h-full w-full ${selected === p.id ? 'drop-shadow-[0_0_0_#fff] [filter:drop-shadow(0_0_6px_#fffaf2)]' : ''}`}>{d.art}</div>
                <AnimatePresence>
                  {selected === p.id && (
                    <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        sfx.whoosh();
                        update((s) => ({ ...s, castle: s.castle.filter((x) => x.id !== p.id) }));
                        setSelected(null);
                      }}
                      className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[var(--ink)] bg-[#fffaf2]"
                      data-testid={`button-remove-${p.id}`}
                      aria-label="Put away"
                    >
                      <Icon name="close" size={22} />
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        {state.castle.length === 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center">
            <motion.div animate={{ y: [0, 14, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
              <Icon name="hand" size={60} />
            </motion.div>
            <p className="rounded-full bg-[#fffaf2]/90 px-4 font-display font-bold text-[var(--ink)]">An empty castle, waiting for treasures</p>
          </div>
        )}
      </div>

      {/* tray */}
      <div className="no-scrollbar mx-auto mt-4 flex max-w-3xl gap-3 overflow-x-auto px-1 pb-3">
        {DECOR.map((d) => {
          const locked = shared < d.need;
          return (
            <motion.button
              key={d.id}
              whileTap={{ scale: 0.88 }}
              onClick={() => add(d.id, d.need, d.label)}
              data-testid={`button-decor-${d.id}`}
              className="relative flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-3xl border-4 border-[var(--ink)] bg-[#fffaf2] p-2 shadow-[0_5px_0_var(--ink)]"
            >
              <div className="h-16 w-16">{d.art}</div>
              <span className="font-display text-xs font-bold leading-tight text-[var(--ink)]">{d.label}</span>
              {locked && (
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[1.25rem] bg-[#3a1d47]/50">
                  <Icon name="lock" size={32} />
                  <span className="mt-1 flex items-center rounded-full bg-[#fffaf2] px-2 font-display text-sm font-bold text-[var(--ink)]">
                    <Icon name="star" size={16} />
                    {d.need}
                  </span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </Scene>
  );
}
