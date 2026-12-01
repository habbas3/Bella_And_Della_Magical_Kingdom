import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Icon, type IconName } from '@/art/Icon';
import { Scene, Tap } from '@/components/kit';
import { nameOf, newId, praise, useGame } from '@/store/game';
import { say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import { COLOR_PAGES, PALETTE } from './pages';
import { DrawCanvas } from './DrawCanvas';

type Mode = 'color' | 'draw' | 'gallery';
const MODES: { id: Mode; icon: IconName; label: string }[] = [
  { id: 'color', icon: 'brush', label: 'Colour in' },
  { id: 'draw', icon: 'pencil', label: 'Draw' },
  { id: 'gallery', icon: 'image', label: 'Gallery' },
];

export function Swatches({ color, setColor }: { color: string; setColor: (c: string) => void }) {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto p-1">
      {PALETTE.map((c) => (
        <motion.button
          key={c}
          whileTap={{ scale: 0.85 }}
          animate={{ y: color === c ? -8 : 0, scale: color === c ? 1.1 : 1 }}
          onClick={() => {
            sfx.paint();
            setColor(c);
          }}
          data-testid={`swatch-${c.slice(1)}`}
          className="h-14 w-14 shrink-0 rounded-full border-4 border-[var(--ink)]"
          style={{ background: c, boxShadow: color === c ? '0 0 0 4px #fffaf2, 0 0 0 8px #3a1d47' : undefined }}
        />
      ))}
    </div>
  );
}

function Coloring({ onSave }: { onSave: (url: string) => void }) {
  const [pageIdx, setPageIdx] = useState(0);
  const [color, setColor] = useState(PALETTE[0]);
  const [fills, setFills] = useState<Record<string, Record<string, string>>>({});
  const svgRef = useRef<SVGSVGElement>(null);
  const page = COLOR_PAGES[pageIdx];
  const pf = fills[page.id] ?? {};

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        {COLOR_PAGES.map((p, i) => (
          <Tap key={p.id} onTap={() => { setPageIdx(i); say(p.label); }} className={`px-4 py-2 text-base ${i === pageIdx ? '' : 'opacity-60'}`} color={i === pageIdx ? '#fbbf3c' : '#fffaf2'} testId={`button-page-${p.id}`}>
            {p.label}
          </Tap>
        ))}
      </div>
      <div className="paper-card w-full max-w-[480px] overflow-hidden p-2">
        <svg ref={svgRef} viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" className="block h-auto w-full touch-none">
          {page.regions.map((r) => (
            <motion.path
              key={r.id}
              d={r.d}
              fill={pf[r.id] ?? '#ffffff'}
              stroke="#3a1d47"
              strokeWidth={4}
              strokeLinejoin="round"
              data-testid={`region-${r.id}`}
              animate={{ fill: pf[r.id] ?? '#ffffff' }}
              onPointerDown={() => {
                sfx.paint();
                setFills((f) => ({ ...f, [page.id]: { ...(f[page.id] ?? {}), [r.id]: color } }));
              }}
            />
          ))}
          {page.lines?.map((d, i) => <path key={i} d={d} fill="none" stroke="#3a1d47" strokeWidth={4} strokeLinecap="round" pointerEvents="none" />)}
        </svg>
      </div>
      <Swatches color={color} setColor={setColor} />
      <div className="flex gap-3">
        <Tap onTap={() => setFills((f) => ({ ...f, [page.id]: {} }))} className="gap-2 px-5 py-3 text-lg" testId="button-clear-coloring">
          <Icon name="eraser" size={30} /> Fresh page
        </Tap>
        <Tap
          onTap={() => {
            if (!svgRef.current) return;
            const xml = new XMLSerializer().serializeToString(svgRef.current);
            onSave(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`);
          }}
          className="gap-2 px-5 py-3 text-lg"
          color="#18a999"
          testId="button-save-coloring"
          sound={null}
        >
          <Icon name="save" size={30} /> <span className="text-[#fffaf2]">Save</span>
        </Tap>
      </div>
    </div>
  );
}

export default function ArtPage() {
  const { state, update, award } = useGame();
  const [mode, setMode] = useState<Mode>('color');
  const [confirm, setConfirm] = useState<string | null>(null);
  const who = nameOf(state.player);

  const save = (dataUrl: string) => {
    update((s) => ({ ...s, gallery: [{ id: newId(), dataUrl, by: s.player ?? 'sister', at: Date.now() }, ...s.gallery].slice(0, 30) }));
    sfx.success();
    award(1, `${praise(who)} Your picture is in the gallery!`);
  };

  return (
    <Scene
      title="Rainbow Art Studio"
      icon="palette"
      bg="linear-gradient(160deg,#d8f2fa 0%,#ffe3ea 50%,#fff1c9 100%)"
      narrate={`The Rainbow Art Studio! Pick a colour and tap the picture to paint, ${who}.`}
    >
      <div className="mb-4 flex justify-center gap-3">
        {MODES.map((m) => (
          <Tap
            key={m.id}
            onTap={() => {
              setMode(m.id);
              say(m.label);
            }}
            className="flex-col px-4 py-2 text-sm"
            color={mode === m.id ? '#fbbf3c' : '#fffaf2'}
            testId={`button-mode-${m.id}`}
          >
            <Icon name={m.icon} size={44} />
            {m.label}
          </Tap>
        ))}
      </div>
      {mode === 'color' && <Coloring onSave={save} />}
      {mode === 'draw' && <DrawCanvas onSave={save} />}
      {mode === 'gallery' &&
        (state.gallery.length === 0 ? (
          <div className="paper-card mx-auto flex max-w-md flex-col items-center gap-2 p-8 text-center">
            <motion.div animate={{ rotate: [0, -8, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <Icon name="image" size={90} />
            </motion.div>
            <p className="font-display text-xl font-bold text-[var(--ink)]">The gallery walls are waiting for your first masterpiece.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {state.gallery.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: i % 2 ? 2 : -2 }}
                className="relative rounded-xl border-[10px] border-[#fbbf3c] bg-[#fffaf2] p-1 shadow-[0_0_0_4px_#3a1d47,0_8px_0_4px_#3a1d47]"
                data-testid={`art-${a.id}`}
              >
                <img src={a.dataUrl} alt="Artwork" className="aspect-square w-full object-contain" />
                <div className="mt-1 text-center font-display text-sm font-bold text-[var(--ink)]">by {nameOf(a.by)}</div>
                {confirm === a.id ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#3a1d47]/60">
                    <Tap onTap={() => { update((s) => ({ ...s, gallery: s.gallery.filter((g) => g.id !== a.id) })); setConfirm(null); }} className="gap-1 px-4 py-2" color="#f2577a" testId={`button-confirm-delete-${a.id}`}>
                      <Icon name="trash" size={26} /> Remove
                    </Tap>
                    <Tap onTap={() => setConfirm(null)} className="px-4 py-2" testId={`button-keep-${a.id}`}>Keep it</Tap>
                  </div>
                ) : (
                  <button onClick={() => setConfirm(a.id)} className="absolute -right-4 -top-4 rounded-full border-[3px] border-[var(--ink)] bg-[#fffaf2] p-1" data-testid={`button-delete-${a.id}`} aria-label="Remove">
                    <Icon name="trash" size={24} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        ))}
    </Scene>
  );
}
