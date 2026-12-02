import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type PluginOption } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// PORT is only needed by the dev server. BASE_PATH defaults to "/" so the
// production build works anywhere (static host, iOS app, local machine).
const isBuild = process.argv.includes('build');
const rawPort = process.env.PORT;
if (!isBuild && !rawPort) {
  throw new Error('PORT environment variable is required but was not provided.');
}
const port = Number(rawPort ?? 4173);
if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}
const basePath = process.env.BASE_PATH || '/';

const THEME = '#3a1d47';
const BACKGROUND = '#fff1e0';

// Replit-only dev helpers. They never run in a production build.
const replitDevPlugins: PluginOption[] =
  !isBuild && process.env.REPL_ID !== undefined
    ? [
        await import('@replit/vite-plugin-runtime-error-modal').then((m) => m.default()),
        await import('@replit/vite-plugin-cartographer').then((m) =>
          m.cartographer({ root: path.resolve(import.meta.dirname, '..') }),
        ),
        await import('@replit/vite-plugin-dev-banner').then((m) => m.devBanner()),
      ]
    : [];

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // Registered manually in src/lib/offline.ts (skipped inside the iOS app).
      injectRegister: false,
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'robots.txt'],
      manifest: {
        id: basePath,
        name: "Bella & Della's Magical Kingdom",
        short_name: 'Magic Kingdom',
        description:
          'An interactive storybook kingdom for Bella and Della: learning games, an animal nursery, dress-up, puzzles, art, routines, stories and a shared castle.',
        start_url: basePath,
        scope: basePath,
        display: 'standalone',
        orientation: 'any',
        background_color: BACKGROUND,
        theme_color: THEME,
        categories: ['kids', 'education', 'games'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache everything the app needs so every place works offline.
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,webmanifest,txt}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        // No runtime caching rules: the app makes no network requests.
        runtimeCaching: [],
      },
      devOptions: { enabled: false },
    }),
    ...replitDevPlugins,
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, '..', '..', 'attached_assets'),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
    // iOS 15+ WKWebView / Safari 15+.
    target: ['es2020', 'safari15'],
    // Keep fonts and icons as real files so the service worker caches them.
    assetsInlineLimit: 0,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: { strict: true },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
