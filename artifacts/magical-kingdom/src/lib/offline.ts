import { isNativeApp } from './platform';

/*
 * Browser version only: install the service worker that keeps a full copy of
 * the kingdom on the device so it opens without an internet connection.
 * The iOS app already ships every file inside the app bundle, so it does not
 * need (and WKWebView does not support) a service worker.
 */
export function registerOfflineSupport() {
  if (isNativeApp || !import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  void import('virtual:pwa-register').then(({ registerSW }) => {
    registerSW({ immediate: true });
  });
}
