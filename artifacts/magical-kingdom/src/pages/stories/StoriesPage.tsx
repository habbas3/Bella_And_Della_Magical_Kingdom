import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimalArt } from '@/art/Animal';
import { Icon } from '@/art/Icon';
import { PrincessArt } from '@/art/Princess';
import { Scene, Tap } from '@/components/kit';
import { useGame } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import { STORIES, type Backdrop as B } from './stories';

const INK = '#3a1d47';

const SKY: Record<B, [string, string]> = {
  forest: ['#bfe9d9', '#ffe1a8'],
  sky: ['#ffd3dd', '#c9f0ea'],
  night: ['#2a1a4a', '#6b4b8f'],
  cave: ['#7a3a3a', '#ff9a52'],
  garden: ['#fff1c9', '#ffb3c4'],
  sea: ['#5aa9e6', '#18a999'],
  castle: ['#e9dcf5', '#ffd3dd'],
};

export function Backdrop({ scene }: { scene: B }) {
  const [a, b] = SKY[scene];
  const dark = scene === 'night' || scene === 'cave';
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id={`g-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#g-${scene})`} />
      {dark &&
        Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={(i * 73) % 400} cy={(i * 37) % 140} r={1 + (i % 3)} fill="#fbe7a1" className="twinkle" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      {scene === 'night' && <path d="M330 30a34 34 0 1026 52 28 28 0 01-26-52z" fill="#fbe7a1" stroke={INK} strokeWidth="4" />}
      {scene === 'sky' &&
        [[60, 60], [230, 40], [320, 110]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y}c-16 0-16-22 0-22 2-14 28-16 32-4 12-8 30 0 26 12 12 2 10 16-2 16z`} fill="#fffaf2" stroke={INK} strokeWidth="3.5" className="bob" />
        ))}
      {scene === 'forest' &&
        [30, 90, 310, 370].map((x, i) => (
          <g key={x} transform={`translate(${x} ${150 + (i % 2) * 20})`} stroke={INK} strokeWidth="3.5" className="sway">
            <rect x="-5" y="0" width="10" height="40" fill="#c47a4a" />
            <path d="M0-60l30 60h-60z" fill={i % 2 ? '#18a999' : '#0f7f74'} />
          </g>
        ))}
      {scene === 'garden' &&
        Array.from({ length: 9 }).map((_, i) => (
          <g key={i} transform={`translate(${20 + i * 45} 220)`} className="sway" style={{ animationDelay: `${i * 0.2}s` }}>
            <path d="M0 40V0" stroke="#0f7f74" strokeWidth="4" />
            <circle r="10" fill={['#f2577a', '#fbbf3c', '#a78bfa'][i % 3]} stroke={INK} strokeWidth="3" />
          </g>
        ))}
      {scene === 'sea' &&
        [0, 1, 2].map((i) => (
          <path key={i} d={`M0 ${170 + i * 30}q50-20 100 0t100 0 100 0 100 0V260H0z`} fill={['#8fd3f0', '#5aa9e6', '#18a999'][i]} stroke={INK} strokeWidth="3" opacity=".9" />
        ))}
      {scene === 'cave' && <path d="M0 260V120c60-90 340-90 400 0v140z" fill="#3a1d47" opacity=".35" />}
      {scene === 'castle' && (
        <g stroke={INK} strokeWidth="4" opacity=".55">
          <rect x="40" y="60" width="60" height="120" rx="30" fill="#c9f0ea" />
          <rect x="300" y="60" width="60" height="120" rx="30" fill="#c9f0ea" />
        </g>
      )}
      {scene !== 'sea' && <path d="M0 225c100-20 300-20 400 0v35H0z" fill={dark ? '#3a2a6b' : '#ffd08a'} stroke={INK} strokeWidth="4" />}
    </svg>
  );
}

export default function StoriesPage() {
  const { state, update, award } = useGame();
  const [storyId, setStoryId] = useState<string | null>(null);
  const [nodeId, setNodeId] = useState('start');
  const story = STORIES.find((s) => s.id === storyId) ?? null;
  const node = story?.nodes[nodeId];

  useEffect(() => {
    if (!node || !story) return;
    const t = setTimeout(() => say(node.text), 500);
    if (node.ending) {
      const key = `${story.id}:${nodeId}`;
      if (!state.storiesDone.includes(key)) {
        update((s) => ({ ...s, storiesDone: [...s.storiesDone, key] }));
        setTimeout(() => award(2, 'A brand new ending! Sweet dreams, Bella and Della.'), 9000);
      }
    }
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storyId, nodeId]);

  return (
    <Scene title="Moonlight Stories" icon="book" bg="linear-gradient(180deg,#3a2a6b 0%,#6b4b8f 55%,#c9b3f0 100%)" narrate={story ? undefined : 'The Moonlight Story Room. Pick a story, and you choose what happens!'}>
      {!story || !node ? (
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-3">
          {STORIES.map((s, i) => {
            const endings = Object.entries(s.nodes).filter(([, n]) => n.ending);
            const found = endings.filter(([k]) => state.storiesDone.includes(`${s.id}:${k}`)).length;
            return (
              <motion.button
                key={s.id}
                data-testid={`button-story-${s.id}`}
                initial={{ y: 50, opacity: 0, rotate: i % 2 ? 2 : -2 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  sfx.magic();
                  setStoryId(s.id);
                  setNodeId('start');
                }}
                className="paper-card relative flex flex-col overflow-hidden"
              >
                <div className="relative h-44 w-full">
                  <Backdrop scene={s.cover} />
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bob">
                    <AnimalArt kind={s.friend} size={110} />
                  </div>
                </div>
                <div className="flex items-center gap-2 border-t-4 border-[var(--ink)] bg-[#fffaf2] p-3">
                  <Icon name={s.icon} size={36} />
                  <span className="flex-1 text-left font-display text-lg font-bold leading-tight text-[var(--ink)]">{s.title}</span>
                  <span className="flex items-center font-display text-sm font-bold text-[#6b4b8f]">
                    <Icon name="star" size={18} />
                    {found}/{endings.length}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={nodeId}
              initial={{ opacity: 0, rotateY: -25, x: 60 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: 25, x: -60 }}
              transition={{ duration: 0.5 }}
              className="paper-card overflow-hidden"
            >
              <div className="relative h-60 sm:h-72">
                <Backdrop scene={node.scene} />
                <div className="absolute bottom-1 left-[6%] bob">
                  <PrincessArt p={state.girls.bella.princess} size={110} />
                </div>
                <div className="absolute bottom-1 left-[28%] bob" style={{ animationDelay: '.6s' }}>
                  <PrincessArt p={state.girls.della.princess} size={90} />
                </div>
                {node.friend && (
                  <motion.div className="absolute bottom-3 right-[8%]" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>
                    <AnimalArt kind={node.friend} size={130} />
                  </motion.div>
                )}
              </div>
              <button onClick={() => say(node.text)} className="block w-full border-t-4 border-[var(--ink)] bg-[#fffaf2] p-5 text-left" data-testid="text-story">
                <p className="font-display text-lg font-medium leading-relaxed text-[var(--ink)] sm:text-xl">{node.text}</p>
              </button>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {node.choices?.map((c) => (
              <Tap
                key={c.to}
                onTap={() => {
                  say(c.label);
                  setTimeout(() => setNodeId(c.to), 900);
                }}
                className="gap-3 px-4 py-4 text-xl"
                color="#fbbf3c"
                testId={`button-choice-${c.to}`}
                sound="magic"
              >
                <Icon name={c.icon} size={56} />
                <span className="text-left">{c.label}</span>
              </Tap>
            ))}
            {node.ending && (
              <>
                <Tap onTap={() => setNodeId('start')} className="gap-3 px-4 py-4 text-xl" color="#c9b3f0" testId="button-story-again">
                  <Icon name="swap" size={48} /> Read again
                </Tap>
                <Tap onTap={() => setStoryId(null)} className="gap-3 px-4 py-4 text-xl" color="#fffaf2" testId="button-story-shelf">
                  <Icon name="book" size={48} /> More stories
                </Tap>
              </>
            )}
          </div>
        </div>
      )}
    </Scene>
  );
}
