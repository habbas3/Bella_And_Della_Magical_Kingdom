import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Icon, type IconName } from '@/art/Icon';
import { shuffle, Tap } from '@/components/kit';
import { praise } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';

const INK = '#3a1d47';
const SPOTS = [
  { x: 8, y: 14 }, { x: 78, y: 10 }, { x: 46, y: 30 }, { x: 18, y: 56 }, { x: 70, y: 48 }, { x: 88, y: 72 },
  { x: 36, y: 80 }, { x: 58, y: 66 }, { x: 6, y: 84 }, { x: 28, y: 36 },
];
const ITEMS: IconName[] = ['key', 'star', 'apple', 'fish', 'crown', 'heart', 'moon', 'flower', 'ball', 'egg'];

function setup(n: number) {
  const pos = shuffle(SPOTS);
  return shuffle(ITEMS).slice(0, n).map((it, i) => ({ it, ...pos[i], rot: Math.random() * 50 - 25 }));
}

function Forest() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <rect width="400" height="300" fill="#c9f0ea" />
      <path d="M0 120c80-40 160-40 220-10s120 10 180-10v200H0z" fill="#8fe0d3" stroke={INK} strokeWidth="4" />
      <path d="M0 190c90-30 180-20 260 0s110 0 140-10v120H0z" fill="#ffe1a8" stroke={INK} strokeWidth="4" />
      {[[30, 150], [110, 130], [200, 160], [300, 120], [360, 170], [150, 220], [260, 230]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
          <rect x="-5" y="0" width="10" height="30" fill="#c47a4a" />
          <circle cy="-14" r="30" fill={i % 2 ? '#18a999' : '#0f7f74'} />
          <circle cx="-14" cy="-24" r="5" fill="#f2577a" />
        </g>
      ))}
      {[[60, 260], [180, 280], [330, 260]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}c-10-20 10-30 20-10 10-20 30-10 20 10z`} fill="#ffb3c4" stroke={INK} strokeWidth="3" />
      ))}
    </svg>
  );
}

export function Hidden({ count, name, onWin }: { count: number; name: string; onWin: () => void }) {
  const [items, setItems] = useState(() => setup(count));
  const [found, setFound] = useState<IconName[]>([]);
  const done = found.length === items.length;

  useEffect(() => {
    say(`Can you find the hidden treasures in the forest? Look for the ${items.map((i) => i.it).join(', ')}.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2" data-testid="list-hidden">
        {items.map((i) => (
          <button
            key={i.it}
            onClick={() => say(`Find the ${i.it}`)}
            className={`flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[var(--ink)] ${found.includes(i.it) ? 'bg-[#18a999]' : 'bg-[#fffaf2]'}`}
          >
            {found.includes(i.it) ? <Icon name="check" size={36} /> : <Icon name={i.it} size={42} />}
          </button>
        ))}
      </div>
      <div className="paper-card relative aspect-[4/3] w-full max-w-2xl overflow-hidden" data-testid="scene-hidden">
        <Forest />
        {items.map((i) => {
          const f = found.includes(i.it);
          return (
            <motion.button
              key={i.it}
              data-testid={`hidden-${i.it}`}
              className="absolute flex h-14 w-14 items-center justify-center"
              style={{ left: `${i.x}%`, top: `${i.y}%` }}
              animate={f ? { scale: [1, 1.8, 1.3], opacity: [1, 1, 0.9] } : { opacity: 0.85 }}
              onClick={() => {
                if (f) return;
                sfx.success();
                const nf = [...found, i.it];
                setFound(nf);
                if (nf.length === items.length) {
                  say(`${praise(name)} You found every treasure!`);
                  setTimeout(onWin, 700);
                } else say(`You found the ${i.it}!`);
              }}
            >
              <div style={{ transform: `rotate(${i.rot}deg) scale(${f ? 1 : 0.62})` }}>
                <Icon name={i.it} size={48} />
              </div>
              {f && <div className="absolute inset-0 rounded-full border-4 border-[#fbbf3c]" />}
            </motion.button>
          );
        })}
      </div>
      {done && (
        <Tap
          onTap={() => {
            setItems(setup(count));
            setFound([]);
          }}
          className="gap-2 px-6 py-3 text-xl"
          color="#fbbf3c"
          testId="button-hidden-again"
        >
          <Icon name="swap" size={30} /> Again
        </Tap>
      )}
    </div>
  );
}
