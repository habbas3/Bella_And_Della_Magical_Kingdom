import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimalArt, ANIMALS } from '@/art/Animal';
import { Icon, type IconName } from '@/art/Icon';
import { Burst, Scene, Tap } from '@/components/kit';
import { nameOf, newId, praise, useGame } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import type { AnimalKind, Pet } from '@/store/types';

type Action = 'feed' | 'wash' | 'play' | 'cuddle';
const ACTIONS: { id: Action; icon: IconName; label: string; color: string }[] = [
  { id: 'feed', icon: 'apple', label: 'Feed', color: '#ffd3dd' },
  { id: 'wash', icon: 'bubbles', label: 'Bath', color: '#d8f2fa' },
  { id: 'play', icon: 'ball', label: 'Play', color: '#e9dcf5' },
  { id: 'cuddle', icon: 'cuddle', label: 'Cuddle', color: '#fff1c9' },
];

const FLOOR = 35;
const clamp = (v: number) => Math.max(FLOOR, Math.min(100, v));

function Meter({ icon, value, color, testId }: { icon: IconName; value: number; color: string; testId: string }) {
  return (
    <div className="flex items-center gap-1.5" data-testid={testId}>
      <Icon name={icon} size={30} />
      <div className="h-5 flex-1 overflow-hidden rounded-full border-[3px] border-[var(--ink)] bg-[#fffaf2]">
        <motion.div className="h-full rounded-full" style={{ background: color }} animate={{ width: `${value}%` }} transition={{ type: 'spring', stiffness: 120, damping: 16 }} />
      </div>
    </div>
  );
}

