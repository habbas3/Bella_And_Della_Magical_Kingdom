import type { ReactNode } from 'react';
import { Icon, type IconName } from '@/art/Icon';
import { shuffle } from '@/components/kit';
import type { Level } from '@/store/types';

export type Topic = 'count' | 'letters' | 'shapes' | 'colors' | 'patterns' | 'math';

export interface Choice {
  id: string;
  node: ReactNode;
  correct: boolean;
  say: string;
}
export interface Question {
  prompt: string;
  visual: ReactNode;
  choices: Choice[];
}

const INK = '#3a1d47';
const rnd = (n: number) => Math.floor(Math.random() * n);
const pick = <T,>(a: T[]) => a[rnd(a.length)];

export const COLORS = [
  { id: 'red', label: 'red', hex: '#e9424f' },
  { id: 'yellow', label: 'yellow', hex: '#fbcf3c' },
  { id: 'blue', label: 'blue', hex: '#3d8fe0' },
  { id: 'green', label: 'green', hex: '#3fb36a' },
  { id: 'purple', label: 'purple', hex: '#9b6cf0' },
  { id: 'orange', label: 'orange', hex: '#ff8a3c' },
  { id: 'pink', label: 'pink', hex: '#ff8fb6' },
];

export const SHAPES = ['circle', 'square', 'triangle', 'star', 'heart', 'oval', 'diamond', 'rectangle', 'hexagon'] as const;
type ShapeId = (typeof SHAPES)[number];

export function Shape({ id, color = '#f2577a', size = 70 }: { id: ShapeId; color?: string; size?: number }) {
  const p = { fill: color, stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const };
  let el: ReactNode;
  switch (id) {
    case 'circle': el = <circle cx="50" cy="50" r="38" {...p} />; break;
    case 'square': el = <rect x="14" y="14" width="72" height="72" rx="6" {...p} />; break;
    case 'triangle': el = <path d="M50 10l42 78H8z" {...p} />; break;
    case 'star': el = <path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30-23-20 30-3z" {...p} />; break;
    case 'heart': el = <path d="M50 88S10 64 10 36c0-14 10-22 21-22 9 0 15 5 19 12 4-7 10-12 19-12 11 0 21 8 21 22 0 28-40 52-40 52z" {...p} />; break;
    case 'oval': el = <ellipse cx="50" cy="50" rx="42" ry="28" {...p} />; break;
    case 'diamond': el = <path d="M50 6l38 44-38 44-38-44z" {...p} />; break;
    case 'rectangle': el = <rect x="8" y="26" width="84" height="48" rx="6" {...p} />; break;
    case 'hexagon': el = <path d="M28 12h44l22 38-22 38H28L6 50z" {...p} />; break;
  }
  return <svg viewBox="0 0 100 100" width={size} height={size}>{el}</svg>;
}

const WORDS: { word: string; icon: IconName }[] = [
  { word: 'Apple', icon: 'apple' },
  { word: 'Ball', icon: 'ball' },
  { word: 'Cat', icon: 'cat' },
  { word: 'Egg', icon: 'egg' },
  { word: 'Fish', icon: 'fish' },
  { word: 'Heart', icon: 'heart' },
  { word: 'Moon', icon: 'moon' },
  { word: 'Sun', icon: 'sun' },
  { word: 'Tree', icon: 'tree' },
  { word: 'Crown', icon: 'crown' },
  { word: 'Book', icon: 'book' },
  { word: 'Star', icon: 'star' },
  { word: 'Key', icon: 'key' },
];

function Num({ n }: { n: number | string }) {
  return <span className="font-display text-5xl font-bold text-[var(--ink)] sm:text-6xl">{n}</span>;
}

function Flowers({ n, kind = 'flower' }: { n: number; kind?: IconName }) {
  return (
    <div className="mx-auto flex max-w-md flex-wrap justify-center gap-1">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="bob" style={{ animationDelay: `${i * 0.12}s` }}>
          <Icon name={kind} size={n > 10 ? 38 : 56} />
        </div>
      ))}
    </div>
  );
}

