import type { ReactNode } from 'react';
import { AnimalArt } from '@/art/Animal';

const INK = '#3a1d47';
const s = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

export interface Decor {
  id: string;
  label: string;
  need: number;
  size: number; // percent of room width
  art: ReactNode;
}

const box = (children: ReactNode) => (
  <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
    {children}
  </svg>
);

export const DECOR: Decor[] = [
  { id: 'rug', label: 'Rainbow rug', need: 0, size: 30, art: box(<g {...s}>{['#f2577a', '#fbbf3c', '#18a999', '#a78bfa'].map((c, i) => <ellipse key={c} cx="50" cy="60" rx={46 - i * 10} ry={24 - i * 5} fill={c} />)}</g>) },
  { id: 'plant', label: 'Flower pot', need: 0, size: 12, art: box(<g {...s}><path d="M30 60h40l-6 34H36z" fill="#c47a4a" /><path d="M50 60V30" /><circle cx="50" cy="24" r="12" fill="#f2577a" /><circle cx="34" cy="40" r="9" fill="#fbbf3c" /><circle cx="66" cy="40" r="9" fill="#a78bfa" /></g>) },
  { id: 'teddy', label: 'Teddy bear', need: 2, size: 14, art: box(<g {...s}><circle cx="30" cy="22" r="10" fill="#d9a273" /><circle cx="70" cy="22" r="10" fill="#d9a273" /><ellipse cx="50" cy="72" rx="28" ry="24" fill="#d9a273" /><circle cx="50" cy="38" r="24" fill="#d9a273" /><circle cx="42" cy="36" r="3" fill={INK} /><circle cx="58" cy="36" r="3" fill={INK} /><ellipse cx="50" cy="46" rx="8" ry="6" fill="#fbe3c8" /></g>) },
  { id: 'lamp', label: 'Star lamp', need: 4, size: 12, art: box(<g {...s}><path d="M50 40v50M36 92h28" /><path d="M50 6l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" fill="#fbbf3c" className="twinkle" /></g>) },
  { id: 'bed', label: 'Princess bed', need: 6, size: 32, art: box(<g {...s}><rect x="6" y="50" width="88" height="30" rx="6" fill="#ffb3c4" /><path d="M6 50V20c0-8 16-8 16 0v30M78 50V20c0-8 16-8 16 0v30" fill="#a78bfa" /><rect x="22" y="40" width="22" height="14" rx="6" fill="#fffaf2" /><path d="M6 80v12M94 80v12" /></g>) },
  { id: 'throne', label: 'Two thrones', need: 9, size: 26, art: box(<g {...s}>{[18, 62].map((x, i) => <g key={x}><path d={`M${x} 92V30l10-14 10 14 10-14v76z`} fill={i ? '#18a999' : '#f2577a'} /><rect x={x - 4} y="62" width="48" height="14" rx="4" fill="#fbbf3c" /></g>)}</g>) },
  { id: 'portrait', label: 'Sister portrait', need: 12, size: 18, art: box(<g {...s}><rect x="8" y="8" width="84" height="84" rx="6" fill="#fbbf3c" /><rect x="18" y="18" width="64" height="64" fill="#c9f0ea" /><circle cx="38" cy="50" r="12" fill="#f6d2b8" /><circle cx="64" cy="54" r="10" fill="#f6d2b8" /><path d="M26 50c0-18 24-18 24 0M54 54c0-14 20-14 20 0" fill="#7a4a2a" /><path d="M44 80c4-6 8-6 12 0" stroke="#f2577a" /></g>) },
  { id: 'piano', label: 'Tiny piano', need: 15, size: 24, art: box(<g {...s}><rect x="8" y="30" width="84" height="44" rx="6" fill="#3a2a6b" /><rect x="14" y="52" width="72" height="16" fill="#fffaf2" />{[26, 38, 50, 62, 74].map((x) => <rect key={x} x={x} y="52" width="5" height="9" fill={INK} />)}<path d="M16 74v18M84 74v18" /></g>) },
  { id: 'fountain', label: 'Wishing fountain', need: 18, size: 22, art: box(<g {...s}><ellipse cx="50" cy="80" rx="44" ry="14" fill="#8fd3f0" /><rect x="44" y="40" width="12" height="38" fill="#fffaf2" /><ellipse cx="50" cy="40" rx="22" ry="8" fill="#8fd3f0" /><path d="M50 32c-4-16-18-18-24-6M50 32c4-16 18-18 24-6" fill="none" stroke="#5aa9e6" /></g>) },
  { id: 'unicorn', label: 'Unicorn friend', need: 22, size: 20, art: <AnimalArt kind="unicorn" size={200} className="h-full w-full" /> },
  { id: 'chandelier', label: 'Crystal lights', need: 26, size: 24, art: box(<g {...s}><path d="M50 0v20" /><path d="M14 30c10 14 62 14 72 0" fill="#fbbf3c" />{[18, 34, 50, 66, 82].map((x) => <path key={x} d={`M${x} 34l5 12-5 12-5-12z`} fill="#d8f2fa" className="twinkle" />)}</g>) },
  { id: 'dragon', label: 'Baby dragon', need: 30, size: 20, art: <AnimalArt kind="dragon" size={200} className="h-full w-full" /> },
  { id: 'rainbow', label: 'Rainbow window', need: 36, size: 26, art: box(<g {...s}><path d="M6 90V50a44 44 0 0188 0v40z" fill="#d8f2fa" />{['#f2577a', '#fbbf3c', '#18a999', '#a78bfa'].map((c, i) => <path key={c} d={`M${18 + i * 6} 80a${32 - i * 6} ${32 - i * 6} 0 01${64 - i * 12} 0`} fill="none" stroke={c} strokeWidth="5" />)}</g>) },
  { id: 'cake', label: 'Party cake', need: 42, size: 14, art: box(<g {...s}><rect x="14" y="50" width="72" height="40" rx="6" fill="#ffb3c4" /><rect x="24" y="30" width="52" height="22" rx="5" fill="#fffaf2" /><path d="M50 30V16" /><path d="M50 4c4 6 4 10 0 12-4-2-4-6 0-12z" fill="#fbbf3c" /></g>) },
];
