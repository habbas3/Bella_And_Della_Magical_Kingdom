import { useState, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import { Icon, type IconName } from '@/art/Icon';
import { ParentGate, Tap } from '@/components/kit';
import { DEFAULT_MESSAGE, newId, useGame } from '@/store/game';
import { speechAvailable } from '@/lib/speech';
import type { Girl, Level } from '@/store/types';

const ROUTINE_ICONS: IconName[] = ['tooth', 'shirt', 'toys', 'moon', 'bath', 'book', 'plate', 'shoe', 'heart', 'sun'];

function Section({ title, icon, children }: { title: string; icon: IconName; children: ReactNode }) {
  return (
    <section className="paper-card p-5">
      <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-[var(--ink)]">
        <Icon name={icon} size={30} /> {title}
      </h2>
      {children}
    </section>
  );
}

function Seg<T extends string | number>({ value, options, onChange, testId }: { value: T; options: { v: T; label: string }[]; onChange: (v: T) => void; testId: string }) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-2xl border-[3px] border-[var(--ink)] bg-[#fff1e0] p-1">
      {options.map((o) => (
        <button
          key={String(o.v)}
          data-testid={`${testId}-${o.v}`}
          onClick={() => onChange(o.v)}
          className={`rounded-xl px-3 py-1.5 font-display text-sm font-bold ${value === o.v ? 'bg-[var(--ink)] text-[#fffaf2]' : 'text-[var(--ink)]'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function ParentPage() {
  const [, nav] = useLocation();
  const { state, update, reset } = useGame();
  const [unlocked, setUnlocked] = useState(false);
  const [msg, setMsg] = useState(state.daddyMessage);
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(0);
  const set = state.settings;

  if (!unlocked)
    return (
      <div className="min-h-[100dvh]" style={{ background: 'linear-gradient(#e9dcf5,#fff1e0)' }}>
        <ParentGate open onPass={() => setUnlocked(true)} onClose={() => nav('/map')} reason="Grown-up corner" />
      </div>
    );

  const setLevel = (g: Girl, l: Level) => update((s) => ({ ...s, settings: { ...s.settings, level: { ...s.settings.level, [g]: l } } }));

  return (
    <div className="min-h-[100dvh] pb-20" style={{ background: 'linear-gradient(180deg,#e9dcf5 0%,#fff1e0 40%)' }}>
      <header className="sticky top-0 z-20 flex items-center gap-3 bg-[#e9dcf5]/90 px-4 py-3 backdrop-blur">
        <Tap onTap={() => nav('/map')} className="h-14 w-14" color="#fbbf3c" testId="button-parent-back" label="Back">
          <Icon name="back" size={30} />
        </Tap>
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--ink)]">Grown-up Corner</h1>
          <p className="text-sm font-bold text-[#6b4b8f]">Everything here lives only on this device.</p>
        </div>
      </header>
      <div className="mx-auto grid max-w-3xl gap-5 px-4 pt-2">
        <Section title="Progress" icon="star">
          <div className="grid grid-cols-3 gap-3 text-center font-display text-[var(--ink)]">
            {[
              ['Bella', state.girls.bella.stars],
              ['Della', state.girls.della.stars],
              ['Kingdom', state.shared],
            ].map(([l, v]) => (
              <div key={l} className="rounded-2xl border-[3px] border-[var(--ink)] bg-[#fff1c9] p-2" data-testid={`text-progress-${String(l).toLowerCase()}`}>
                <div className="text-3xl font-bold">{v}</div>
                <div className="text-sm font-bold">{l} stars</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm font-semibold text-[#6b4b8f]">
            {state.pets.length} animals adopted &middot; {state.gallery.length} pictures saved &middot; {state.castle.length} castle treasures &middot; {state.storiesDone.length} story endings found
          </p>
        </Section>

        <Section title="Difficulty" icon="grid">
          {(['bella', 'della'] as const).map((g) => (
            <div key={g} className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-lg font-bold text-[var(--ink)]">{g === 'bella' ? 'Bella' : 'Della'}</span>
              <Seg
                value={set.level[g]}
                testId={`seg-level-${g}`}
                options={[
                  { v: 'little', label: 'Little sprout (to 5)' },
                  { v: 'big', label: 'Big girl (to 20, letters, sums)' },
                ]}
                onChange={(v) => setLevel(g, v)}
              />
            </div>
          ))}
        </Section>

        <Section title="Sound & voice" icon="speaker">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[var(--ink)]">All sound</span>
              <Seg value={set.muted ? 'off' : 'on'} testId="seg-sound" options={[{ v: 'on', label: 'On' }, { v: 'off', label: 'Muted' }]} onChange={(v) => update((s) => ({ ...s, settings: { ...s.settings, muted: v === 'off' } }))} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[var(--ink)]">Spoken narration</span>
              <Seg value={set.narration ? 'on' : 'off'} testId="seg-narration" options={[{ v: 'on', label: 'On' }, { v: 'off', label: 'Captions only' }]} onChange={(v) => update((s) => ({ ...s, settings: { ...s.settings, narration: v === 'on' } }))} />
            </div>
            {!speechAvailable && <p className="text-sm font-semibold text-[#b0405f]">This browser can&rsquo;t speak aloud, so picture captions will be shown instead.</p>}
          </div>
        </Section>

        <Section title="Gentle rest reminder" icon="moon">
          <p className="mb-2 text-sm font-semibold text-[#6b4b8f]">After this long, a sleepy moon kindly suggests a break. Nothing is lost.</p>
          <Seg
            value={set.restMinutes}
            testId="seg-rest"
            options={[0, 10, 15, 20, 30, 45].map((m) => ({ v: m, label: m ? `${m} min` : 'Off' }))}
            onChange={(v) => update((s) => ({ ...s, settings: { ...s.settings, restMinutes: v } }))}
          />
        </Section>

        <Section title="Daily routines" icon="sun">
          <div className="flex flex-col gap-3">
            {state.routines.map((r) => (
              <div key={r.id} className="rounded-2xl border-[3px] border-[var(--ink)] bg-[#fffaf2] p-3">
                <div className="flex items-center gap-2">
                  <input
                    value={r.label}
                    data-testid={`input-routine-${r.id}`}
                    onChange={(e) => update((s) => ({ ...s, routines: s.routines.map((x) => (x.id === r.id ? { ...x, label: e.target.value } : x)) }))}
                    className="min-w-0 flex-1 select-text rounded-xl border-2 border-[#d9c7d6] bg-[#fff1e0] px-3 py-2 font-bold text-[var(--ink)] outline-none focus:border-[var(--ink)]"
                  />
                  <button onClick={() => update((s) => ({ ...s, routines: s.routines.filter((x) => x.id !== r.id) }))} data-testid={`button-delete-routine-${r.id}`} aria-label="Delete routine">
                    <Icon name="trash" size={32} />
                  </button>
                </div>
                <div className="no-scrollbar mt-2 flex gap-1 overflow-x-auto">
                  {ROUTINE_ICONS.map((ic) => (
                    <button key={ic} onClick={() => update((s) => ({ ...s, routines: s.routines.map((x) => (x.id === r.id ? { ...x, icon: ic } : x)) }))} className={`shrink-0 rounded-xl p-1 ${r.icon === ic ? 'bg-[#fbbf3c]' : ''}`} data-testid={`button-routine-icon-${r.id}-${ic}`}>
                      <Icon name={ic} size={30} />
                    </button>
                  ))}
                </div>
                <label className="mt-2 flex items-center gap-2 text-sm font-bold text-[#6b4b8f]">
                  <input type="checkbox" checked={!!r.timer} onChange={(e) => update((s) => ({ ...s, routines: s.routines.map((x) => (x.id === r.id ? { ...x, timer: e.target.checked ? 120 : undefined } : x)) }))} data-testid={`checkbox-timer-${r.id}`} />
                  2-minute timer
                </label>
              </div>
            ))}
            <button
              onClick={() => update((s) => ({ ...s, routines: [...s.routines, { id: newId(), label: 'New mission', icon: 'heart' }] }))}
              className="flex items-center justify-center gap-2 rounded-2xl border-[3px] border-dashed border-[var(--ink)] py-3 font-display font-bold text-[var(--ink)]"
              data-testid="button-add-routine"
            >
              <Icon name="plus" size={24} /> Add a routine
            </button>
          </div>
        </Section>

        <Section title="Daddy's message" icon="heart">
          <textarea
            value={msg}
            onChange={(e) => {
              setMsg(e.target.value);
              setSaved(false);
            }}
            rows={7}
            data-testid="input-daddy-message"
            className="w-full select-text rounded-2xl border-[3px] border-[var(--ink)] bg-[#fffaf2] p-3 font-display text-base text-[var(--ink)] outline-none"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <Tap
              onTap={() => {
                update((s) => ({ ...s, daddyMessage: msg.trim() || DEFAULT_MESSAGE }));
                setSaved(true);
              }}
              className="px-5 py-2 text-base"
              color="#18a999"
              testId="button-save-message"
            >
              <span className="text-[#fffaf2]">{saved ? 'Saved' : 'Save message'}</span>
            </Tap>
            <Tap onTap={() => setMsg(DEFAULT_MESSAGE)} className="px-5 py-2 text-base" testId="button-default-message">
              Use the original
            </Tap>
          </div>
        </Section>

        <Section title="Start over" icon="trash">
          <p className="mb-3 text-sm font-semibold text-[#6b4b8f]">Clears stars, princesses, animals, art and castle. Daddy&rsquo;s message stays.</p>
          {confirmReset === 0 && (
            <Tap onTap={() => setConfirmReset(1)} className="px-5 py-2 text-base" color="#ffd3dd" testId="button-reset">
              Reset all progress
            </Tap>
          )}
          {confirmReset === 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-[#b0405f]">Are you sure? This can&rsquo;t be undone.</span>
              <Tap
                onTap={() => {
                  reset();
                  setConfirmReset(0);
                  nav('/');
                }}
                className="px-5 py-2 text-base"
                color="#f2577a"
                testId="button-reset-confirm"
              >
                <span className="text-[#fffaf2]">Yes, reset</span>
              </Tap>
              <Tap onTap={() => setConfirmReset(0)} className="px-5 py-2 text-base" testId="button-reset-cancel">
                Keep everything
              </Tap>
            </div>
          )}
        </Section>
      </div>
    </div>
  );
}
