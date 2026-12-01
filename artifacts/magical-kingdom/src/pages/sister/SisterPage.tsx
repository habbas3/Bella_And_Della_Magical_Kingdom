import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Icon, type IconName } from '@/art/Icon';
import { AnimalArt } from '@/art/Animal';
import { GirlFace, Scene, Tap } from '@/components/kit';
import { nameOf, useGame } from '@/store/game';
import { say } from '@/lib/speech';
import type { Girl } from '@/store/types';
import { QuizBoard } from '../garden/QuizBoard';
import { makeQuestion, type Topic } from '../garden/questions';

type Quest = 'bridge' | 'sky' | 'feast';
const QUESTS: { id: Quest; label: string; icon: IconName; goal: number; intro: string; color: string }[] = [
  { id: 'bridge', label: 'Build the Rainbow Bridge', icon: 'color', goal: 6, intro: 'Let\u2019s build a rainbow bridge together! Every answer adds a stripe.', color: '#ffd3dd' },
  { id: 'sky', label: 'Light up the Night Sky', icon: 'star', goal: 8, intro: 'The night sky is dark. Every answer lights a star!', color: '#e9dcf5' },
  { id: 'feast', label: 'A Picnic for Pickle the Dragon', icon: 'apple', goal: 6, intro: 'Pickle the dragon is hungry! Every answer adds a treat to the picnic.', color: '#c9f0ea' },
];
const RAINBOW = ['#f2577a', '#ff9a52', '#fbbf3c', '#3fb36a', '#5aa9e6', '#a78bfa'];
const DELLA_TOPICS: Topic[] = ['colors', 'shapes', 'count'];
const BELLA_TOPICS: Topic[] = ['math', 'letters', 'count', 'patterns'];

