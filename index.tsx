
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

/**
 * Hydration strategy:
 * - If HTML is pre-rendered (length > 0), use hydrateRoot
 * - If HTML is empty (fallback mode), use createRoot
 */
const isPrerendered = rootElement.innerHTML.trim().length > 0;

try {
  if (isPrerendered) {
    console.log('[React] Hydrating pre-rendered HTML');
    ReactDOM.hydrateRoot(
      rootElement,
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } else {
    console.log('[React] Falling back to CSR (createRoot)');
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
} catch (error) {
  console.error('[React] Failed to initialize app:', error);
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
