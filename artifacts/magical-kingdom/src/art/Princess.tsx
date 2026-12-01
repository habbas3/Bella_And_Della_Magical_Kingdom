import type { Princess as P } from '@/store/types';

const INK = '#3a1d47';

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, v + amt));
  const r = c((n >> 16) & 255), g = c((n >> 8) & 255), b = c(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function HairBack({ p }: { p: P }) {
  const c = p.hairColor;
  switch (p.hairStyle) {
    case 'long':
      return <path d="M52 70c-6 40-4 90 6 112 14 6 70 6 84 0 10-22 12-72 6-112z" fill={c} stroke={INK} strokeWidth="4" />;
    case 'curly':
      return (
        <g fill={c} stroke={INK} strokeWidth="4">
          {[56, 70, 130, 144].map((x, i) => [100, 128, 156].map((y) => <circle key={`${i}-${y}`} cx={x} cy={y} r="16" />))}
        </g>
      );
    case 'pigtails':
      return (
        <g fill={c} stroke={INK} strokeWidth="4">
          <path d="M50 74c-22 4-28 40-14 62 4-14 12-22 22-26z" />
          <path d="M150 74c22 4 28 40 14 62-4-14-12-22-22-26z" />
        </g>
      );
    case 'braid':
      return (
        <g fill={c} stroke={INK} strokeWidth="4">
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={146 + (i % 2) * 4} cy={100 + i * 20} rx="13" ry="12" />
          ))}
        </g>
      );
    case 'bun':
      return <circle cx="100" cy="24" r="22" fill={c} stroke={INK} strokeWidth="4" />;
    default:
      return <path d="M52 72c-4 26 0 44 8 50h80c8-6 12-24 8-50z" fill={c} stroke={INK} strokeWidth="4" />;
  }
}

