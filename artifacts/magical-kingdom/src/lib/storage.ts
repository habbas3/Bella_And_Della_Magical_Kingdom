import { Preferences } from '@capacitor/preferences';
import { isNativeApp } from './platform';

/*
 * Device storage for the whole kingdom (profiles, stars, pets, artwork,
 * castle, settings, routines, Daddy's message).
 *
 * - Browser / PWA: localStorage, plus a request for persistent storage so the
 *   browser does not clear it under storage pressure.
 * - iOS app: iOS may clear a WKWebView's localStorage when the device is low
 *   on space, so every save is mirrored into native app storage
 *   (UserDefaults via @capacitor/preferences). On launch the native copy is
 *   restored into localStorage before the app renders.
 *
 * Reads stay synchronous (localStorage) so the game code does not change.
 */

export function readItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

let pending: { key: string; value: string } | null = null;
let flushTimer: ReturnType<typeof setTimeout> | null = null;

function flushNative() {
  flushTimer = null;
  if (!pending) return;
  const { key, value } = pending;
  pending = null;
  void Preferences.set({ key, value }).catch((err) => {
    console.error('Could not save to device storage', err);
  });
}

export function writeItem(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage full: the native copy below still keeps progress */
  }
  if (isNativeApp) {
    pending = { key, value };
    if (!flushTimer) flushTimer = setTimeout(flushNative, 250);
  }
}

/** Runs once before the first render. */
export async function prepareStorage(keys: string[]) {
  if (isNativeApp) {
    // Save immediately if the app is sent to the background mid-debounce.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushNative();
    });
    for (const key of keys) {
      try {
        const { value } = await Preferences.get({ key });
        const local = readItem(key);
        if (value !== null && value !== local) {
          localStorage.setItem(key, value);
        } else if (value === null && local !== null) {
          await Preferences.set({ key, value: local });
        }
      } catch (err) {
        console.error('Could not read device storage', err);
      }
    }
  } else if (navigator.storage?.persist) {
    void navigator.storage.persist().catch(() => undefined);
  }
}
