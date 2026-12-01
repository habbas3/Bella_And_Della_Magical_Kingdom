import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { GameState, Girl, Player, Princess } from './types';
import { configureSpeech } from '@/lib/speech';
import { setSoundMuted } from '@/lib/sound';

const KEY = 'bella-della-kingdom-v1';

export const DEFAULT_MESSAGE =
  'My dearest Bella and Della, you are the brightest stars in my whole sky. Bella, your big brave heart and clever questions make every day an adventure. Della, your giggles and giant hugs make the whole kingdom sparkle. Be kind to each other, hold hands, and always remember: no matter where you go, Daddy loves you more than all the stars, all the moons, and all the rainbows put together. Love, Daddy.';

export const bellaPrincess: Princess = {
  skin: '#f6d2b8',
  hairColor: '#7a4a2a',
  hairStyle: 'long',
  dress: 'gown',
  dressColor: '#f2577a',
  crown: 'tiara',
  accessory: 'none',
};
export const dellaPrincess: Princess = {
  skin: '#f6d2b8',
  hairColor: '#e0a84a',
  hairStyle: 'pigtails',
  dress: 'puff',
  dressColor: '#18a999',
  crown: 'flowers',
  accessory: 'none',
};

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function freshState(): GameState {
  return {
    version: 1,
    player: null,
    girls: {
      bella: { stars: 0, princess: bellaPrincess, created: false },
      della: { stars: 0, princess: dellaPrincess, created: false },
    },
    shared: 0,
    pets: [],
    gallery: [],
    castle: [],
    routines: [
      { id: 'teeth', label: 'Brush teeth', icon: 'tooth', timer: 120 },
      { id: 'dress', label: 'Get dressed', icon: 'shirt' },
      { id: 'toys', label: 'Tidy the toys', icon: 'toys' },
      { id: 'bed', label: 'Bedtime routine', icon: 'moon' },
    ],
    missionDay: today(),
    missionsDone: { bella: [], della: [] },
    storiesDone: [],
    settings: { muted: false, narration: true, level: { bella: 'big', della: 'little' }, restMinutes: 20 },
    daddyMessage: DEFAULT_MESSAGE,
  };
}

function load(): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const parsed = { ...freshState(), ...JSON.parse(raw) } as GameState;
    if (parsed.missionDay !== today()) {
      parsed.missionDay = today();
      parsed.missionsDone = { bella: [], della: [] };
    }
    return parsed;
  } catch {
    return freshState();
  }
}

export interface Celebration {
  id: number;
  stars: number;
  message: string;
}

interface Ctx {
  state: GameState;
  update: (fn: (s: GameState) => GameState) => void;
  award: (n: number, message: string) => void;
  celebration: Celebration | null;
  clearCelebration: () => void;
  reset: () => void;
}

const GameCtx = createContext<Ctx | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(load);
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const counter = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full: keep playing in memory */
    }
  }, [state]);

  useEffect(() => {
    configureSpeech({ muted: state.settings.muted, narration: state.settings.narration });
    setSoundMuted(state.settings.muted);
  }, [state.settings.muted, state.settings.narration]);

  const update = useCallback((fn: (s: GameState) => GameState) => setState((s) => fn(s)), []);

  const award = useCallback((n: number, message: string) => {
    setState((s) => {
      const girls = { ...s.girls };
      const targets: Girl[] = s.player === 'sister' || !s.player ? ['bella', 'della'] : [s.player];
      targets.forEach((g) => (girls[g] = { ...girls[g], stars: girls[g].stars + n }));
      return { ...s, girls, shared: s.shared + n };
    });
    counter.current += 1;
    setCelebration({ id: counter.current, stars: n, message });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      state,
      update,
      award,
      celebration,
      clearCelebration: () => setCelebration(null),
      reset: () => setState({ ...freshState(), daddyMessage: state.daddyMessage }),
    }),
    [state, update, award, celebration],
  );
  return <GameCtx.Provider value={value}>{children}</GameCtx.Provider>;
}

export function useGame() {
  const c = useContext(GameCtx);
  if (!c) throw new Error('useGame outside provider');
  return c;
}

export function nameOf(p: Player | null) {
  if (p === 'bella') return 'Bella';
  if (p === 'della') return 'Della';
  return 'Bella and Della';
}

const PRAISE = [
  'Wonderful, {n}!',
  'You did it, {n}!',
  'Sparkly job, {n}!',
  '{n}, you shine like a star!',
  'Hooray for {n}!',
  'Magic! Well done, {n}!',
  'So clever, {n}!',
];
export function praise(p: Player | null | string) {
  const n = typeof p === 'string' && p !== 'bella' && p !== 'della' && p !== 'sister' ? p : nameOf(p as Player);
  return PRAISE[Math.floor(Math.random() * PRAISE.length)].replace('{n}', n);
}

export function gentleTry(n: string) {
  const l = ['Almost! Try again, {n}.', 'Ooh, good try {n}! Let\u2019s look again.', 'Not that one. You can do it, {n}!'];
  return l[Math.floor(Math.random() * l.length)].replace('{n}', n);
}

export function newId() {
  return Math.random().toString(36).slice(2, 10);
}
