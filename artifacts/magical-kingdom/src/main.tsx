import { createRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';
import { prepareStorage } from '@/lib/storage';
import { registerOfflineSupport } from '@/lib/offline';
import { STORAGE_KEY } from '@/store/game';

import './fonts';
import './index.css';

async function start() {
  // Restore saved progress (from native app storage on iOS) before first render.
  await prepareStorage([STORAGE_KEY]);

  createRoot(document.getElementById('root')!, {
    // Keeps caught errors off reportError(), which would raise the dev overlay.
    onCaughtError: (error, errorInfo) => {
      console.error(error, errorInfo.componentStack);
    },
  }).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>,
  );

  registerOfflineSupport();
}

void start();
