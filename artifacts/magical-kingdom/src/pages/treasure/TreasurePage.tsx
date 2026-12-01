import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@/art/Icon';
import { Burst, Scene, Tap } from '@/components/kit';
import { useGame } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import { ChestMark } from '../map/Landmarks';

export default function TreasurePage() {
  const { state } = useGame();
  const [open, setOpen] = useState(false);

  const openChest = () => {
    if (open) {
      say(state.daddyMessage);
      return;
    }
    sfx.magic();
    setOpen(true);
    setTimeout(() => say(state.daddyMessage), 900);
  };

  return (
    <Scene title="Daddy's Treasure Chest" icon="key" bg="radial-gradient(circle at 50% 35%, #fff1c9 0%, #ffb3c4 50%, #a78bfa 100%)" narrate="Daddy left a special treasure for you. Tap the chest to open it!">
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <motion.button
          onClick={openChest}
          data-testid="button-chest"
          whileTap={{ scale: 0.92 }}
          animate={open ? { y: 0 } : { rotate: [0, -4, 4, -2, 0] }}
          transition={open ? {} : { repeat: Infinity, duration: 1.6, repeatDelay: 1 }}
          className="relative"
        >
          <svg viewBox="-80 -80 160 130" width={260} height={210}>
            {open &&
              Array.from({ length: 8 }).map((_, i) => (
                <motion.path key={i} d="M0 0L-6 -70h12z" fill="#fbe7a1" opacity=".7" transform={`rotate(${-70 + i * 20})`} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.05 }} />
              ))}
            <ChestMark open={open} />
          </svg>
          <Burst trigger={open ? 1 : 0} />
        </motion.button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ y: 80, opacity: 0, scale: 0.6, rotate: -6 }}
              animate={{ y: 0, opacity: 1, scale: 1, rotate: -1 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}
              className="relative mt-2 w-full rounded-[1.5rem] border-4 border-[var(--ink)] p-6 shadow-[0_10px_0_var(--ink)] sm:p-8"
              style={{ background: 'repeating-linear-gradient(#fffaf2 0 34px, #f6e3d3 34px 36px)' }}
              data-testid="text-daddy-message"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <Icon name="heart" size={52} />
              </div>
              <p className="whitespace-pre-line font-display text-xl font-medium leading-[36px] text-[var(--ink)] sm:text-2xl">{state.daddyMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>
        {open && (
          <Tap onTap={() => say(state.daddyMessage)} className="mt-6 gap-2 px-6 py-3 text-xl" color="#fbbf3c" testId="button-read-again" sound={null}>
            <Icon name="speaker" size={34} /> Read it again
          </Tap>
        )}
      </div>
    </Scene>
  );
}