function Dress({ p }: { p: P }) {
  const c = p.dressColor;
  const d = shade(c, -40);
  const l = shade(c, 50);
  switch (p.dress) {
    case 'puff':
      return (
        <g stroke={INK} strokeWidth="4">
          <path d="M74 140h52l30 92c-30 14-82 14-112 0z" fill={c} />
          <circle cx="70" cy="148" r="14" fill={l} />
          <circle cx="130" cy="148" r="14" fill={l} />
          <path d="M52 200c16 10 80 10 96 0" fill="none" stroke={d} />
          {[70, 100, 130].map((x) => <circle key={x} cx={x} cy="216" r="5" fill="#fff5e8" />)}
        </g>
      );
    case 'star':
      return (
        <g stroke={INK} strokeWidth="4">
          <path d="M76 140h48l40 94H36z" fill={c} />
          {[[70, 190], [118, 210], [100, 170], [140, 222], [58, 222]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 8}l2.5 5.5 6 .8-4.4 4 1.1 6-5.2-3-5.2 3 1.1-6-4.4-4 6-.8z`} fill="#fbbf3c" strokeWidth="1.5" />
          ))}
        </g>
      );
    case 'petal':
      return (
        <g stroke={INK} strokeWidth="4">
          <path d="M76 140h48l8 40H68z" fill={c} />
          {[44, 72, 100, 128, 156].map((x, i) => (
            <path key={x} d={`M${x} 236c-14-6-18-34 0-58 18 24 14 52 0 58z`} fill={i % 2 ? l : c} transform={`rotate(${(x - 100) / 6} ${x} 200)`} />
          ))}
        </g>
      );
    case 'mermaid':
      return (
        <g stroke={INK} strokeWidth="4">
          <path d="M76 140h48c6 40 0 64-6 80l22 16H60l22-16c-6-16-12-40-6-80z" fill={c} />
          <path d="M82 170q18 8 36 0M84 194q16 8 32 0" fill="none" stroke={d} />
        </g>
      );
    default:
      return (
        <g stroke={INK} strokeWidth="4">
          <path d="M78 140h44l10 30c26 20 32 46 34 64-40 10-92 10-132 0 2-18 8-44 34-64z" fill={c} />
          <path d="M68 172c20 8 44 8 64 0" fill="none" stroke={d} />
          <path d="M60 206c26 8 54 8 80 0" fill="none" stroke={l} strokeWidth="6" />
        </g>
      );
  }
}

function HairFront({ p }: { p: P }) {
  const c = p.hairColor;
  const ex =
    p.hairStyle === 'pigtails' ? (
      <g fill="#f2577a" stroke={INK} strokeWidth="3">
        <circle cx="50" cy="76" r="7" />
        <circle cx="150" cy="76" r="7" />
      </g>
    ) : null;
  return (
    <g>
      <path d="M52 86c-4-38 22-58 48-58s52 20 48 58c-14-6-24-20-28-30-10 14-36 24-68 30z" fill={c} stroke={INK} strokeWidth="4" />
      {ex}
    </g>
  );
}

function Crown({ p }: { p: P }) {
  switch (p.crown) {
    case 'tiara':
      return (
        <g stroke={INK} strokeWidth="3.5">
          <path d="M70 46c10-6 50-6 60 0l-6-16-10 8-14-18-14 18-10-8z" fill="#fbbf3c" />
          <circle cx="100" cy="30" r="5" fill="#a78bfa" />
        </g>
      );
    case 'big':
      return (
        <g stroke={INK} strokeWidth="3.5">
          <path d="M66 46l-4-34 18 14 20-22 20 22 18-14-4 34z" fill="#fbbf3c" />
          {[80, 100, 120].map((x, i) => <circle key={x} cx={x} cy="36" r="4.5" fill={['#f2577a', '#18a999', '#a78bfa'][i]} />)}
        </g>
      );
    case 'flowers':
      return (
        <g stroke={INK} strokeWidth="3">
          {[64, 82, 100, 118, 136].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={44 - (i === 2 ? 6 : i % 2 ? 3 : 0)} r="9" fill={['#ffb3c4', '#fbbf3c', '#f2577a', '#fbbf3c', '#ffb3c4'][i]} />
              <circle cx={x} cy={44 - (i === 2 ? 6 : i % 2 ? 3 : 0)} r="3" fill="#fff5e8" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      );
    case 'star':
      return (
        <g stroke={INK} strokeWidth="3.5">
          <path d="M72 46c10-4 46-4 56 0" fill="none" />
          <path d="M100 6l6 13 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2z" fill="#fbbf3c" />
        </g>
      );
    case 'moon':
      return (
        <g stroke={INK} strokeWidth="3.5">
          <path d="M72 46c10-4 46-4 56 0" fill="none" />
          <path d="M108 8a16 16 0 1010 26 13 13 0 01-10-26z" fill="#c4b5fd" />
        </g>
      );
    default:
      return null;
  }
}

function Accessory({ p, front }: { p: P; front: boolean }) {
  if (p.accessory === 'wings' && !front)
    return (
      <g stroke={INK} strokeWidth="3.5" fill="#c4f1ec" opacity=".95" className="sway">
        <path d="M80 150C40 100 10 130 30 170c10 18 40 10 50-20z" />
        <path d="M120 150c40-50 70-20 50 20-10 18-40 10-50-20z" />
      </g>
    );
  if (p.accessory === 'cape' && !front) return <path d="M70 140c-20 40-30 80-28 96h116c2-16-8-56-28-96z" fill="#a78bfa" stroke={INK} strokeWidth="4" />;
  if (!front) return null;
  switch (p.accessory) {
    case 'wand':
      return (
        <g stroke={INK} strokeWidth="3.5">
          <path d="M160 176l14-46" />
          <path d="M175 116l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#fbbf3c" className="twinkle" />
        </g>
      );
    case 'necklace':
      return (
        <g stroke={INK} strokeWidth="3">
          <path d="M84 138q16 14 32 0" fill="none" stroke="#fbbf3c" strokeWidth="4" />
          <path d="M100 146c-6-6-10 2 0 8 10-6 6-14 0-8z" fill="#f2577a" />
        </g>
      );
    case 'bow':
      return (
        <g stroke={INK} strokeWidth="3" fill="#ffb3c4">
          <path d="M138 52l18-12v24z" />
          <path d="M138 52l-6-16 18 8z" />
          <circle cx="138" cy="52" r="5" fill="#f2577a" />
        </g>
      );
    case 'bunny':
      return (
        <g stroke={INK} strokeWidth="3" transform="translate(140 170)">
          <ellipse cx="14" cy="22" rx="16" ry="14" fill="#fffaf2" />
          <ellipse cx="8" cy="0" rx="5" ry="13" fill="#fffaf2" />
          <ellipse cx="20" cy="0" rx="5" ry="13" fill="#fffaf2" />
          <circle cx="9" cy="20" r="2" fill={INK} />
          <circle cx="19" cy="20" r="2" fill={INK} />
        </g>
      );
    default:
      return null;
  }
}

export function PrincessArt({
  p,
  size = 160,
  className,
  happy = true,
}: {
  p: P;
  size?: number;
  className?: string;
  happy?: boolean;
}) {
  return (
    <svg viewBox="0 0 200 250" width={size} height={size * 1.25} className={className} aria-hidden>
      <Accessory p={p} front={false} />
      <HairBack p={p} />
      <Dress p={p} />
      {/* arms */}
      <g stroke={INK} strokeWidth="4" fill={p.skin}>
        <path d="M76 150c-14 10-22 24-22 32" fill="none" strokeWidth="12" stroke={INK} strokeLinecap="round" />
        <path d="M76 150c-14 10-22 24-22 32" fill="none" strokeWidth="5" stroke={p.skin} strokeLinecap="round" />
        <path d="M124 150c14 10 26 20 34 26" fill="none" strokeWidth="12" stroke={INK} strokeLinecap="round" />
        <path d="M124 150c14 10 26 20 34 26" fill="none" strokeWidth="5" stroke={p.skin} strokeLinecap="round" />
        <rect x="90" y="120" width="20" height="22" rx="6" />
        <circle cx="100" cy="82" r="46" />
      </g>
      {/* face */}
      <g className="blink">
        <ellipse cx="82" cy="88" rx="6" ry="8" fill={INK} />
        <ellipse cx="118" cy="88" rx="6" ry="8" fill={INK} />
        <circle cx="84" cy="85" r="2.2" fill="#fff" />
        <circle cx="120" cy="85" r="2.2" fill="#fff" />
      </g>
      <circle cx="70" cy="104" r="8" fill="#ff9fb2" opacity=".6" />
      <circle cx="130" cy="104" r="8" fill="#ff9fb2" opacity=".6" />
      {happy ? (
        <path d="M88 106q12 12 24 0" fill="#f2577a" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      ) : (
        <ellipse cx="100" cy="110" rx="6" ry="7" fill="#f2577a" stroke={INK} strokeWidth="3" />
      )}
      <HairFront p={p} />
      <Crown p={p} />
      <Accessory p={p} front />
    </svg>
  );
}
