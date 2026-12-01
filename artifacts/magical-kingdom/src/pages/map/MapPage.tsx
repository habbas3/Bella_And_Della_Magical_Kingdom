import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { AnimalArt } from '@/art/Animal';
import { Icon } from '@/art/Icon';
import { PlayerBadge, StarCount, Tap, useMyStars, useNarrate } from '@/components/kit';
import { nameOf, useGame } from '@/store/game';
import { replay, say } from '@/lib/speech';
import { sfx } from '@/lib/sound';
import {
  ArtMark,
  BridgeMark,
  CastleMark,
  ChestMark,
  ClockMark,
  GardenMark,
  IslandMark,
  NurseryMark,
  TentMark,
  TowerMark,
} from './Landmarks';

const INK = '#3a1d47';

interface Spot {
  id: string;
  to: string;
  x: number;
  y: number;
  label: string;
  speak: string;
  art: ReactNode;
  scale?: number;
  ribbon: string;
}

const SPOTS: Spot[] = [
  { id: 'castle', to: '/castle', x: 200, y: 215, label: 'Our Castle', speak: 'The Sister Castle! Decorate it together.', art: <CastleMark />, ribbon: '#f2577a' },
  { id: 'stories', to: '/stories', x: 62, y: 330, label: 'Moon Stories', speak: 'The Moonlight Story Room.', art: <TowerMark />, scale: 0.9, ribbon: '#6b4b8f' },
  { id: 'treasure', to: '/treasure', x: 335, y: 350, label: "Daddy's Chest", speak: "Daddy's treasure chest!", art: <ChestMark />, scale: 0.95, ribbon: '#c47a4a' },
  { id: 'sister', to: '/sister', x: 200, y: 432, label: 'Sister Bridge', speak: 'The Rainbow Sister Bridge. Play together!', art: <BridgeMark />, scale: 0.8, ribbon: '#a78bfa' },
  { id: 'garden', to: '/garden', x: 92, y: 560, label: 'Learning Garden', speak: 'The Learning Garden.', art: <GardenMark />, ribbon: '#18a999' },
  { id: 'nursery', to: '/nursery', x: 305, y: 600, label: 'Animal Nursery', speak: 'The Animal Nursery.', art: <NurseryMark />, ribbon: '#f2577a' },
  { id: 'dress', to: '/dress-up', x: 95, y: 730, label: 'Dress-Up', speak: 'The Dress-Up Studio.', art: <TentMark />, ribbon: '#a78bfa' },
  { id: 'puzzle', to: '/puzzles', x: 300, y: 790, label: 'Puzzle Island', speak: 'Puzzle Island.', art: <IslandMark />, ribbon: '#fbbf3c' },
  { id: 'art', to: '/art', x: 105, y: 905, label: 'Rainbow Art', speak: 'The Rainbow Art Studio.', art: <ArtMark />, ribbon: '#5aa9e6' },
  { id: 'missions', to: '/missions', x: 300, y: 950, label: 'Magic Missions', speak: 'Daily Magic Missions.', art: <ClockMark />, ribbon: '#18a999' },
];

