import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { PrincessArt } from '@/art/Princess';
import { Icon } from '@/art/Icon';
import { Twinkle, useNarrate } from '@/components/kit';
import { useGame } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import type { Player } from '@/store/types';

export default function SelectPage() {
  const [, nav] = useLocation();
  const { state, update } = useGame();
  useNarrate("Who's playing today? Tap Bella, tap Della, or tap the heart to play together as sisters!");

  const pick = (p: Player) => {
    sfx.magic();
    update((s) => ({ ...s, player: p }));
    if (p !== 'sister' && !state.girls[p].created) {
      say(`Hello ${p === 'bella' ? 'Bella' : 'Della'}! Let's make your very own princess.`);
      setTimeout(() => nav('/dress-up?create=1'), 300);
    } else {
      setTimeout(() => nav('/map'), 300);
    }
  };

  return (
    <div
      className="relative flex min-h-[100dvh] w-full flex-col items-center overflow-hidden px-4 pb-10 pt-6"
      style={{ background: 'radial-gradient(120% 70% at 50% 0%, #ffd2b8 0%, #ffb3c4 45%, #c9b3f0 100%)' }}
    >
      {/* floating stars */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 20 20"
          width={10 + (i % 4) * 6}
          className="pointer-events-none absolute"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%` }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.1, 0.8] }}
          transition={{ repeat: Infinity, duration: 2 + (i % 3), delay: i * 0.2 }}
        >
          <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="#fffaf2" />
        </motion.svg>
      ))}

      <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="z-10 flex flex-col items-center text-center">
        <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
          <Twinkle size={70} />
        </motion.div>
        <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.3em] text-[#6b2b4f]">once upon a bedtime</p>
        <h1 className="font-display text-4xl font-bold leading-[0.95] text-[var(--ink)] sm:text-6xl" data-testid="text-title">
          Bella &amp; Della&rsquo;s
          <br />
          <span className="text-[#fffaf2] [-webkit-text-stroke:2px_var(--ink)] [paint-order:stroke_fill]" style={{ WebkitTextStroke: '8px #3a1d47' }}>
            Magical Kingdom
          </span>
        </h1>
      </motion.div>

      <div className="z-10 mt-6 grid w-full max-w-3xl grid-cols-2 gap-4 sm:gap-8">
        {(['bella', 'della'] as const).map((g, i) => (
          <motion.button
            key={g}
            data-testid={`button-player-${g}`}
            onClick={() => pick(g)}
            initial={{ y: 60, opacity: 0, rotate: i ? 4 : -4 }}
            animate={{ y: 0, opacity: 1, rotate: i ? 2 : -2 }}
            transition={{ delay: 0.15 + i * 0.12, type: 'spring', stiffness: 160, damping: 14 }}
            whileTap={{ scale: 0.92, rotate: 0 }}
            whileHover={{ y: -6 }}
            className="paper-card relative flex flex-col items-center overflow-hidden pt-3"
            style={{ background: g === 'bella' ? '#ffe3ea' : '#d6f5ef' }}
          >
            <div className="absolute inset-x-0 top-0 h-2/3" style={{ background: `radial-gradient(circle at 50% 70%, ${g === 'bella' ? '#ffb3c4' : '#8fe0d3'}, transparent 70%)` }} />
            <div className="bob relative">
              <PrincessArt p={state.girls[g].princess} size={150} />
            </div>
            <div
              className="relative -mt-4 mb-4 rounded-full border-4 border-[var(--ink)] px-5 py-1 font-display text-2xl font-bold text-[#fffaf2] sm:text-3xl"
              style={{ background: g === 'bella' ? 'var(--bella)' : 'var(--della)' }}
            >
              {g === 'bella' ? 'Bella' : 'Della'}
            </div>
            <div className="absolute right-2 top-2 flex items-center gap-0.5 rounded-full border-[3px] border-[var(--ink)] bg-[#fffaf2] px-2 font-display font-bold text-[var(--ink)]">
              <Icon name="star" size={20} />
              {state.girls[g].stars}
            </div>
            <div className="absolute left-2 top-2 rounded-full border-[3px] border-[var(--ink)] bg-[#fbbf3c] px-2 font-display text-sm font-bold text-[var(--ink)]">
              {g === 'bella' ? 'age 5' : 'age 3'}
            </div>
          </motion.button>
        ))}
      </div>

      <motion.button
        data-testid="button-player-sister"
        onClick={() => pick('sister')}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.45, type: 'spring' }}
        whileTap={{ scale: 0.92 }}
        className="paper-card z-10 -mt-3 flex w-full max-w-md items-center gap-3 px-4 py-3"
        style={{ background: 'linear-gradient(90deg,#ffd3dd,#fff1c9,#c9f0ea)' }}
      >
        <div className="flex -space-x-10">
          <PrincessArt p={state.girls.bella.princess} size={64} />
          <PrincessArt p={state.girls.della.princess} size={64} />
        </div>
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
          <Icon name="heart" size={46} />
        </motion.div>
        <div className="text-left">
          <div className="font-display text-2xl font-bold text-[var(--ink)]">Sister Mode</div>
          <div className="text-sm font-bold text-[#6b2b4f]">Play together, take turns</div>
        </div>
      </motion.button>
    </div>
  );
}