function numberChoices(ans: number, count: number, max: number): Choice[] {
  const set = new Set([ans]);
  while (set.size < count) {
    const v = Math.max(0, Math.min(max, ans + rnd(7) - 3));
    set.add(v === ans ? rnd(max + 1) : v);
  }
  return shuffle([...set]).map((v) => ({ id: String(v), node: <Num n={v} />, correct: v === ans, say: String(v) }));
}

export function makeQuestion(topic: Topic, level: Level): Question {
  const little = level === 'little';
  const nChoices = little ? 3 : 4;
  switch (topic) {
    case 'count': {
      const max = little ? 5 : 20;
      const n = 1 + rnd(max);
      const thing = pick<IconName>(['flower', 'star', 'apple', 'heart', 'fish']);
      const nm: Record<string, string> = { flower: 'flowers', star: 'stars', apple: 'apples', heart: 'hearts', fish: 'fish' };
      return { prompt: `How many ${nm[thing]}? Count with me!`, visual: <Flowers n={n} kind={thing} />, choices: numberChoices(n, nChoices, max) };
    }
    case 'letters': {
      if (little) {
        const L = shuffle('ABCDEFGHIJKLMNOPRSTW'.split('')).slice(0, nChoices);
        const ans = L[0];
        return {
          prompt: `Find the letter ${ans}!`,
          visual: <div className="font-display text-8xl font-bold text-[#18a999] [-webkit-text-stroke:3px_#3a1d47]">{ans}</div>,
          choices: shuffle(L).map((l) => ({ id: l, node: <Num n={l} />, correct: l === ans, say: l })),
        };
      }
      const w = pick(WORDS);
      const ans = w.word[0];
      const others = shuffle('ABCDEFGHKLMNPRSTW'.split('').filter((x) => x !== ans)).slice(0, nChoices - 1);
      return {
        prompt: `${w.word}! What sound does ${w.word} start with? Which letter?`,
        visual: (
          <div className="flex flex-col items-center">
            <Icon name={w.icon} size={120} />
            <span className="font-display text-3xl font-bold text-[var(--ink)]">
              <span className="text-[#c9b3f0]">_</span>
              {w.word.slice(1).toLowerCase()}
            </span>
          </div>
        ),
        choices: shuffle([ans, ...others]).map((l) => ({ id: l, node: <Num n={l + l.toLowerCase()} />, correct: l === ans, say: l })),
      };
    }
    case 'shapes': {
      const pool = (little ? SHAPES.slice(0, 5) : SHAPES) as readonly ShapeId[];
      const opts = shuffle([...pool]).slice(0, nChoices);
      const ans = opts[0];
      const colorOf = (i: number) => ['#f2577a', '#fbbf3c', '#18a999', '#a78bfa'][i % 4];
      return {
        prompt: `Find the ${ans}!`,
        visual: little ? <Shape id={ans} color="#fffaf2" size={110} /> : <div className="font-display text-4xl font-bold text-[var(--ink)]">{ans}</div>,
        choices: shuffle(opts).map((s, i) => ({ id: s, node: <Shape id={s} color={colorOf(i)} size={76} />, correct: s === ans, say: s })),
      };
    }
    case 'colors': {
      if (!little && Math.random() < 0.45) {
        const mixes = [
          { a: 'blue', b: 'yellow', c: 'green' },
          { a: 'red', b: 'yellow', c: 'orange' },
          { a: 'red', b: 'blue', c: 'purple' },
        ];
        const m = pick(mixes);
        const hex = (id: string) => COLORS.find((c) => c.id === id)!.hex;
        const opts = shuffle(['green', 'orange', 'purple', 'pink']).slice(0, 4);
        if (!opts.includes(m.c)) opts[0] = m.c;
        return {
          prompt: `Magic mixing! ${m.a} and ${m.b} make which colour?`,
          visual: (
            <div className="flex items-center gap-2">
              <Blob c={hex(m.a)} /> <Icon name="plus" size={40} /> <Blob c={hex(m.b)} />
            </div>
          ),
          choices: shuffle(opts).map((id) => ({ id, node: <Blob c={hex(id)} />, correct: id === m.c, say: id })),
        };
      }
      const opts = shuffle(COLORS).slice(0, nChoices);
      const ans = opts[0];
      return {
        prompt: `Tap the ${ans.label} one!`,
        visual: <div className="font-display text-5xl font-bold" style={{ color: ans.hex, WebkitTextStroke: '2px #3a1d47' }}>{ans.label}</div>,
        choices: shuffle(opts).map((c) => ({ id: c.id, node: <Blob c={c.hex} />, correct: c.id === ans.id, say: c.label })),
      };
    }
    case 'patterns': {
      const items: { s: ShapeId; c: string }[] = shuffle([
        { s: 'circle' as ShapeId, c: '#f2577a' },
        { s: 'star' as ShapeId, c: '#fbbf3c' },
        { s: 'heart' as ShapeId, c: '#a78bfa' },
        { s: 'square' as ShapeId, c: '#18a999' },
      ]);
      const unit = little ? [items[0], items[1]] : pick([[items[0], items[1], items[2]], [items[0], items[0], items[1]], [items[0], items[1], items[1]]]);
      const len = little ? 5 : 7;
      const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
      const ans = unit[len % unit.length];
      const opts = shuffle(items.slice(0, nChoices).some((x) => x === ans) ? items.slice(0, nChoices) : [ans, ...items.slice(0, nChoices - 1)]);
      return {
        prompt: 'What comes next in the pattern?',
        visual: (
          <div className="flex flex-wrap items-center justify-center gap-1">
            {seq.map((x, i) => <Shape key={i} id={x.s} color={x.c} size={little ? 56 : 44} />)}
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-dashed border-[var(--ink)] font-display text-3xl font-bold">?</div>
          </div>
        ),
        choices: opts.map((x) => ({ id: x.s, node: <Shape id={x.s} color={x.c} size={72} />, correct: x === ans, say: x.s })),
      };
    }
    case 'math': {
      if (little) {
        const a = 1 + rnd(3), b = 1 + rnd(2);
        return {
          prompt: `${a} apple${a > 1 ? 's' : ''} and ${b} more. How many altogether?`,
          visual: (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Flowers n={a} kind="apple" /> <Icon name="plus" size={36} /> <Flowers n={b} kind="apple" />
            </div>
          ),
          choices: numberChoices(a + b, 3, 6),
        };
      }
      const sub = Math.random() < 0.35;
      const a = sub ? 4 + rnd(7) : 1 + rnd(9);
      const b = sub ? 1 + rnd(a - 1) : 1 + rnd(10 - a);
      const ans = sub ? a - b : a + b;
      return {
        prompt: sub ? `${a} take away ${b}. How many are left?` : `What is ${a} plus ${b}?`,
        visual: (
          <div className="flex flex-col items-center gap-2">
            <div className="font-display text-6xl font-bold text-[var(--ink)]">
              {a} {sub ? '\u2212' : '+'} {b}
            </div>
            <div className="flex gap-1">
              {Array.from({ length: a }).map((_, i) => (
                <div key={i} className={sub && i >= a - b ? 'opacity-25' : ''}>
                  <Icon name="star" size={26} />
                </div>
              ))}
              {!sub && Array.from({ length: b }).map((_, i) => <Icon key={`b${i}`} name="heart" size={26} />)}
            </div>
          </div>
        ),
        choices: numberChoices(ans, 4, 10),
      };
    }
  }
}

function Blob({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 100 100" width={72} height={72}>
      <path d="M50 8c22 0 40 14 40 38s-16 46-42 46S10 74 10 50 26 8 50 8z" fill={c} stroke={INK} strokeWidth="5" />
      <ellipse cx="36" cy="32" rx="10" ry="6" fill="#fff" opacity=".45" />
    </svg>
  );
}

export const TOPICS: { id: Topic; label: string; icon: IconName; color: string }[] = [
  { id: 'count', label: 'Counting', icon: 'number', color: '#ffd3dd' },
  { id: 'letters', label: 'Letters', icon: 'letter', color: '#c9f0ea' },
  { id: 'shapes', label: 'Shapes', icon: 'shape', color: '#fff1c9' },
  { id: 'colors', label: 'Colours', icon: 'color', color: '#e9dcf5' },
  { id: 'patterns', label: 'Patterns', icon: 'pattern', color: '#d8f2fa' },
  { id: 'math', label: 'Adding', icon: 'plusminus', color: '#ffe1a8' },
];