function Progress({ quest, n }: { quest: Quest; n: number }) {
  if (quest === 'bridge')
    return (
      <svg viewBox="0 0 300 150" className="w-full max-w-md">
        {RAINBOW.map((c, i) => (
          <motion.path
            key={c}
            d={`M${20 + i * 12} 140a${130 - i * 12} ${120 - i * 12} 0 01${260 - i * 24} 0`}
            fill="none"
            stroke={i < n ? c : '#e6d9e8'}
            strokeWidth="12"
            initial={false}
            animate={{ pathLength: i < n ? 1 : 0.999, opacity: i < n ? 1 : 0.5 }}
            transition={{ duration: 0.8 }}
          />
        ))}
        <ellipse cx="30" cy="140" rx="28" ry="10" fill="#fffaf2" stroke="#3a1d47" strokeWidth="3" />
        <ellipse cx="270" cy="140" rx="28" ry="10" fill="#fffaf2" stroke="#3a1d47" strokeWidth="3" />
      </svg>
    );
  if (quest === 'sky')
    return (
      <div className="relative h-36 w-full max-w-md overflow-hidden rounded-3xl border-4 border-[var(--ink)]" style={{ background: 'linear-gradient(#2a1a4a,#6b4b8f)' }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div key={i} className="absolute" style={{ left: `${6 + i * 11.5}%`, top: `${15 + ((i * 37) % 55)}%` }} animate={{ scale: i < n ? [0, 1.4, 1] : 0.5, opacity: i < n ? 1 : 0.2 }}>
            <Icon name="star" size={34} />
          </motion.div>
        ))}
      </div>
    );
  const treats: IconName[] = ['apple', 'cake', 'fish', 'egg', 'apple', 'cake'];
  return (
    <div className="flex w-full max-w-md items-end gap-2 rounded-3xl border-4 border-[var(--ink)] bg-[#fff1c9] px-3 pt-2">
      <div className="bob">
        <AnimalArt kind="dragon" size={100} mouth={n > 0 ? 'open' : 'smile'} />
      </div>
      <div className="flex flex-1 flex-wrap gap-1 pb-3">
        {treats.map((t, i) => (
          <motion.div key={i} animate={{ scale: i < n ? 1 : 0.4, opacity: i < n ? 1 : 0.25 }}>
            <Icon name={t} size={38} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function SisterPage() {
  const { state, update, award } = useGame();
  const [quest, setQuest] = useState<Quest | null>(null);
  const [n, setN] = useState(0);
  const [turn, setTurn] = useState(0);
  const [done, setDone] = useState(false);
  const girl: Girl = turn % 2 === 0 ? 'della' : 'bella';
  const name = nameOf(girl);
  const q = QUESTS.find((x) => x.id === quest);

  useEffect(() => {
    if (state.player !== 'sister') update((s) => ({ ...s, player: 'sister' }));
  }, [state.player, update]);

  const question = useMemo(() => {
    const lvl = state.settings.level[girl];
    const pool = lvl === 'big' ? BELLA_TOPICS : DELLA_TOPICS;
    return makeQuestion(pool[Math.floor(Math.random() * pool.length)], lvl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, girl]);

  const start = (id: Quest) => {
    const qq = QUESTS.find((x) => x.id === id)!;
    setQuest(id);
    setN(0);
    setTurn(0);
    setDone(false);
    say(`${qq.intro} Della goes first!`);
  };

  const correct = () => {
    if (!q) return;
    const nn = n + 1;
    setN(nn);
    if (nn >= q.goal) {
      setDone(true);
      award(3, `Bella and Della, you did it together! What a team of sisters!`);
      return;
    }
    const other = nameOf(girl === 'della' ? 'bella' : 'della');
    say(`Thank you, ${name}! Now it's ${other}'s turn. ${other}, can you help?`);
    setTimeout(() => setTurn((t) => t + 1), 2200);
  };

  return (
    <Scene title="Sister Bridge" icon="heart" bg="linear-gradient(180deg,#ffd3dd 0%,#fff1c9 50%,#c9f0ea 100%)" narrate={quest ? undefined : 'Sister time! Bella and Della, pick an adventure to do together. You take turns, and you win together!'}>
      <div className="mb-4 flex items-center justify-center gap-3">
        <GirlFace girl="bella" size={60} />
        <motion.div animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 1.1 }}>
          <Icon name="heart" size={44} />
        </motion.div>
        <GirlFace girl="della" size={60} />
      </div>
      {!q ? (
        <div className="mx-auto flex max-w-xl flex-col gap-4">
          {QUESTS.map((x, i) => (
            <motion.button
              key={x.id}
              data-testid={`button-quest-${x.id}`}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => start(x.id)}
              className="paper-card flex items-center gap-4 p-4"
              style={{ background: x.color }}
            >
              <Icon name={x.icon} size={72} />
              <span className="text-left font-display text-2xl font-bold text-[var(--ink)]">{x.label}</span>
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <div className="flex w-full items-center gap-3">
            <Tap onTap={() => setQuest(null)} className="h-14 w-14" color="#fff1c9" testId="button-quests" label="Adventures">
              <Icon name="grid" size={30} />
            </Tap>
            <div className="flex flex-1 justify-center" data-testid="progress-sister">
              <Progress quest={q.id} n={n} />
            </div>
          </div>
          {done ? (
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="paper-card flex w-full flex-col items-center gap-3 p-6 text-center">
              <div className="flex items-center gap-2">
                <GirlFace girl="bella" size={80} />
                <Icon name="heart" size={56} />
                <GirlFace girl="della" size={80} />
              </div>
              <p className="font-display text-3xl font-bold text-[var(--ink)]">Teamwork magic!</p>
              <p className="font-bold text-[#6b2b4f]">Bella helped. Della helped. Together you finished it.</p>
              <Tap onTap={() => start(q.id)} className="gap-2 px-6 py-3 text-xl" color="#fbbf3c" testId="button-quest-again">
                <Icon name="swap" size={30} /> Play again
              </Tap>
            </motion.div>
          ) : (
            <>
              <motion.div key={turn} initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} className="flex items-center gap-3 rounded-full border-4 border-[var(--ink)] px-4 py-1" style={{ background: girl === 'bella' ? '#ffb3c4' : '#8fe0d3' }} data-testid="text-turn">
                <GirlFace girl={girl} size={50} />
                <span className="font-display text-2xl font-bold text-[var(--ink)]">{name}&rsquo;s turn</span>
              </motion.div>
              <div className="w-full">
                <QuizBoard question={question} qKey={turn} name={name} onCorrect={correct} accent={girl === 'bella' ? '#ffb3c4' : '#8fe0d3'} />
              </div>
            </>
          )}
        </div>
      )}
    </Scene>
  );
}
