import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useSearch } from 'wouter';
import { PrincessArt } from '@/art/Princess';
import { Icon } from '@/art/Icon';
import { Burst, Scene, Tap } from '@/components/kit';
import { praise, useGame } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import type { Girl, Princess } from '@/store/types';
import { CATALOG, TABS, previewWith, type Category } from './catalog';

function TabArt({ cat, p }: { cat: Category; p: Princess }) {
  const sample: Princess =
    cat === 'crown' ? { ...p, crown: p.crown === 'none' ? 'tiara' : p.crown } : cat === 'accessory' ? { ...p, accessory: 'wand' } : p;
  return <PrincessArt p={sample} size={44} />;
}

export default function DressUpPage() {
  const [, nav] = useLocation();
  const search = useSearch();
  const creating = search.includes('create=1');
  const { state, update } = useGame();
  const initialGirl: Girl = state.player === 'della' ? 'della' : 'bella';
  const [girl, setGirl] = useState<Girl>(initialGirl);
  const [tab, setTab] = useState<Category>('dress');
  const [burst, setBurst] = useState(0);
  const g = state.girls[girl];
  const p = g.princess;
  const name = girl === 'bella' ? 'Bella' : 'Della';

  const choose = (id: string, need: number, label: string) => {
    if (g.stars < need) {
      sfx.soft();
      say(`${label} unlocks with ${need} stars. Keep playing to collect more stars, ${name}!`);
      return;
    }
    sfx.pop();
    setBurst((b) => b + 1);
    say(label);
    update((s) => ({
      ...s,
      girls: { ...s.girls, [girl]: { ...s.girls[girl], princess: previewWith(s.girls[girl].princess, tab, id), created: true } },
    }));
  };

  return (
    <Scene
      title={creating ? `Make your princess, ${name}` : 'Dress-Up Studio'}
      icon="crown"
      bg="radial-gradient(130% 80% at 50% 0%, #f1e4ff 0%, #ffd3dd 55%, #ffe9c4 100%)"
      narrate={creating ? `Make your princess, ${name}! Tap the pictures to choose a dress, hair and a crown.` : `Welcome to the Dress-Up Studio, ${name}! Tap to try on dresses and crowns.`}
    >
      {state.player === 'sister' && (
        <div className="mb-3 flex justify-center gap-3">
          {(['bella', 'della'] as const).map((x) => (
            <Tap
              key={x}
              onTap={() => {
                setGirl(x);
                say(`Dressing ${x === 'bella' ? 'Bella' : 'Della'}`);
              }}
              className={`px-5 py-2 text-xl ${girl === x ? '' : 'opacity-60'}`}
              color={x === 'bella' ? '#ffb3c4' : '#8fe0d3'}
              testId={`button-dress-${x}`}
            >
              {x === 'bella' ? 'Bella' : 'Della'}
            </Tap>
          ))}
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
        {/* stage */}
        <div className="paper-card relative flex flex-col items-center overflow-hidden" style={{ background: 'linear-gradient(180deg,#fff1f5,#ffe3ea)' }}>
          <svg viewBox="0 0 300 60" className="absolute inset-x-0 top-0 w-full" aria-hidden>
            {Array.from({ length: 10 }).map((_, i) => (
              <path key={i} d={`M${i * 30} 0q15 50 30 0`} fill={i % 2 ? '#f2577a' : '#fbbf3c'} stroke="#3a1d47" strokeWidth="3" />
            ))}
          </svg>
          <Burst trigger={burst} />
          <motion.div key={JSON.stringify(p)} initial={{ scale: 0.92, rotate: -3 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }} className="bob mt-10">
            <PrincessArt p={p} size={220} />
          </motion.div>
          <div className="-mt-2 h-6 w-48 rounded-[50%] bg-[#3a1d47]/15" />
          <div className="mb-4 mt-2 font-display text-3xl font-bold text-[var(--ink)]" data-testid="text-princess-name">
            Princess {name}
          </div>
        </div>

        {/* wardrobe */}
        <div className="paper-card p-3">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
            {TABS.map((t) => (
              <motion.button
                key={t.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  sfx.tap();
                  setTab(t.id);
                  say(t.label);
                }}
                data-testid={`tab-${t.id}`}
                className={`flex shrink-0 flex-col items-center rounded-2xl border-4 border-[var(--ink)] px-2 pt-1 font-display text-xs font-bold text-[var(--ink)] ${tab === t.id ? 'bg-[#fbbf3c]' : 'bg-[#fff1e0]'}`}
              >
                <div className="h-11 w-11 overflow-hidden">
                  <TabArt cat={t.id} p={p} />
                </div>
                {t.label}
              </motion.button>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {CATALOG[tab].map((o) => {
              const locked = g.stars < o.need;
              const selected = p[tab] === o.id;
              return (
                <motion.button
                  key={o.id}
                  whileTap={{ scale: 0.88 }}
                  onClick={() => choose(o.id, o.need, o.label)}
                  data-testid={`option-${tab}-${o.id}`}
                  className={`relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-3xl border-4 border-[var(--ink)] ${selected ? 'bg-[#fbbf3c] shadow-[0_0_0_4px_#fffaf2,0_0_0_8px_#3a1d47]' : 'bg-[#fff5ec]'}`}
                >
                  {o.swatch ? (
                    <div className="h-3/5 w-3/5 rounded-full border-4 border-[var(--ink)]" style={{ background: o.swatch }} />
                  ) : (
                    <div className="-mb-6">
                      <PrincessArt p={previewWith(p, tab, o.id)} size={78} />
                    </div>
                  )}
                  {locked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#3a1d47]/45">
                      <Icon name="lock" size={34} />
                      <div className="mt-0.5 flex items-center rounded-full bg-[#fffaf2] px-2 font-display text-sm font-bold text-[var(--ink)]">
                        <Icon name="star" size={16} />
                        {o.need}
                      </div>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-5 flex justify-center">
        <Tap
          onTap={() => {
            sfx.success();
            say(praise(name) + ' You look magical!');
            update((s) => ({ ...s, girls: { ...s.girls, [girl]: { ...s.girls[girl], created: true } } }));
            setTimeout(() => nav('/map'), 900);
          }}
          className="gap-2 px-8 py-4 text-2xl"
          color="#18a999"
          testId="button-done-dressing"
          sound={null}
        >
          <Icon name="check" size={36} />
          <span className="text-[#fffaf2]">All done!</span>
        </Tap>
      </div>
    </Scene>
  );
}