export default function NurseryPage() {
  const { state, update, award } = useGame();
  const [sel, setSel] = useState<string | null>(state.pets[0]?.id ?? null);
  const [adopting, setAdopting] = useState(state.pets.length === 0);
  const [anim, setAnim] = useState<{ a: Action; k: number } | null>(null);
  const [burst, setBurst] = useState(0);
  const cares = useRef(0);
  const who = nameOf(state.player);

  // gentle drift: needs slowly grow while away, but never below a cosy floor
  useEffect(() => {
    update((s) => {
      const now = Date.now();
      return {
        ...s,
        pets: s.pets.map((p) => {
          const hrs = (now - p.updatedAt) / 3600000;
          if (hrs < 0.1) return p;
          const d = hrs * 6;
          return { ...p, hunger: clamp(p.hunger - d), clean: clamp(p.clean - d * 0.7), happy: clamp(p.happy - d * 0.5), updatedAt: now };
        }),
      };
    });
  }, [update]);

  const pet = state.pets.find((p) => p.id === sel) ?? null;

  const adopt = (kind: AnimalKind) => {
    const used = new Set(state.pets.map((p) => p.name));
    const name = ANIMALS[kind].names.find((n) => !used.has(n)) ?? ANIMALS[kind].names[0];
    const p: Pet = { id: newId(), kind, name, hunger: 70, clean: 80, happy: 80, updatedAt: Date.now(), adoptedBy: state.player ?? 'sister' };
    update((s) => ({ ...s, pets: [...s.pets, p] }));
    setSel(p.id);
    setAdopting(false);
    sfx.magic();
    setBurst((b) => b + 1);
    say(`Meet ${name} the ${ANIMALS[kind].label.toLowerCase()}! ${name} loves you already, ${who}.`);
  };

  const care = (a: Action) => {
    if (!pet) return;
    setAnim({ a, k: Date.now() });
    const lines: Record<Action, string> = {
      feed: `Yum yum! ${pet.name} loves that snack.`,
      wash: `Splish splash! ${pet.name} is squeaky clean.`,
      play: `Wheee! ${pet.name} loves to play with you.`,
      cuddle: `Aww. ${pet.name} gives you a big cuddle back.`,
    };
    ({ feed: sfx.munch, wash: sfx.splash, play: sfx.boing, cuddle: sfx.pop })[a]();
    say(lines[a]);
    update((s) => ({
      ...s,
      pets: s.pets.map((p) =>
        p.id !== pet.id
          ? p
          : {
              ...p,
              hunger: a === 'feed' ? clamp(p.hunger + 30) : p.hunger,
              clean: a === 'wash' ? clamp(p.clean + 35) : p.clean,
              happy: clamp(p.happy + (a === 'play' ? 30 : a === 'cuddle' ? 18 : 6)),
              updatedAt: Date.now(),
            },
      ),
    }));
    cares.current += 1;
    if (cares.current % 4 === 0) setTimeout(() => award(1, `${praise(who)} You take such good care of ${pet.name}.`), 1300);
    setTimeout(() => setAnim(null), 1400);
  };

  const wish: Action | null = pet ? (pet.hunger < 55 ? 'feed' : pet.clean < 55 ? 'wash' : pet.happy < 60 ? 'play' : null) : null;

  return (
    <Scene
      title="Animal Nursery"
      icon="heart"
      bg="linear-gradient(180deg,#ffe3ea 0%,#fff1c9 60%,#ffd08a 100%)"
      narrate={state.pets.length ? `The Animal Nursery! Your friends are happy to see you, ${who}.` : `The Animal Nursery! Tap a baby animal to adopt it, ${who}.`}
    >
      {/* pet shelf */}
      <div className="no-scrollbar mb-3 flex gap-3 overflow-x-auto px-1 pb-2">
        {state.pets.map((p) => (
          <motion.button
            key={p.id}
            whileTap={{ scale: 0.88 }}
            onClick={() => {
              sfx.tap();
              setSel(p.id);
              setAdopting(false);
              say(p.name);
            }}
            data-testid={`button-pet-${p.id}`}
            className={`flex shrink-0 flex-col items-center rounded-3xl border-4 border-[var(--ink)] px-1 pt-1 ${sel === p.id && !adopting ? 'bg-[#fbbf3c]' : 'bg-[#fffaf2]'}`}
          >
            <AnimalArt kind={p.kind} size={64} />
            <span className="font-display text-sm font-bold text-[var(--ink)]">{p.name}</span>
          </motion.button>
        ))}
        {state.pets.length < 6 && (
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => {
              sfx.tap();
              setAdopting(true);
              say('Who would you like to adopt?');
            }}
            data-testid="button-adopt-open"
            className="flex w-20 shrink-0 flex-col items-center justify-center rounded-3xl border-4 border-dashed border-[var(--ink)] bg-[#fffaf2]/70"
          >
            <Icon name="plus" size={40} />
            <span className="font-display text-sm font-bold text-[var(--ink)]">Adopt</span>
          </motion.button>
        )}
      </div>

      {adopting || !pet ? (
        <div className="paper-card p-4" style={{ background: '#fff5ec' }}>
          <p className="mb-3 text-center font-display text-2xl font-bold text-[var(--ink)]">Who needs a home?</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {(Object.keys(ANIMALS) as AnimalKind[]).map((k, i) => (
              <motion.button
                key={k}
                whileTap={{ scale: 0.9 }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.07, type: 'spring' }}
                onClick={() => adopt(k)}
                data-testid={`button-adopt-${k}`}
                className="flex flex-col items-center rounded-[2rem] border-4 border-[var(--ink)] bg-[#fffaf2] pb-2 shadow-[0_6px_0_var(--ink)]"
              >
                <div className="bob" style={{ animationDelay: `${i * 0.3}s` }}>
                  <AnimalArt kind={k} size={120} />
                </div>
                <span className="font-display text-lg font-bold text-[var(--ink)]">{ANIMALS[k].label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="paper-card relative flex min-h-[340px] flex-col items-center justify-end overflow-hidden" style={{ background: 'radial-gradient(circle at 50% 85%, #ffd08a 0 30%, #fff1c9 31% 100%)' }}>
            <Burst trigger={burst} />
            <AnimatePresence>
              {wish && !anim && (
                <motion.div
                  key={wish}
                  initial={{ scale: 0, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0 }}
                  className="absolute right-6 top-6 flex items-center justify-center rounded-full border-4 border-[var(--ink)] bg-[#fffaf2] p-2"
                  onClick={() => care(wish)}
                  data-testid="bubble-wish"
                >
                  <Icon name={ACTIONS.find((x) => x.id === wish)!.icon} size={44} />
                </motion.div>
              )}
            </AnimatePresence>
            <motion.button
              onClick={() => care('cuddle')}
              data-testid="button-pet-animal"
              animate={
                anim?.a === 'play'
                  ? { y: [0, -80, 0, -40, 0], rotate: [0, -10, 10, 0] }
                  : anim?.a === 'wash'
                    ? { rotate: [0, -6, 6, -6, 6, 0] }
                    : anim?.a === 'cuddle'
                      ? { scale: [1, 1.12, 0.95, 1.05, 1] }
                      : anim?.a === 'feed'
                        ? { scaleY: [1, 0.92, 1.04, 0.95, 1] }
                        : { y: [0, -8, 0] }
              }
              transition={anim ? { duration: 1.1 } : { repeat: Infinity, duration: 2.4 }}
              className="mb-6"
            >
              <AnimalArt kind={pet.kind} size={230} mouth={anim?.a === 'feed' ? 'munch' : anim ? 'open' : 'smile'} />
            </motion.button>
            {/* effects */}
            <AnimatePresence>
              {anim?.a === 'feed' && (
                <motion.div key={anim.k} className="absolute" initial={{ x: 140, y: -120, scale: 1.3 }} animate={{ x: 0, y: -40, scale: 0.2, opacity: [1, 1, 0] }} transition={{ duration: 0.8 }}>
                  <Icon name="apple" size={60} />
                </motion.div>
              )}
              {anim?.a === 'wash' &&
                Array.from({ length: 10 }).map((_, i) => (
                  <motion.div key={`${anim.k}-${i}`} className="absolute bottom-20" style={{ left: `${15 + i * 7}%` }} initial={{ y: 0, opacity: 1, scale: 0.4 }} animate={{ y: -220 - (i % 3) * 30, opacity: 0, scale: 1 }} transition={{ duration: 1.3, delay: i * 0.05 }}>
                    <Icon name="bubbles" size={34} />
                  </motion.div>
                ))}
              {anim?.a === 'play' && (
                <motion.div key={anim.k} className="absolute bottom-10" initial={{ x: -160, y: 0 }} animate={{ x: [-160, 0, 160], y: [0, -140, 0] }} transition={{ duration: 1.2 }}>
                  <Icon name="ball" size={50} />
                </motion.div>
              )}
              {anim?.a === 'cuddle' &&
                Array.from({ length: 6 }).map((_, i) => (
                  <motion.div key={`${anim.k}-${i}`} className="absolute top-1/3" style={{ left: `${30 + i * 8}%` }} initial={{ y: 0, opacity: 1, scale: 0.3 }} animate={{ y: -120, opacity: 0, scale: 1 }} transition={{ duration: 1.2, delay: i * 0.08 }}>
                    <Icon name="heart" size={32} />
                  </motion.div>
                ))}
            </AnimatePresence>
            <div className="absolute left-4 top-4 rounded-full border-4 border-[var(--ink)] bg-[#fffaf2] px-4 py-1 font-display text-2xl font-bold text-[var(--ink)]" data-testid="text-pet-name">
              {pet.name}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="paper-card flex flex-col gap-2 p-4">
              <Meter icon="apple" value={pet.hunger} color="#f2577a" testId="meter-hunger" />
              <Meter icon="bubbles" value={pet.clean} color="#5aa9e6" testId="meter-clean" />
              <Meter icon="heart" value={pet.happy} color="#fbbf3c" testId="meter-happy" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {ACTIONS.map((a) => (
                <Tap key={a.id} onTap={() => care(a.id)} className="flex-col gap-1 py-3 text-lg" color={a.color} testId={`button-care-${a.id}`} sound={null} disabled={!!anim}>
                  <Icon name={a.icon} size={56} />
                  {a.label}
                </Tap>
              ))}
            </div>
          </div>
        </div>
      )}
    </Scene>
  );
}
