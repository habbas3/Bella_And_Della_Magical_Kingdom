import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Icon, type IconName } from '@/art/Icon';
import { Burst, GirlFace, ParentGate, Scene, Tap } from '@/components/kit';
import { nameOf, praise, useGame } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import type { Girl, Routine } from '@/store/types';

const BRUSH_LINES = ['Brush the top teeth! Swish swish!', 'Now the bottom teeth! Round and round!', 'Brush the back teeth, way in the back!', 'Brush your front teeth and make a big smile!'];

function Timer({ total, onDone }: { total: number; onDone: () => void }) {
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(t);
  }, [running]);
  useEffect(() => {
    if (!running) return;
    const elapsed = total - left;
    if (left === 0) {
      setRunning(false);
      sfx.success();
      doneRef.current();
    } else if (elapsed > 0 && elapsed % 30 === 0) {
      sfx.pop();
      say(BRUSH_LINES[(elapsed / 30) % BRUSH_LINES.length]);
    }
  }, [left, running, total]);
  const pct = left / total;
  const R = 90;
  const C = 2 * Math.PI * R;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <svg viewBox="0 0 220 220" width={240} height={240}>
          <circle cx="110" cy="110" r={R} fill="#fffaf2" stroke="#3a1d47" strokeWidth="6" />
          <circle cx="110" cy="110" r={R} fill="none" stroke="#18a999" strokeWidth="16" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} transform="rotate(-90 110 110)" strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s linear' }} />
        </svg>
        <motion.div className="absolute inset-0 flex items-center justify-center" animate={running ? { rotate: [-10, 10, -10], y: [0, -6, 0] } : {}} transition={{ repeat: Infinity, duration: 0.6 }}>
          <Icon name="tooth" size={110} />
        </motion.div>
        {running &&
          [0, 1, 2].map((i) => (
            <motion.div key={i} className="absolute" style={{ left: `${30 + i * 20}%`, top: '20%' }} animate={{ y: [-0, -50], opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.4 }}>
              <Icon name="bubbles" size={28} />
            </motion.div>
          ))}
      </div>
      <div className="font-display text-4xl font-bold text-[var(--ink)]" data-testid="text-timer">
        {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
      </div>
      {!running && left > 0 && (
        <Tap
          onTap={() => {
            setRunning(true);
            say('Ready, set, brush! ' + BRUSH_LINES[0]);
          }}
          className="gap-2 px-8 py-4 text-2xl"
          color="#fbbf3c"
          testId="button-timer-start"
        >
          <Icon name="sun" size={36} /> {left === total ? 'Start!' : 'Keep going'}
        </Tap>
      )}
      {running && (
        <Tap onTap={() => setRunning(false)} className="px-6 py-3 text-lg" testId="button-timer-pause">
          Pause
        </Tap>
      )}
    </div>
  );
}

export default function MissionsPage() {
  const { state, update, award } = useGame();
  const [active, setActive] = useState<Routine | null>(null);
  const [gate, setGate] = useState(false);
  const [burst, setBurst] = useState(0);
  const who = nameOf(state.player);
  const girls: Girl[] = state.player === 'sister' || !state.player ? ['bella', 'della'] : [state.player];
  const doneFor = (r: Routine) => girls.every((g) => state.missionsDone[g].includes(r.id));

  const complete = () => {
    if (!active) return;
    const already = doneFor(active);
    update((s) => {
      const md = { ...s.missionsDone };
      girls.forEach((g) => (md[g] = md[g].includes(active.id) ? md[g] : [...md[g], active.id]));
      return { ...s, missionsDone: md };
    });
    setBurst((b) => b + 1);
    if (!already) award(2, `${praise(who)} Mission complete: ${active.label}!`);
    else {
      sfx.success();
      say(`${praise(who)} You did it again!`);
    }
    setTimeout(() => setActive(null), 1600);
  };

  return (
    <Scene title="Magic Missions" icon="sun" bg="linear-gradient(180deg,#fff1c9 0%,#ffd3dd 100%)" narrate={active ? undefined : `Today's magic missions, ${who}! Tap one to start. A grown-up will help you check it off.`}>
      {!active ? (
        <div className="mx-auto flex max-w-2xl flex-col gap-4">
          {state.routines.length === 0 && <p className="paper-card p-6 text-center font-display text-xl font-bold">No missions today. Ask a grown-up to add some!</p>}
          {state.routines.map((r, i) => {
            const done = doneFor(r);
            return (
              <motion.button
                key={r.id}
                data-testid={`button-mission-${r.id}`}
                initial={{ x: -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setActive(r);
                  say(r.timer ? `${r.label}. Press start, and brush until the circle is gone!` : `${r.label}. When you're finished, press the big check and a grown-up will help.`);
                }}
                className="paper-card relative flex items-center gap-4 p-3"
                style={{ background: done ? '#c9f0ea' : '#fffaf2' }}
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border-4 border-[var(--ink)] bg-[#fff1c9]">
                  <Icon name={r.icon as IconName} size={60} />
                </div>
                <span className="flex-1 text-left font-display text-2xl font-bold text-[var(--ink)]">{r.label}</span>
                <div className="flex gap-1">
                  {girls.map((g) => (
                    <div key={g} className="relative">
                      <GirlFace girl={g} size={44} />
                      {state.missionsDone[g].includes(r.id) && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -bottom-1 -right-1 rounded-full border-[3px] border-[var(--ink)] bg-[#18a999]">
                          <Icon name="check" size={20} />
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.button>
            );
          })}
          <p className="text-center text-sm font-bold text-[#8a5a73]">Missions start fresh each morning. Nothing is ever lost.</p>
        </div>
      ) : (
        <div className="paper-card relative mx-auto flex max-w-lg flex-col items-center gap-4 p-6">
          <Burst trigger={burst} />
          <h2 className="font-display text-3xl font-bold text-[var(--ink)]">{active.label}</h2>
          {active.timer ? (
            <Timer total={active.timer} onDone={() => say(`Sparkly clean teeth, ${who}! Now press the big check.`)} />
          ) : (
            <motion.div animate={{ y: [0, -12, 0], rotate: [0, 4, -4, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <Icon name={active.icon as IconName} size={160} />
            </motion.div>
          )}
          <div className="flex gap-3">
            <Tap onTap={() => setActive(null)} className="px-5 py-3 text-lg" testId="button-mission-back">
              <Icon name="back" size={30} />
            </Tap>
            <Tap onTap={() => setGate(true)} className="gap-2 px-6 py-3 text-2xl" color="#18a999" testId="button-mission-done">
              <Icon name="check" size={40} /> <span className="text-[#fffaf2]">I did it!</span>
            </Tap>
          </div>
        </div>
      )}
      <ParentGate
        open={gate}
        reason={active ? `Did ${who} finish "${active.label}"?` : undefined}
        onClose={() => setGate(false)}
        onPass={() => {
          setGate(false);
          complete();
        }}
      />
    </Scene>
  );
}
