// Renders resources/icon.svg into every icon the web app (PWA) and the iOS
// app need. Run with: pnpm --filter @workspace/magical-kingdom run icons
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const svg = readFileSync(path.join(root, 'resources/icon.svg'), 'utf8');

function png(source, size) {
  return new Resvg(source, { fitTo: { mode: 'width', value: size }, background: '#fff1e0' }).render().asPng();
}
function out(file, data) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, data);
  console.log('wrote', path.relative(root, file));
}

// Web / PWA
const pub = path.join(root, 'public');
out(path.join(pub, 'favicon.svg'), svg);
out(path.join(pub, 'icons/icon-192.png'), png(svg, 192));
out(path.join(pub, 'icons/icon-512.png'), png(svg, 512));
out(path.join(pub, 'apple-touch-icon.png'), png(svg, 180));
// Maskable: shrink artwork into the safe zone (inner 80%).
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#ffc9a8"/><g transform="translate(102.4 102.4) scale(0.8)">${svg.replace(/<\?xml[^>]*>/, '')}</g></svg>`;
out(path.join(pub, 'icons/maskable-512.png'), png(maskable, 512));

// iOS (only once the native project exists)
const iosAssets = path.join(root, 'ios/App/App/Assets.xcassets');
if (existsSync(iosAssets)) {
  const appIcon = path.join(iosAssets, 'AppIcon.appiconset');
  // App Store icons must be 1024x1024 with no transparency.
  out(path.join(appIcon, 'AppIcon-512@2x.png'), png(svg, 1024));

  const splashDir = path.join(iosAssets, 'Splash.imageset');
  const splash = `<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732" viewBox="0 0 2732 2732"><rect width="2732" height="2732" fill="#fff1e0"/><g transform="translate(1066 1066) scale(0.586)">${svg}</g></svg>`;
  const splashPng = png(splash, 2732);
  if (existsSync(splashDir)) {
    for (const f of readdirSync(splashDir)) if (f.endsWith('.png')) rmSync(path.join(splashDir, f));
  }
  for (const name of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) {
    out(path.join(splashDir, name), splashPng);
  }
  writeFileSync(
    path.join(splashDir, 'Contents.json'),
    JSON.stringify(
      {
        images: [
          { idiom: 'universal', filename: 'splash-2732x2732-2.png', scale: '1x' },
          { idiom: 'universal', filename: 'splash-2732x2732-1.png', scale: '2x' },
          { idiom: 'universal', filename: 'splash-2732x2732.png', scale: '3x' },
        ],
        info: { version: 1, author: 'xcode' },
      },
      null,
      2,
    ),
  );
}
