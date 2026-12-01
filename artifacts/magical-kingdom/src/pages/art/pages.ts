export interface ColorPage {
  id: string;
  label: string;
  regions: { id: string; d: string }[];
  lines?: string[];
}

export const COLOR_PAGES: ColorPage[] = [
  {
    id: 'butterfly',
    label: 'Butterfly',
    regions: [
      { id: 'bg', d: 'M0 0h300v300H0z' },
      { id: 'wtl', d: 'M146 140C110 60 40 40 30 90s40 70 116 60z' },
      { id: 'wtr', d: 'M154 140c36-80 106-100 116-50s-40 70-116 60z' },
      { id: 'wbl', d: 'M146 160c-60 0-100 30-80 70s70 10 80-70z' },
      { id: 'wbr', d: 'M154 160c60 0 100 30 80 70s-70 10-80-70z' },
      { id: 'dot1', d: 'M70 90a16 16 0 1032 0 16 16 0 10-32 0z' },
      { id: 'dot2', d: 'M198 90a16 16 0 1032 0 16 16 0 10-32 0z' },
      { id: 'dot3', d: 'M92 200a12 12 0 1024 0 12 12 0 10-24 0z' },
      { id: 'dot4', d: 'M184 200a12 12 0 1024 0 12 12 0 10-24 0z' },
      { id: 'body', d: 'M140 110c0-20 20-20 20 0v120c0 20-20 20-20 0z' },
      { id: 'head', d: 'M136 96a14 14 0 1028 0 14 14 0 10-28 0z' },
    ],
    lines: ['M144 84c-6-20-16-30-24-34', 'M156 84c6-20 16-30 24-34'],
  },
  {
    id: 'castle',
    label: 'Castle',
    regions: [
      { id: 'sky', d: 'M0 0h300v230H0z' },
      { id: 'sun', d: 'M220 50a26 26 0 1052 0 26 26 0 10-52 0z' },
      { id: 'ground', d: 'M0 230c80-20 220-20 300 0v70H0z' },
      { id: 'wall', d: 'M80 140h140v100H80z' },
      { id: 'towerl', d: 'M50 110h40v130H50z' },
      { id: 'towerr', d: 'M210 110h40v130h-40z' },
      { id: 'roofl', d: 'M44 110l26-50 26 50z' },
      { id: 'roofr', d: 'M204 110l26-50 26 50z' },
      { id: 'keep', d: 'M125 90h50v50h-50z' },
      { id: 'roofm', d: 'M118 90l32-56 32 56z' },
      { id: 'door', d: 'M134 240v-40a16 16 0 0132 0v40z' },
      { id: 'win1', d: 'M62 140h16v22H62z' },
      { id: 'win2', d: 'M222 140h16v22h-16z' },
      { id: 'flag', d: 'M150 34V10l24 8-24 8' },
    ],
  },
  {
    id: 'cupcake',
    label: 'Cupcake',
    regions: [
      { id: 'bg', d: 'M0 0h300v300H0z' },
      { id: 'plate', d: 'M40 260c0-14 220-14 220 0s-220 14-220 0z' },
      { id: 'cup', d: 'M80 160h140l-20 96H100z' },
      { id: 'frost1', d: 'M70 170c-20-30 10-60 40-50 0-40 80-40 80 0 30-10 60 20 40 50z' },
      { id: 'frost2', d: 'M110 120c-6-30 20-50 40-40 20-10 46 10 40 40z' },
      { id: 'cherry', d: 'M136 64a14 14 0 1028 0 14 14 0 10-28 0z' },
      { id: 'sp1', d: 'M100 150l10-6 4 8-10 6z' },
      { id: 'sp2', d: 'M180 140l10 4-4 9-10-4z' },
      { id: 'sp3', d: 'M146 136l8-8 6 6-8 8z' },
    ],
    lines: ['M110 166l6 86M150 166v88M190 166l-6 86', 'M150 50c4-14 12-22 22-26'],
  },
];

export const PALETTE = ['#f2577a', '#ff9a52', '#fbbf3c', '#3fb36a', '#18a999', '#5aa9e6', '#a78bfa', '#ffb3c4', '#c47a4a', '#fffaf2', '#3a1d47'];
