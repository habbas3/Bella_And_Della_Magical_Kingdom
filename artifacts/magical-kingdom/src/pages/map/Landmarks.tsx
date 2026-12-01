const INK = '#3a1d47';
const s = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

export function CastleMark() {
  return (
    <g {...s}>
      <rect x="-70" y="-40" width="140" height="80" fill="#ffd3dd" />
      {[-70, -40, -10, 20, 50].map((x) => <rect key={x} x={x} y="-50" width="20" height="12" fill="#ffd3dd" />)}
      <rect x="-100" y="-80" width="34" height="120" fill="#fbe0ea" />
      <rect x="66" y="-80" width="34" height="120" fill="#fbe0ea" />
      <rect x="-20" y="-110" width="40" height="80" fill="#fbe0ea" />
      <path d="M-106-80l23-46 23 46z" fill="#f2577a" />
      <path d="M60-80l23-46 23 46z" fill="#18a999" />
      <path d="M-26-110l26-54 26 54z" fill="#a78bfa" />
      <path d="M0-164v-22l18 7-18 7" fill="#fbbf3c" className="sway" />
      <path d="M-18 40v-34a18 18 0 0136 0v34z" fill="#a1607a" />
      <circle cx="0" cy="-80" r="9" fill="#fbbf3c" />
      <rect x="-90" y="-50" width="14" height="20" rx="7" fill="#fbbf3c" />
      <rect x="76" y="-50" width="14" height="20" rx="7" fill="#fbbf3c" />
      <path d="M-46-8a8 8 0 0116 0v12h-16zM30-8a8 8 0 0116 0v12h-16z" fill="#fbbf3c" />
    </g>
  );
}

export function TowerMark() {
  return (
    <g {...s}>
      <rect x="-22" y="-40" width="44" height="90" fill="#6b4b8f" />
      <path d="M-30-40L0-100l30 60z" fill="#3a2a6b" />
      <path d="M-2-118a12 12 0 1010 18 10 10 0 01-10-18z" fill="#fbbf3c" className="twinkle" />
      <rect x="-9" y="-20" width="18" height="24" rx="9" fill="#fbbf3c" />
      <circle cx="-8" cy="24" r="2.5" fill="#fbe7a1" stroke="none" className="twinkle" />
      <circle cx="10" cy="34" r="2" fill="#fbe7a1" stroke="none" className="twinkle" />
      <path d="M-16 50h32" />
    </g>
  );
}

export function GardenMark() {
  return (
    <g {...s}>
      <ellipse cx="0" cy="30" rx="70" ry="18" fill="#ffd08a" />
      <path d="M-50 30v-30h100v30" fill="none" stroke="#c47a4a" strokeWidth="5" />
      {[-40, -20, 0, 20, 40].map((x, i) => (
        <g key={x} className="sway" style={{ animationDelay: `${i * 0.3}s` }}>
          <path d={`M${x} 30v-${20 + (i % 2) * 12}`} stroke="#0f7f74" strokeWidth="4" />
          <circle cx={x} cy={8 - (i % 2) * 12} r="11" fill={['#f2577a', '#fbbf3c', '#a78bfa', '#ffb3c4', '#f2577a'][i]} />
          <circle cx={x} cy={8 - (i % 2) * 12} r="4" fill="#fffaf2" strokeWidth="2" />
        </g>
      ))}
      <text x="-58" y="-24" fontFamily="Fredoka" fontWeight="700" fontSize="20" fill="#18a999" stroke="none">A</text>
      <text x="46" y="-30" fontFamily="Fredoka" fontWeight="700" fontSize="20" fill="#f2577a" stroke="none">3</text>
    </g>
  );
}

export function NurseryMark() {
  return (
    <g {...s}>
      <path d="M-56 40V-6l56-40 56 40v46z" fill="#f2577a" />
      <path d="M-66 0l66-52 66 52" fill="none" strokeWidth="8" stroke="#3a1d47" />
      <path d="M-66 0l66-52 66 52" fill="none" strokeWidth="4" stroke="#fffaf2" />
      <rect x="-18" y="6" width="36" height="34" fill="#fff1c9" />
      <path d="M-18 6l36 34M18 6l-36 34" />
      <circle cx="0" cy="-20" r="10" fill="#fffaf2" />
      <path d="M-5-22q5 6 10 0" fill="none" strokeWidth="2.5" />
    </g>
  );
}

export function TentMark() {
  return (
    <g {...s}>
      <path d="M-56 40L0-50l56 90z" fill="#fff5e8" />
      <path d="M-28 40L0-50l28 90z" fill="#a78bfa" />
      <path d="M-14 40L0-6l14 46z" fill="#3a1d47" />
      <path d="M0-50v-20l16 6-16 6" fill="#f2577a" className="sway" />
      <path d="M-56 40c10-6 18-6 28 0s18 6 28 0 18-6 28 0 18 6 28 0" fill="none" stroke="#f2577a" strokeWidth="5" />
      <g transform="translate(40 -10)">
        <path d="M0 0l8-6 8 6v14H0z" fill="#ffb3c4" />
      </g>
    </g>
  );
}

