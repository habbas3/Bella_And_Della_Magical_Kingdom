import { AnimalArt } from '@/art/Animal';

const INK = '#3a1d47';

export function CastlePicture() {
  return (
    <g>
      <rect width="300" height="300" fill="#ffd7b5" />
      <circle cx="240" cy="60" r="30" fill="#fbbf3c" stroke={INK} strokeWidth="4" />
      {['#f2577a', '#ff9a52', '#fbbf3c', '#18a999', '#5aa9e6', '#a78bfa'].map((c, i) => (
        <path key={c} d={`M${-10 + i * 10} 220a${160 - i * 10} ${150 - i * 10} 0 01${320 - i * 20} 0`} fill="none" stroke={c} strokeWidth="10" />
      ))}
      <path d="M0 220c60-30 120-30 160-10s100 10 140-10v100H0z" fill="#18a999" stroke={INK} strokeWidth="4" />
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <rect x="100" y="150" width="100" height="80" fill="#ffd3dd" />
        <rect x="80" y="120" width="30" height="110" fill="#fbe0ea" />
        <rect x="190" y="120" width="30" height="110" fill="#fbe0ea" />
        <path d="M74 120l21-40 21 40zM184 120l21-40 21 40z" fill="#a78bfa" />
        <rect x="130" y="110" width="40" height="50" fill="#fbe0ea" />
        <path d="M124 110l26-46 26 46z" fill="#f2577a" />
        <path d="M136 230v-30a14 14 0 0128 0v30z" fill="#a1607a" />
      </g>
      <path d="M0 270c80-20 200-20 300 0v30H0z" fill="#fbbf3c" stroke={INK} strokeWidth="4" />
    </g>
  );
}

export function PondPicture() {
  return (
    <g>
      <rect width="300" height="300" fill="#c9f0ea" />
      <path d="M0 130c60-30 120-20 180 0s90 10 120 0v170H0z" fill="#ffe1a8" stroke={INK} strokeWidth="4" />
      <ellipse cx="150" cy="210" rx="120" ry="50" fill="#8fd3f0" stroke={INK} strokeWidth="4" />
      {[[40, 60], [120, 40], [220, 80]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}c-14 0-14-18 0-18 2-12 24-14 28-4 10-6 24 0 20 10 10 2 8 12-2 12z`} fill="#fffaf2" stroke={INK} strokeWidth="3" />
      ))}
      <g transform="translate(50 120)"><AnimalArt kind="bunny" size={90} /></g>
      <g transform="translate(150 160)"><AnimalArt kind="duckling" size={80} /></g>
      <g transform="translate(200 100)"><AnimalArt kind="kitten" size={90} /></g>
      {[[30, 260], [270, 250], [100, 280]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="10" fill={['#f2577a', '#a78bfa', '#fbbf3c'][i]} stroke={INK} strokeWidth="3" />
      ))}
    </g>
  );
}

export function DragonPicture() {
  return (
    <g>
      <rect width="300" height="300" fill="#3a2a6b" />
      {Array.from({ length: 18 }).map((_, i) => (
        <circle key={i} cx={(i * 67) % 300} cy={(i * 41) % 160} r={1.5 + (i % 3)} fill="#fbe7a1" />
      ))}
      <path d="M220 30a40 40 0 1030 60 32 32 0 01-30-60z" fill="#fbe7a1" stroke={INK} strokeWidth="4" />
      <path d="M0 200c50-40 110-40 150-10s100 20 150-10v120H0z" fill="#6b4b8f" stroke={INK} strokeWidth="4" />
      <g transform="translate(70 110)"><AnimalArt kind="dragon" size={170} /></g>
      <path d="M0 260c80-20 200-20 300 0v40H0z" fill="#a78bfa" stroke={INK} strokeWidth="4" />
    </g>
  );
}

export const PICTURES = [
  { id: 'castle', label: 'Rainbow Castle', Art: CastlePicture },
  { id: 'pond', label: 'Bunny Pond', Art: PondPicture },
  { id: 'dragon', label: 'Sleepy Dragon', Art: DragonPicture },
];
