import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@/art/Icon';
import { GirlFace, Scene, Tap } from '@/components/kit';
import { nameOf, praise, useGame } from '@/store/game';
import { say } from '@/lib/speech';
import type { Girl } from '@/store/types';
import { QuizBoard } from './QuizBoard';
import { makeQuestion, TOPICS, type Topic } from './questions';

const GOAL = 5;

export default function GardenPage() {
  const { state, award } = useGame();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [round, setRound] = useState(0);
  const [bloom, setBloom] = useState(0);
  const sister = state.player === 'sister';
  const turnGirl: Girl = sister ? (round % 2 === 0 ? 'della' : 'bella') : (state.player as Girl) ?? 'bella';
  const level = state.settings.level[turnGirl];
  const name = nameOf(turnGirl);
  const q = useMemo(() => (topic ? makeQuestion(topic, level) : null), [topic, level, round]);

  const next = () => {
    const nb = bloom + 1;
    if (nb >= GOAL) {
      award(1, `${praise(sister ? 'Bella and Della' : name)} The whole garden bloomed!`);
      setBloom(0);
    } else {
      say(praise(name));
      setBloom(nb);
    }
    setRound((r) => r + 1);
    if (sister) setTimeout(() => say(`Now it's ${nameOf(round % 2 === 0 ? 'bella' : 'della')}'s turn!`), 1600);
  };

  return (
    <Scene
      title="Learning Garden"
      icon="flower"
      bg="linear-gradient(180deg,#c9f0ea 0%,#fff1c9 55%,#ffe1a8 100%)"
      narrate={topic ? undefined : `The Learning Garden! Pick a game, ${nameOf(state.player)}. Every right answer helps a flower grow.`}
    >
      {!topic ? (
        <div>
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
            {TOPICS.map((t, i) => (
              <motion.button
                key={t.id}
                data-testid={`button-topic-${t.id}`}
                initial={{ y: 40, opacity: 0, rotate: i % 2 ? 3 : -3 }}
                animate={{ y: 0, opacity: 1, rotate: i % 2 ? 1.5 : -1.5 }}
                transition={{ delay: i * 0.06, type: 'spring' }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setTopic(t.id);
                  setRound(0);
                  setBloom(0);
                }}
                className="paper-card flex flex-col items-center gap-1 py-5"
                style={{ background: t.color }}
              >
                <div className="bob" style={{ animationDelay: `${i * 0.2}s` }}>
                  <Icon name={t.icon} size={84} />
                </div>
                <span className="font-display text-xl font-bold text-[var(--ink)]">{t.label}</span>
              </motion.button>
            ))}
          </div>
          <p className="mt-6 text-center font-bold text-[#0f7f74]">
            {state.player === 'sister'
              ? 'Sisters take turns: Della goes first!'
              : `${nameOf(state.player)} plays at ${state.settings.level[(state.player as Girl) ?? 'bella'] === 'big' ? 'big-girl' : 'little-sprout'} level`}
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">
          <div className="mb-3 flex items-center gap-3">
            <Tap onTap={() => setTopic(null)} className="h-14 w-14" color="#fff1c9" testId="button-topics" label="Games">
              <Icon name="grid" size={30} />
            </Tap>
            {/* growing flowers progress */}
            <div className="flex flex-1 items-end justify-center gap-1 rounded-3xl border-4 border-[var(--ink)] bg-[#fffaf2]/80 px-2 py-1" data-testid="progress-bloom">
              {Array.from({ length: GOAL }).map((_, i) => (
                <motion.div key={i} animate={{ scale: i < bloom ? 1 : 0.45, opacity: i < bloom ? 1 : 0.35 }} transition={{ type: 'spring', stiffness: 300, damping: 10 }}>
                  <Icon name="flower" size={40} />
                </motion.div>
              ))}
            </div>
            {sister && (
              <motion.div key={turnGirl} initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
                <GirlFace girl={turnGirl} size={54} />
                <span className="font-display text-xs font-bold text-[var(--ink)]">{name}'s turn</span>
              </motion.div>
            )}
          </div>
          {q && <QuizBoard question={q} qKey={round} name={name} onCorrect={next} accent={turnGirl === 'bella' ? '#ffb3c4' : '#8fe0d3'} />}
        </div>
      )}
    </Scene>
  );
}
