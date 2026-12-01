import { useState } from 'react';
import { motion } from 'framer-motion';
import { Icon, type IconName } from '@/art/Icon';
import { Scene, Tap } from '@/components/kit';
import { nameOf, praise, useGame } from '@/store/game';
import type { Girl } from '@/store/types';
import { Jigsaw } from './Jigsaw';
import { Memory } from './Memory';
import { Hidden } from './Hidden';

type Game = 'jigsaw' | 'memory' | 'hidden';
const GAMES: { id: Game; label: string; icon: IconName; color: string }[] = [
  { id: 'jigsaw', label: 'Picture puzzle', icon: 'grid', color: '#fff1c9' },
  { id: 'memory', label: 'Matching cards', icon: 'cards', color: '#e9dcf5' },
  { id: 'hidden', label: 'Hidden treasures', icon: 'search', color: '#c9f0ea' },
];

export default function PuzzlePage() {
  const { state, award } = useGame();
  const [game, setGame] = useState<Game | null>(null);
  const who = nameOf(state.player);
  // sister mode plays at the gentler level so both can join in
  const lvlGirl: Girl = state.player === 'bella' ? 'bella' : 'della';
  const big = state.settings.level[lvlGirl] === 'big';
  const win = () => {
    award(1, praise(who));
  };

  return (
    <Scene title="Puzzle Island" icon="grid" bg="linear-gradient(180deg,#bde7f5 0%,#d8f2fa 40%,#ffe1a8 100%)" narrate={game ? undefined : `Puzzle Island! Pick a puzzle, ${who}.`}>
      {!game ? (
        <div className="mx-auto flex max-w-xl flex-col gap-4">
          {GAMES.map((g, i) => (
            <motion.button
              key={g.id}
              data-testid={`button-game-${g.id}`}
              initial={{ x: i % 2 ? 80 : -80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setGame(g.id)}
              className={`paper-card flex items-center gap-4 p-4 ${i % 2 ? 'ml-8 flex-row-reverse' : 'mr-8'}`}
              style={{ background: g.color }}
            >
              <div className="bob">
                <Icon name={g.icon} size={90} />
              </div>
              <span className="font-display text-2xl font-bold text-[var(--ink)]">{g.label}</span>
            </motion.button>
          ))}
        </div>
      ) : (
        <div>
          <div className="mb-3">
            <Tap onTap={() => setGame(null)} className="h-14 w-14" color="#fff1c9" testId="button-games" label="Puzzles">
              <Icon name="grid" size={30} />
            </Tap>
          </div>
          {game === 'jigsaw' && <Jigsaw size={big ? 3 : 2} name={who} onWin={win} />}
          {game === 'memory' && <Memory pairs={big ? 6 : 3} name={who} onWin={win} />}
          {game === 'hidden' && <Hidden count={big ? 6 : 3} name={who} onWin={win} />}
        </div>
      )}
    </Scene>
  );
}
