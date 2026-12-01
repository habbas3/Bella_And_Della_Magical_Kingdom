import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Icon, type IconName } from '@/art/Icon';
import { shuffle, Tap } from '@/components/kit';
import { praise } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';

const FACES: IconName[] = ['star', 'heart', 'apple', 'moon', 'crown', 'flower', 'fish', 'sun'];

function deal(pairs: number) {
  const faces = shuffle(FACES).slice(0, pairs);
  return shuffle([...faces, ...faces]).map((f, i) => ({ id: i, face: f }));
}

export function Memory({ pairs, name, onWin }: { pairs: number; name: string; onWin: () => void }) {
  const [cards, setCards] = useState(() => deal(pairs));
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<IconName[]>([]);
  const done = found.length === pairs;

  useEffect(() => {
    say('Find the matching pairs! Tap two cards.');
  }, []);

  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || found.includes(cards[i].face)) return;
    sfx.tap();
    const o = [...open, i];
    setOpen(o);
    if (o.length === 2) {
      const [a, b] = o;
      if (cards[a].face === cards[b].face) {
        setTimeout(() => {
          sfx.success();
          const nf = [...found, cards[a].face];
          setFound(nf);
          setOpen([]);
          if (nf.length === pairs) {
            say(`${praise(name)} You found every pair!`);
            setTimeout(onWin, 600);
          } else say(`A match! Two ${cards[a].face}s!`);
        }, 450);
      } else {
        setTimeout(() => {
          sfx.soft();
          setOpen([]);
        }, 1000);
      }
    }
  };

  const cols = pairs <= 3 ? 'grid-cols-3' : 'grid-cols-4';
  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`grid w-full max-w-[520px] gap-3 ${cols}`}>
        {cards.map((c, i) => {
          const up = open.includes(i) || found.includes(c.face);
          return (
            <motion.button
              key={c.id}
              onClick={() => flip(i)}
              data-testid={`card-${i}`}
              animate={{ rotateY: up ? 180 : 0, scale: found.includes(c.face) ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 0.4 }}
              className="relative aspect-[3/4] [transform-style:preserve-3d]"
            >
              <div className="absolute inset-0 flex items-center justify-center rounded-3xl border-4 border-[var(--ink)] [backface-visibility:hidden]" style={{ background: 'repeating-linear-gradient(45deg,#a78bfa 0 10px,#c4b5fd 10px 20px)' }}>
                <Icon name="sparkle" size={44} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center rounded-3xl border-4 border-[var(--ink)] bg-[#fffaf2] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <Icon name={c.face} size={60} />
              </div>
            </motion.button>
          );
        })}
      </div>
      {done && (
        <Tap
          onTap={() => {
            setCards(deal(pairs));
            setFound([]);
          }}
          className="gap-2 px-6 py-3 text-xl"
          color="#fbbf3c"
          testId="button-memory-again"
        >
          <Icon name="swap" size={30} /> Again
        </Tap>
      )}
    </div>
  );
}