export default function MapPage() {
  const [, nav] = useLocation();
  const { state, update } = useGame();
  const stars = useMyStars();
  const [going, setGoing] = useState<string | null>(null);
  const who = nameOf(state.player);
  useNarrate(`Welcome to your kingdom, ${who}! Tap a place to visit.`, [who]);

  const go = (s: Spot) => {
    if (going) return;
    sfx.magic();
    say(s.speak);
    setGoing(s.id);
    setTimeout(() => nav(s.to), 520);
  };

  return (
    <div className="relative min-h-[100dvh] w-full" style={{ background: 'linear-gradient(180deg,#ffb89a 0%,#ffd7b5 30%,#ffe9c4 60%,#fff1d6 100%)' }}>
      {/* HUD */}
      <div className="fixed inset-x-0 top-0 z-30 mx-auto flex max-w-[640px] items-center gap-2 px-3 pt-3">
        <Tap onTap={() => nav('/')} className="h-16 shrink-0 gap-1 rounded-full px-1.5" color="#fffaf2" testId="button-switch-player" label="Change player">
          <PlayerBadge size={48} />
        </Tap>
        <StarCount value={stars} testId="text-star-count" />
        <div className="flex-1" />
        <Tap onTap={() => replay()} className="h-14 w-14" testId="button-replay" label="Say again" sound={null}>
          <Icon name="speaker" size={32} />
        </Tap>
        <Tap
          onTap={() => update((s) => ({ ...s, settings: { ...s.settings, muted: !s.settings.muted } }))}
          className="h-14 w-14"
          testId="button-mute"
          label="Mute"
        >
          <Icon name={state.settings.muted ? 'mute' : 'speaker'} size={28} />
        </Tap>
        <Tap onTap={() => nav('/parent')} className="h-14 w-14" color="#e9dcf5" testId="button-parent" label="Grown-ups">
          <Icon name="lock" size={28} />
        </Tap>
      </div>

      <div className="mx-auto w-full max-w-[640px]">
        <svg viewBox="0 0 400 1040" className="block h-auto w-full touch-manipulation" data-testid="map-kingdom">
          <defs>
            <radialGradient id="sunGlow">
              <stop offset="0" stopColor="#fff3c4" />
              <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
            </radialGradient>
            <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.4" fill="#f5b66b" opacity=".5" />
            </pattern>
          </defs>

          {/* sky */}
          <circle cx="320" cy="120" r="110" fill="url(#sunGlow)" />
          <g transform="translate(320 120)">
            <g className="spin-slow">
              {Array.from({ length: 12 }).map((_, i) => (
                <path key={i} d="M0-62l6 14h-12z" fill="#fbbf3c" transform={`rotate(${i * 30})`} />
              ))}
            </g>
            <circle r="40" fill="#fbbf3c" stroke={INK} strokeWidth="4" />
            <path d="M-14-4q4-5 8 0M6-4q4-5 8 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-10 10q10 9 20 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="-20" cy="8" r="5" fill="#f2577a" opacity=".5" />
            <circle cx="20" cy="8" r="5" fill="#f2577a" opacity=".5" />
          </g>
          {[[30, 70, 1], [180, 40, 0.7], [90, 140, 0.8]].map(([x, y, sc], i) => (
            <g key={i} className="drift" style={{ animationDelay: `${-i * 18}s`, animationDuration: `${50 + i * 15}s` }}>
              <g transform={`translate(${x - 60} ${y}) scale(${sc})`}>
                <path d="M0 20c-14 0-14-20 0-20 2-14 26-16 30-4 10-8 28 0 24 12 12 2 10 16-2 16H0z" fill="#fffaf2" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
              </g>
            </g>
          ))}
          {[[40, 30], [140, 110], [250, 30], [370, 230], [20, 200]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 6}l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z`} fill="#fffaf2" className="twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}

          {/* hills */}
          <path d="M0 300c60-60 120-70 200-40s140 10 200-30v810H0z" fill="#c9b3f0" stroke={INK} strokeWidth="4" />
          <path d="M0 360c80-40 140-20 210 0s130 10 190-20v700H0z" fill="#ffb3c4" stroke={INK} strokeWidth="4" />
          <path d="M0 470c60-30 140-40 220-14s130 12 180-6v600H0z" fill="#ffe1a8" stroke={INK} strokeWidth="4" />
          <path d="M0 470c60-30 140-40 220-14s130 12 180-6v600H0z" fill="url(#dots)" />

          {/* river & lake */}
          <path d="M200 470c-30 60 60 80 40 140s-90 40-60 120 110 20 140 50" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
          <path d="M200 470c-30 60 60 80 40 140s-90 40-60 120 110 20 140 50" fill="none" stroke="#8fd3f0" strokeWidth="19" strokeLinecap="round" />
          <path d="M200 470c-30 60 60 80 40 140s-90 40-60 120 110 20 140 50" fill="none" stroke="#e6f7fc" strokeWidth="3" strokeDasharray="6 22" strokeLinecap="round">
            <animate attributeName="stroke-dashoffset" from="0" to="-56" dur="2.5s" repeatCount="indefinite" />
          </path>

          {/* forests */}
          {[[20, 470], [44, 485], [370, 460], [388, 500], [20, 640], [210, 670], [380, 690], [200, 860], [30, 1010], [220, 1000], [385, 870]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`} className="sway" style={{ animationDelay: `${i * 0.37}s` }}>
              <rect x="-3" y="0" width="6" height="14" fill="#c47a4a" stroke={INK} strokeWidth="2.5" />
              <path d="M0-30l16 30h-32z" fill={i % 2 ? '#18a999' : '#0f7f74'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            </g>
          ))}

          {/* path */}
          <path
            d="M200 260C120 300 70 300 62 360s110 40 138 90-100 60-108 120 200 0 213 40-200 70-210 140 200 20 205 60-200 60-195 130 190 0 195 30"
            fill="none"
            stroke="#fffaf2"
            strokeWidth="8"
            strokeDasharray="2 16"
            strokeLinecap="round"
            opacity=".95"
          />

          {/* critters */}
          <g transform="translate(222 520)" className="bob">
            <AnimalArt kind="bunny" size={46} />
          </g>
          <g transform="translate(176 820)" className="bob" style={{ animationDelay: '1s' }}>
            <AnimalArt kind="duckling" size={36} />
          </g>
          <motion.g animate={{ x: [0, 20, 0], y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}>
            <g transform="translate(8 150)">
              <AnimalArt kind="dragon" size={58} />
            </g>
          </motion.g>
          <g transform="translate(340 1000)" className="bob" style={{ animationDelay: '.5s' }}>
            <AnimalArt kind="kitten" size={40} />
          </g>

          {/* landmarks */}
          {SPOTS.map((sp, i) => (
            <motion.g
              key={sp.id}
              data-testid={`link-${sp.id}`}
              initial={{ opacity: 0, y: 30 }}
              animate={going === sp.id ? { scale: [1, 1.2, 0.95, 1.15], opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ delay: going ? 0 : 0.08 * i, type: 'spring', stiffness: 200, damping: 14 }}
              whileTap={{ scale: 0.88 }}
              style={{ cursor: 'pointer', transformBox: 'fill-box', transformOrigin: 'center' }}
              onClick={() => go(sp)}
            >
              <g transform={`translate(${sp.x} ${sp.y}) scale(${sp.scale ?? 1})`}>
                <circle r="78" fill="transparent" />
                <g className="bob" style={{ animationDelay: `${i * 0.27}s` }}>
                  {sp.art}
                </g>
                <g transform="translate(0 66)">
                  <rect x={-sp.label.length * 5 - 14} y="-14" width={sp.label.length * 10 + 28} height="28" rx="14" fill={sp.ribbon} stroke={INK} strokeWidth="3.5" />
                  <text textAnchor="middle" y="6" fontFamily="Fredoka" fontWeight="700" fontSize="17" fill="#fffaf2">
                    {sp.label}
                  </text>
                </g>
              </g>
            </motion.g>
          ))}
        </svg>
      </div>

    </div>
  );
}
