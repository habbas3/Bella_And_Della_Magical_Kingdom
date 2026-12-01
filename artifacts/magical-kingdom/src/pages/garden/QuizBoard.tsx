import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Burst } from '@/components/kit';
import { gentleTry } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import type { Question } from './questions';

export function QuizBoard({
  question,
  qKey,
  name,
  onCorrect,
  accent = '#fbbf3c',
}: {
  question: Question;
  qKey: number;
  name: string;
  onCorrect: () => void;
  accent?: string;
}) {
  const [wrong, setWrong] = useState<string | null>(null);
  const [right, setRight] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    setWrong(null);
    setRight(null);
    const t = setTimeout(() => say(question.prompt), 400);
    return () => clearTimeout(t);
  }, [qKey, question.prompt]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={qKey}
        initial={{ x: 120, opacity: 0, rotate: 3 }}
        animate={{ x: 0, opacity: 1, rotate: 0 }}
        exit={{ x: -120, opacity: 0, rotate: -3 }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        className="relative"
      >
        <button
          className="paper-card relative flex min-h-[170px] w-full flex-col items-center justify-center gap-2 p-4"
          onClick={() => say(question.prompt)}
          data-testid="button-question"
        >
          <Burst trigger={burst} color={accent} />
          {question.visual}
          <p className="mt-2 font-display text-lg font-semibold text-[#6b2b4f] sm:text-xl" data-testid="text-question">
            {question.prompt}
          </p>
        </button>
        <div className={`mt-5 grid gap-3 sm:gap-5 ${question.choices.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'}`}>
          {question.choices.map((c, i) => (
            <motion.button
              key={c.id + i}
              data-testid={`button-choice-${c.id}`}
              initial={{ y: 40, opacity: 0 }}
              animate={
                right === c.id
                  ? { scale: [1, 1.25, 1.1], y: 0, opacity: 1 }
                  : wrong === c.id
                    ? { x: [0, -12, 12, -8, 8, 0], y: 0, opacity: 1 }
                    : { y: 0, opacity: right ? 0.4 : 1 }
              }
              transition={{ delay: right || wrong ? 0 : 0.1 + i * 0.07 }}
              whileTap={{ scale: 0.88 }}
              onClick={() => {
                if (right) return;
                say(c.say);
                if (c.correct) {
                  sfx.success();
                  setRight(c.id);
                  setBurst((b) => b + 1);
                  setTimeout(onCorrect, 900);
                } else {
                  sfx.tryAgain();
                  setWrong(c.id);
                  setTimeout(() => say(gentleTry(name)), 700);
                  setTimeout(() => setWrong(null), 600);
                }
              }}
              className="storybtn flex aspect-square items-center justify-center bg-[#fffaf2]"
              style={right === c.id ? { background: accent } : undefined}
            >
              {c.node}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