export function IslandMark() {
  return (
    <g {...s}>
      <ellipse cx="0" cy="34" rx="82" ry="24" fill="#8fd3f0" />
      <path d="M-60 34c0-24 30-36 60-36s60 12 60 36z" fill="#ffe1a8" />
      <path d="M10 2c4-30 2-50-6-66" fill="none" stroke="#c47a4a" strokeWidth="6" />
      <path d="M4-64c-20-6-34 4-38 14 16-8 28-6 38-14zM4-64c20-8 36 0 40 12-16-8-28-4-40-12zM4-64c-6-14 4-26 16-28-6 10-10 20-16 28z" fill="#18a999" />
      <g transform="translate(-30 4)">
        <rect x="-14" y="-14" width="28" height="28" rx="4" fill="#fbbf3c" />
        <path d="M-14 0h8a6 6 0 0012 0h8" fill="none" />
      </g>
      <path d="M-70 40q8-6 16 0M50 44q8-6 16 0" fill="none" stroke="#fffaf2" strokeWidth="3" />
    </g>
  );
}

export function ArtMark() {
  return (
    <g {...s}>
      <path d="M-50 40V-20h100v60z" fill="#bde7f5" />
      <path d="M-60-20c0-30 26-44 60-44s60 14 60 44z" fill="#fbbf3c" />
      {[-40, -20, 0, 20, 40].map((x, i) => (
        <circle key={x} cx={x} cy="-36" r="7" fill={['#f2577a', '#18a999', '#a78bfa', '#ffb3c4', '#fffaf2'][i]} strokeWidth="2.5" />
      ))}
      <rect x="-14" y="6" width="28" height="34" rx="14" fill="#a78bfa" />
      <path d="M26 30l20-46" strokeWidth="6" stroke="#c47a4a" />
      <path d="M44-22c4-6 12-4 10 4l-6 6z" fill="#f2577a" />
      <path d="M-46 10c6-2 10 4 16 2" stroke="#f2577a" strokeWidth="4" fill="none" />
    </g>
  );
}

export function ClockMark() {
  return (
    <g {...s}>
      <rect x="-30" y="-30" width="60" height="70" fill="#18a999" />
      <path d="M-38-30L0-70l38 40z" fill="#f2577a" />
      <circle cx="0" cy="-2" r="20" fill="#fffaf2" />
      <path d="M0-2v-12M0-2l9 6" />
      <g className="spin-slow" transform="translate(0 -80)">
        <circle cx="0" cy="0" r="10" fill="#fbbf3c" />
      </g>
      <rect x="-10" y="22" width="20" height="18" rx="4" fill="#fbbf3c" />
    </g>
  );
}

export function BridgeMark() {
  const colors = ['#f2577a', '#ff9a52', '#fbbf3c', '#18a999', '#5aa9e6', '#a78bfa'];
  return (
    <g>
      {colors.map((c, i) => (
        <path key={c} d={`M${-90 + i * 7} 30a${90 - i * 7} ${70 - i * 6} 0 01${180 - i * 14} 0`} fill="none" stroke={c} strokeWidth="8" />
      ))}
      <path d="M-100 30a100 78 0 01200 0" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M-50 30a50 34 0 01100 0" fill="none" stroke={INK} strokeWidth="3" />
      <g {...s}>
        <ellipse cx="-96" cy="34" rx="22" ry="12" fill="#fffaf2" />
        <ellipse cx="96" cy="34" rx="22" ry="12" fill="#fffaf2" />
      </g>
      <g transform="translate(-14 -42)" {...s}>
        <path d="M0 8c-8-10-20-2-12 8l12 12 12-12c8-10-4-18-12-8z" fill="#f2577a" className="twinkle" />
      </g>
    </g>
  );
}

export function ChestMark({ open = false }: { open?: boolean }) {
  return (
    <g {...s}>
      <rect x="-34" y="-4" width="68" height="40" rx="4" fill="#c47a4a" />
      <path d={open ? 'M-34-4l-6-36h68l6 36z' : 'M-34-4c0-24 68-24 68 0z'} fill="#a1607a" />
      <rect x="-34" y="-4" width="68" height="8" fill="#fbbf3c" />
      <rect x="-8" y="0" width="16" height="16" rx="3" fill="#fbbf3c" />
      <path d="M-30 36v-40M30 36v-40" stroke="#fbbf3c" strokeWidth="5" />
      <path d="M0 -40l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fbbf3c" className="twinkle" />
    </g>
  );
}
