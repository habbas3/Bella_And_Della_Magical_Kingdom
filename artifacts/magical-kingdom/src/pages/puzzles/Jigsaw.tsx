import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Burst, shuffle, Tap } from '@/components/kit';
import { Icon } from '@/art/Icon';
import { praise } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import { PICTURES } from './pictures';

function scramble(n: number) {
  const base = Array.from({ length: n * n }, (_, i) => i);
  let s = shuffle(base);
  while (s.every((v, i) => v === i)) s = shuffle(base);
  return s;
}

export function Jigsaw({ size, name, onWin }: { size: number; name: string; onWin: () => void }) {
  const [pic, setPic] = useState(0);
  const [order, setOrder] = useState(() => scramble(size));
  const [sel, setSel] = useState<number | null>(null);
  const [won, setWon] = useState(false);
  const { Art } = PICTURES[pic];
  const cell = 300 / size;

  useEffect(() => {
    setOrder(scramble(size));
    setWon(false);
    setSel(null);
  }, [pic, size]);

  useEffect(() => {
    say('Tap a piece, then tap where it goes, to swap them. Make the picture!');
  }, []);

  const tap = (slot: number) => {
    if (won) return;
    if (sel === null) {
      sfx.tap();
      setSel(slot);
      return;
    }
    if (sel === slot) {
      setSel(null);
      return;
    }
    const o = [...order];
    [o[sel], o[slot]] = [o[slot], o[sel]];
    setOrder(o);
    setSel(null);
    sfx.pop();
    if (o.every((v, i) => v === i)) {
      setWon(true);
      sfx.success();
      say(`${praise(name)} You finished the ${PICTURES[pic].label} puzzle!`);
      setTimeout(onWin, 800);
    } else if (o[slot] === slot || o[sel] === sel) {
      sfx.paint();
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-3">
        {PICTURES.map((p, i) => (
          <motion.button
            key={p.id}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              sfx.tap();
              setPic(i);
              say(p.label);
            }}
            data-testid={`button-picture-${p.id}`}
            className={`h-16 w-16 overflow-hidden rounded-2xl border-4 border-[var(--ink)] ${pic === i ? 'ring-4 ring-[#fbbf3c]' : 'opacity-70'}`}
          >
            <svg viewBox="0 0 300 300" className="h-full w-full">
              <p.Art />
            </svg>
          </motion.button>
        ))}
      </div>
      <div className="paper-card relative w-full max-w-[460px] overflow-hidden p-2">
        <Burst trigger={won ? 1 : 0} />
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
          {order.map((piece, slot) => {
            const r = Math.floor(piece / size), c = piece % size;
            const right = piece === slot;
            return (
              <motion.button
                layout
                key={piece}
                onClick={() => tap(slot)}
                data-testid={`piece-${slot}`}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                animate={{ scale: sel === slot ? 0.9 : 1, rotate: sel === slot ? -4 : 0 }}
                className={`aspect-square overflow-hidden ${won ? '' : 'rounded-lg'} ${sel === slot ? 'ring-4 ring-[#f2577a]' : right && !won ? 'ring-2 ring-[#18a999]/60' : ''}`}
              >
                <svg viewBox={`${c * cell} ${r * cell} ${cell} ${cell}`} className="block h-full w-full">
                  <Art />
                </svg>
              </motion.button>
            );
          })}
        </div>
      </div>
      {won && (
        <Tap onTap={() => {
            setOrder(scramble(size));
            setWon(false);
          }} className="gap-2 px-6 py-3 text-xl" color="#fbbf3c" testId="button-jigsaw-again">
          <Icon name="swap" size={30} /> Again
        </Tap>
      )}
    </div>
  );
}
