import { Capacitor } from '@capacitor/core';

/** True when running inside the packaged iOS app (Capacitor WKWebView). */
export const isNativeApp = Capacitor.isNativePlatform();
