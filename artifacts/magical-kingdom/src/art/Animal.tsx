import type { AnimalKind } from '@/store/types';

const INK = '#3a1d47';

export const ANIMALS: Record<AnimalKind, { label: string; color: string; belly: string; names: string[] }> = {
  bunny: { label: 'Bunny', color: '#fffaf2', belly: '#ffd9e2', names: ['Buttons', 'Clover', 'Pip'] },
  kitten: { label: 'Kitten', color: '#fbbf3c', belly: '#fff1c9', names: ['Marmalade', 'Whiskers', 'Biscuit'] },
  puppy: { label: 'Puppy', color: '#d9a273', belly: '#fbe3c8', names: ['Waffles', 'Pudding', 'Scout'] },
  unicorn: { label: 'Unicorn', color: '#f4e9ff', belly: '#ffffff', names: ['Starlight', 'Shimmer', 'Opal'] },
  duckling: { label: 'Duckling', color: '#ffe066', belly: '#fff3b0', names: ['Puddle', 'Quackers', 'Sunny'] },
  dragon: { label: 'Dragon', color: '#7fd6c8', belly: '#d8f7f0', names: ['Ember', 'Pickle', 'Mossy'] },
};

export function AnimalArt({
  kind,
  size = 160,
  className,
  mouth = 'smile',
}: {
  kind: AnimalKind;
  size?: number;
  className?: string;
  mouth?: 'smile' | 'open' | 'munch';
}) {
  const a = ANIMALS[kind];
  const s = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden>
      <ellipse cx="100" cy="188" rx="60" ry="8" fill={INK} opacity=".12" />
      {/* tail / wings back */}
      {kind === 'dragon' && (
        <g {...s}>
          <path d="M60 120c-30-30-40-60-20-70 4 24 20 40 36 46z" fill="#a78bfa" className="sway" />
          <path d="M140 120c30-30 40-60 20-70-4 24-20 40-36 46z" fill="#a78bfa" className="sway" />
          <path d="M150 160c20 4 34-6 36-20-10 6-18 6-26 2" fill={a.color} />
        </g>
      )}
      {kind === 'kitten' && <path d="M146 160c30 0 34-40 20-50" fill="none" {...s} strokeWidth={10} />}
      {kind === 'puppy' && <path d="M148 150c16-4 24-18 22-30" fill="none" {...s} strokeWidth={9} className="sway" />}
      {kind === 'unicorn' && <path d="M150 150c26 0 34 20 24 34-4-14-14-18-26-18z" fill="#ffb3c4" {...s} />}
      {/* body */}
      <ellipse cx="100" cy="148" rx="54" ry="40" fill={a.color} {...s} />
      <ellipse cx="100" cy="158" rx="30" ry="24" fill={a.belly} />
      {/* feet */}
      {kind === 'duckling' ? (
        <g fill="#f2a03c" {...s}>
          <path d="M70 184l-10 6h24z" />
          <path d="M130 184l-10 6h24z" />
        </g>
      ) : (
        <g fill={a.color} {...s}>
          <ellipse cx="74" cy="182" rx="14" ry="8" />
          <ellipse cx="126" cy="182" rx="14" ry="8" />
        </g>
      )}
      {/* ears */}
      <g {...s}>
        {kind === 'bunny' && (
          <>
            <path d="M74 60c-12-30-6-56 6-56s14 30 8 56z" fill={a.color} />
            <path d="M126 60c12-30 6-56-6-56s-14 30-8 56z" fill={a.color} />
            <path d="M80 50c-4-18-2-36 1-38" stroke="#ffb3c4" strokeWidth={6} fill="none" />
            <path d="M120 50c4-18 2-36-1-38" stroke="#ffb3c4" strokeWidth={6} fill="none" />
          </>
        )}
        {kind === 'kitten' && (
          <>
            <path d="M56 56l6-36 26 20z" fill={a.color} />
            <path d="M144 56l-6-36-26 20z" fill={a.color} />
          </>
        )}
        {kind === 'puppy' && (
          <>
            <path d="M58 44c-20 6-24 40-12 50 12 4 18-24 22-40z" fill="#9b6640" />
            <path d="M142 44c20 6 24 40 12 50-12 4-18-24-22-40z" fill="#9b6640" />
          </>
        )}
        {kind === 'unicorn' && (
          <>
            <path d="M64 46l2-24 18 16z" fill={a.color} />
            <path d="M136 46l-2-24-18 16z" fill={a.color} />
            <path d="M100 30l-10-28h20z" fill="#fbbf3c" transform="translate(0 -2)" />
          </>
        )}
        {kind === 'dragon' && (
          <>
            <path d="M70 42l-8-24 20 12z" fill="#fbbf3c" />
            <path d="M130 42l8-24-20 12z" fill="#fbbf3c" />
          </>
        )}
      </g>
      {/* head */}
      <circle cx="100" cy="82" r="48" fill={a.color} {...s} />
      {kind === 'unicorn' && (
        <path d="M62 52c10-20 40-26 60-14-12 0-20 6-24 14-10-6-24-6-36 0z" fill="#ffb3c4" {...s} />
      )}
      {kind === 'duckling' && <path d="M100 36c-4-10 4-14 8-10" fill="none" {...s} />}
      {/* eyes */}
      <g className="blink">
        <ellipse cx="82" cy="80" rx="7" ry="9" fill={INK} />
        <ellipse cx="118" cy="80" rx="7" ry="9" fill={INK} />
        <circle cx="84.5" cy="76.5" r="2.8" fill="#fff" />
        <circle cx="120.5" cy="76.5" r="2.8" fill="#fff" />
      </g>
      <circle cx="68" cy="98" r="8" fill="#ff9fb2" opacity=".55" />
      <circle cx="132" cy="98" r="8" fill="#ff9fb2" opacity=".55" />
      {/* nose & mouth */}
      {kind === 'duckling' ? (
        <path d={mouth === 'smile' ? 'M86 96q14 -6 28 0q-14 14 -28 0z' : 'M86 94q14 -8 28 0M86 100q14 14 28 0'} fill="#f2a03c" {...s} />
      ) : (
        <>
          <path d="M95 92h10l-5 5z" fill={kind === 'dragon' ? '#3a7d73' : '#f2577a'} {...s} strokeWidth={3} />
          {mouth === 'smile' && <path d="M88 102q6 7 12 0q6 7 12 0" fill="none" {...s} strokeWidth={3.5} />}
          {mouth === 'open' && <ellipse cx="100" cy="106" rx="8" ry="7" fill="#f2577a" {...s} strokeWidth={3} />}
          {mouth === 'munch' && <path d="M90 104h20" {...s} strokeWidth={4} />}
        </>
      )}
      {kind === 'kitten' && (
        <g stroke={INK} strokeWidth={2.5} strokeLinecap="round">
          <path d="M60 94h-16M60 100l-14 4M140 94h16M140 100l14 4" />
        </g>
      )}
    </svg>
  );
}
