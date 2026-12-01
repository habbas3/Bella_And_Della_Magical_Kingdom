import type { ReactNode } from 'react';

const INK = '#3a1d47';

export type IconName =
  | 'star' | 'heart' | 'back' | 'speaker' | 'mute' | 'lock' | 'home' | 'check' | 'apple' | 'bubbles' | 'ball'
  | 'tooth' | 'shirt' | 'toys' | 'moon' | 'book' | 'sun' | 'flower' | 'brush' | 'trash' | 'save' | 'plus'
  | 'sparkle' | 'crown' | 'hand' | 'bath' | 'plate' | 'shoe' | 'cuddle' | 'palette' | 'pencil' | 'grid'
  | 'cards' | 'search' | 'swap' | 'close' | 'gear' | 'number' | 'letter' | 'shape' | 'color' | 'pattern'
  | 'plusminus' | 'eraser' | 'image' | 'stamp' | 'fish' | 'egg' | 'cat' | 'tree' | 'cake' | 'key';

function body(name: IconName): ReactNode {
  switch (name) {
    case 'star':
      return <path d="M32 6l7.6 16 17.4 2.2-12.8 12 3.4 17.3L32 45l-15.6 8.5 3.4-17.3L7 24.2 24.4 22z" fill="#fbbf3c" />;
    case 'heart':
      return <path d="M32 54S8 40 8 23c0-8 6-13 12.5-13 5.2 0 9 3 11.5 7 2.5-4 6.3-7 11.5-7C50 10 56 15 56 23c0 17-24 31-24 31z" fill="#f2577a" />;
    case 'back':
      return <path d="M36 12L16 32l20 20M18 32h32" fill="none" strokeWidth="7" />;
    case 'speaker':
      return (<><path d="M10 24h10l14-12v40L20 40H10z" fill="#fbbf3c" /><path d="M42 22c4 5 4 15 0 20M48 16c8 9 8 23 0 32" fill="none" /></>);
    case 'mute':
      return (<><path d="M10 24h10l14-12v40L20 40H10z" fill="#d9c7d6" /><path d="M42 24l14 16M56 24L42 40" fill="none" /></>);
    case 'lock':
      return (<><rect x="14" y="28" width="36" height="28" rx="6" fill="#fbbf3c" /><path d="M22 28v-8a10 10 0 0120 0v8" fill="none" /><circle cx="32" cy="41" r="3" fill={INK} /></>);
    case 'key':
      return (<><circle cx="20" cy="32" r="10" fill="#fbbf3c" /><path d="M30 32h26M48 32v8M54 32v6" fill="none" /></>);
    case 'home':
      return (<><path d="M10 30L32 10l22 20v24H10z" fill="#f2577a" /><rect x="26" y="38" width="12" height="16" fill="#fff5e8" /></>);
    case 'check':
      return <path d="M12 34l13 13 27-29" fill="none" strokeWidth="8" />;
    case 'close':
      return <path d="M16 16l32 32M48 16L16 48" fill="none" strokeWidth="7" />;
    case 'apple':
      return (<><path d="M32 18c-6-4-20-4-20 14 0 14 10 24 20 20 10 4 20-6 20-20 0-18-14-18-20-14z" fill="#f2577a" /><path d="M32 18c0-6 2-10 6-12" fill="none" /><path d="M34 12c6-4 12-2 12-2s-4 8-12 6z" fill="#18a999" /></>);
    case 'bubbles':
      return (<><circle cx="24" cy="36" r="14" fill="#bde7f5" /><circle cx="44" cy="22" r="9" fill="#d8f2fa" /><circle cx="46" cy="46" r="6" fill="#e6f7fc" /><path d="M17 31a8 8 0 016-6" fill="none" stroke="#fff" /></>);
    case 'ball':
      return (<><circle cx="32" cy="32" r="22" fill="#a78bfa" /><path d="M10 32h44M32 10c-10 10-10 34 0 44M32 10c10 10 10 34 0 44" fill="none" /></>);
    case 'cuddle':
      return (<><path d="M32 54S8 40 8 23c0-8 6-13 12.5-13 5.2 0 9 3 11.5 7 2.5-4 6.3-7 11.5-7C50 10 56 15 56 23c0 17-24 31-24 31z" fill="#ffb3c4" /><path d="M20 30q12 10 24 0" fill="none" /></>);
    case 'tooth':
      return <path d="M14 18c0-8 8-10 12-8s8 2 12 0 12 0 12 8c0 10-4 12-5 22-1 8-3 14-7 14s-4-12-6-12-2 12-6 12-6-6-7-14c-1-10-5-12-5-22z" fill="#fffaf2" />;
    case 'shirt':
      return <path d="M22 10l-14 10 6 10 6-4v28h24V26l6 4 6-10-14-10c-2 4-6 6-10 6s-8-2-10-6z" fill="#18a999" />;
    case 'toys':
      return (<><rect x="8" y="30" width="22" height="22" rx="3" fill="#fbbf3c" /><path d="M14 36h10M19 36v12" fill="none" /><circle cx="44" cy="40" r="12" fill="#f2577a" /><path d="M36 18l8-8 8 8-8 8z" fill="#a78bfa" /></>);
    case 'moon':
      return <path d="M42 8a24 24 0 1014 36A20 20 0 0142 8z" fill="#fbbf3c" />;
    case 'book':
      return (<><path d="M8 14c8-2 16-2 24 4v36c-8-6-16-6-24-4z" fill="#a78bfa" /><path d="M56 14c-8-2-16-2-24 4v36c8-6 16-6 24-4z" fill="#c4b5fd" /></>);
    case 'sun':
      return (<><circle cx="32" cy="32" r="12" fill="#fbbf3c" /><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6" fill="none" /></>);
    case 'flower':
      return (<>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="32" cy="18" rx="9" ry="12" fill="#ffb3c4" transform={`rotate(${r} 32 32)`} />)}<circle cx="32" cy="32" r="8" fill="#fbbf3c" /></>);
    case 'brush':
      return (<><path d="M44 8l12 12-20 20-12-12z" fill="#fbbf3c" /><path d="M24 28c-8 0-14 6-14 14 0 6-2 10-4 12 10 2 26 0 26-14z" fill="#f2577a" /></>);
    case 'pencil':
      return (<><path d="M44 8l12 12-30 30-14 4 4-14z" fill="#fbbf3c" /><path d="M16 40l8 8" fill="none" /></>);
    case 'eraser':
      return <path d="M10 40l24-24 18 18-18 18H22z" fill="#ffb3c4" />;
    case 'trash':
      return (<><path d="M14 18h36l-4 36H18z" fill="#d9c7d6" /><path d="M10 18h44M26 12h12M26 26v20M38 26v20" fill="none" /></>);
    case 'save':
      return (<><rect x="10" y="10" width="44" height="44" rx="8" fill="#18a999" /><path d="M22 32l8 8 14-16" fill="none" stroke="#fff5e8" strokeWidth="6" /></>);
    case 'plus':
      return <path d="M32 12v40M12 32h40" fill="none" strokeWidth="8" />;
    case 'sparkle':
      return <path d="M32 4c2 16 10 24 26 28-16 4-24 12-26 28-2-16-10-24-26-28 16-4 24-12 26-28z" fill="#fbbf3c" />;
    case 'crown':
      return (<><path d="M8 48l-2-30 14 12 12-20 12 20 14-12-2 30z" fill="#fbbf3c" /><circle cx="32" cy="38" r="4" fill="#f2577a" /></>);
    case 'hand':
      return <path d="M24 56c-6 0-12-8-14-16l-2-8c0-3 4-4 6-1l4 6V12c0-3 5-3 5 0v18-22c0-3 5-3 5 0v22-18c0-3 5-3 5 0v20-14c0-3 5-3 5 0v24c0 10-6 14-12 14z" fill="#ffd9c2" />;
    case 'bath':
      return (<><path d="M6 32h52c0 12-8 20-20 20H26C14 52 6 44 6 32z" fill="#bde7f5" /><circle cx="22" cy="24" r="5" fill="#fff" /><circle cx="34" cy="20" r="6" fill="#fff" /><circle cx="44" cy="26" r="4" fill="#fff" /></>);
    case 'plate':
      return (<><circle cx="32" cy="34" r="22" fill="#fffaf2" /><circle cx="32" cy="34" r="12" fill="#fbbf3c" /></>);
    case 'shoe':
      return <path d="M6 44c0-8 2-20 8-20 4 0 8 6 16 8s26 4 28 12v6H6z" fill="#f2577a" />;
    case 'palette':
      return (<><path d="M32 8C16 8 6 20 6 32s10 24 24 24c4 0 6-2 6-6s-4-6 0-9 12 1 16-3 6-6 6-10C58 18 46 8 32 8z" fill="#fff5e8" /><circle cx="20" cy="26" r="5" fill="#f2577a" /><circle cx="32" cy="18" r="5" fill="#fbbf3c" /><circle cx="44" cy="24" r="5" fill="#18a999" /><circle cx="18" cy="40" r="5" fill="#a78bfa" /></>);
    case 'grid':
      return (<><rect x="8" y="8" width="22" height="22" rx="4" fill="#f2577a" /><rect x="34" y="8" width="22" height="22" rx="4" fill="#fbbf3c" /><rect x="8" y="34" width="22" height="22" rx="4" fill="#18a999" /><rect x="34" y="34" width="22" height="22" rx="4" fill="#a78bfa" /></>);
    case 'cards':
      return (<><rect x="8" y="14" width="26" height="36" rx="5" fill="#a78bfa" transform="rotate(-10 21 32)" /><rect x="30" y="14" width="26" height="36" rx="5" fill="#fbbf3c" transform="rotate(10 43 32)" /></>);
    case 'search':
      return (<><circle cx="26" cy="26" r="16" fill="#bde7f5" /><path d="M38 38l16 16" fill="none" strokeWidth="8" /></>);
    case 'swap':
      return <path d="M12 22h36l-8-8M52 42H16l8 8" fill="none" strokeWidth="6" />;
    case 'gear':
      return (<><circle cx="32" cy="32" r="18" fill="#d9c7d6" strokeDasharray="8 5" strokeWidth="8" /><circle cx="32" cy="32" r="7" fill="#fff5e8" /></>);
    case 'number':
      return <text x="32" y="47" textAnchor="middle" fontSize="40" fontFamily="Fredoka" fontWeight="700" fill="#f2577a" stroke={INK} strokeWidth="2">3</text>;
    case 'letter':
      return <text x="32" y="47" textAnchor="middle" fontSize="40" fontFamily="Fredoka" fontWeight="700" fill="#18a999" stroke={INK} strokeWidth="2">Aa</text>;
    case 'shape':
      return (<><circle cx="20" cy="22" r="11" fill="#f2577a" /><rect x="34" y="12" width="20" height="20" rx="3" fill="#fbbf3c" /><path d="M32 36l14 20H18z" fill="#18a999" /></>);
    case 'color':
      return (<><circle cx="24" cy="24" r="14" fill="#f2577a" opacity=".9" /><circle cx="40" cy="24" r="14" fill="#fbbf3c" opacity=".9" /><circle cx="32" cy="38" r="14" fill="#18a999" opacity=".9" /></>);
    case 'pattern':
      return (<><circle cx="12" cy="32" r="7" fill="#f2577a" /><rect x="22" y="25" width="14" height="14" rx="2" fill="#fbbf3c" /><circle cx="46" cy="32" r="7" fill="#f2577a" /><text x="58" y="40" fontSize="20" fontFamily="Fredoka" fill={INK} stroke="none" textAnchor="middle">?</text></>);
    case 'plusminus':
      return (<><path d="M10 20h20M20 10v20M34 46h20" fill="none" strokeWidth="6" /><circle cx="44" cy="20" r="8" fill="#fbbf3c" /><circle cx="20" cy="46" r="8" fill="#18a999" /></>);
    case 'image':
      return (<><rect x="8" y="12" width="48" height="40" rx="6" fill="#bde7f5" /><path d="M8 44l14-14 12 12 8-8 14 14" fill="#18a999" /><circle cx="44" cy="24" r="5" fill="#fbbf3c" /></>);
    case 'stamp':
      return (<><path d="M24 8h16v18l10 8H14l10-8z" fill="#a78bfa" /><rect x="10" y="38" width="44" height="10" rx="3" fill="#f2577a" /></>);
    case 'fish':
      return (<><path d="M8 32c10-14 30-14 40 0-10 14-30 14-40 0z" fill="#fbbf3c" /><path d="M48 32l10-10v20z" fill="#f2577a" /><circle cx="20" cy="30" r="3" fill={INK} /></>);
    case 'egg':
      return <path d="M32 6c10 0 20 18 20 30a20 20 0 01-40 0C12 24 22 6 32 6z" fill="#fffaf2" />;
    case 'cat':
      return (<><path d="M12 22l4-14 10 8h12l10-8 4 14v14c0 12-10 20-20 20S12 48 12 36z" fill="#fbbf3c" /><circle cx="24" cy="32" r="3" fill={INK} /><circle cx="40" cy="32" r="3" fill={INK} /><path d="M28 40q4 4 8 0" fill="none" /></>);
    case 'tree':
      return (<><rect x="28" y="38" width="8" height="18" fill="#c47a4a" /><circle cx="32" cy="26" r="18" fill="#18a999" /></>);
    case 'cake':
      return (<><rect x="12" y="30" width="40" height="22" rx="4" fill="#ffb3c4" /><path d="M12 38c6 4 10-4 14 0s10 4 14 0 8 4 12 0" fill="none" /><path d="M32 18v12" fill="none" /><path d="M32 8c3 4 3 8 0 9-3-1-3-5 0-9z" fill="#fbbf3c" /></>);
  }
}

export function Icon({ name, size = 40, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      stroke={INK}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {body(name)}
    </svg>
  );
}
