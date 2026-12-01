import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Icon, type IconName } from '@/art/Icon';
import { Tap } from '@/components/kit';
import { sfx } from '@/lib/sound';
import { PALETTE } from './pages';
import { Swatches } from './ArtPage';

const PAPER = '#fffaf2';
type Tool = 'brush' | 'eraser' | 'star' | 'heart' | 'flower';
const SIZES = [6, 14, 26];

function stamp(ctx: CanvasRenderingContext2D, kind: Tool, x: number, y: number, color: string, r: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = '#3a1d47';
  ctx.lineWidth = 4;
  ctx.beginPath();
  if (kind === 'star') {
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const rr = i % 2 ? r * 0.45 : r;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
  } else if (kind === 'heart') {
    ctx.moveTo(0, r * 0.9);
    ctx.bezierCurveTo(-r * 1.4, 0, -r * 0.7, -r * 1.1, 0, -r * 0.35);
    ctx.bezierCurveTo(r * 0.7, -r * 1.1, r * 1.4, 0, 0, r * 0.9);
  } else {
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5;
      ctx.moveTo(Math.cos(a) * r * 0.6 + r * 0.4, Math.sin(a) * r * 0.6);
      ctx.arc(Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6, r * 0.4, 0, Math.PI * 2);
    }
  }
  ctx.fill();
  ctx.stroke();
  if (kind === 'flower') {
    ctx.beginPath();
    ctx.fillStyle = '#fbbf3c';
    ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function DrawCanvas({ onSave }: { onSave: (url: string) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState(PALETTE[0]);
  const [tool, setTool] = useState<Tool>('brush');
  const [size, setSize] = useState(1);
  const last = useRef<{ x: number; y: number } | null>(null);

  const clear = () => {
    const c = ref.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, c.width, c.height);
  };
  useEffect(clear, []);

  const pos = (e: React.PointerEvent) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };

  const tools: { id: Tool; icon: IconName }[] = [
    { id: 'brush', icon: 'brush' },
    { id: 'eraser', icon: 'eraser' },
    { id: 'star', icon: 'star' },
    { id: 'heart', icon: 'heart' },
    { id: 'flower', icon: 'flower' },
  ];

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="paper-card w-full max-w-[560px] overflow-hidden p-2">
        <canvas
          ref={ref}
          width={800}
          height={600}
          className="block aspect-[4/3] w-full touch-none rounded-2xl"
          data-testid="canvas-draw"
          onPointerDown={(e) => {
            const ctx = ref.current?.getContext('2d');
            if (!ctx) return;
            (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
            const p = pos(e);
            if (tool === 'star' || tool === 'heart' || tool === 'flower') {
              sfx.pop();
              stamp(ctx, tool, p.x, p.y, color, 30 + size * 14);
              return;
            }
            last.current = p;
            ctx.beginPath();
            ctx.fillStyle = tool === 'eraser' ? PAPER : color;
            ctx.arc(p.x, p.y, SIZES[size] * (tool === 'eraser' ? 1.6 : 1) / 2, 0, Math.PI * 2);
            ctx.fill();
          }}
          onPointerMove={(e) => {
            const ctx = ref.current?.getContext('2d');
            if (!ctx || !last.current) return;
            const p = pos(e);
            ctx.strokeStyle = tool === 'eraser' ? PAPER : color;
            ctx.lineWidth = SIZES[size] * (tool === 'eraser' ? 1.6 : 1);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(last.current.x, last.current.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
            last.current = p;
          }}
          onPointerUp={() => (last.current = null)}
          onPointerCancel={() => (last.current = null)}
        />
      </div>
      <Swatches color={color} setColor={setColor} />
      <div className="flex flex-wrap items-center justify-center gap-2">
        {tools.map((t) => (
          <motion.button
            key={t.id}
            whileTap={{ scale: 0.85 }}
            onClick={() => {
              sfx.tap();
              setTool(t.id);
            }}
            data-testid={`tool-${t.id}`}
            className={`flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[var(--ink)] ${tool === t.id ? 'bg-[#fbbf3c]' : 'bg-[#fffaf2]'}`}
          >
            <Icon name={t.icon} size={40} />
          </motion.button>
        ))}
        <div className="mx-1 flex items-center gap-1 rounded-2xl border-4 border-[var(--ink)] bg-[#fffaf2] px-2 py-1">
          {SIZES.map((s, i) => (
            <button key={s} onClick={() => { sfx.tap(); setSize(i); }} data-testid={`size-${i}`} className={`flex h-12 w-12 items-center justify-center rounded-xl ${size === i ? 'bg-[#ffd3dd]' : ''}`}>
              <span className="rounded-full bg-[var(--ink)]" style={{ width: 6 + i * 9, height: 6 + i * 9 }} />
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-3">
        <Tap onTap={clear} className="gap-2 px-5 py-3 text-lg" testId="button-clear-canvas" sound="whoosh">
          <Icon name="eraser" size={30} /> Clean paper
        </Tap>
        <Tap
          onTap={() => {
            const c = ref.current;
            if (!c) return;
            const small = document.createElement('canvas');
            small.width = 400;
            small.height = 300;
            small.getContext('2d')?.drawImage(c, 0, 0, 400, 300);
            onSave(small.toDataURL('image/jpeg', 0.75));
          }}
          className="gap-2 px-5 py-3 text-lg"
          color="#18a999"
          testId="button-save-canvas"
          sound={null}
        >
          <Icon name="save" size={30} /> <span className="text-[#fffaf2]">Save</span>
        </Tap>
      </div>
    </div>
  );
}
