import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { normalizePath } from './config/routes';
import '@fontsource-variable/roboto-slab';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const app = (
  <React.StrictMode>
    <App path={normalizePath(window.location.pathname)} />
  </React.StrictMode>
);

// Em produção o HTML já vem pré-renderizado (scripts/prerender.mjs):
// o React apenas "hidrata" o conteúdo existente. Em `npm run dev` o
// #root vem vazio e a página é montada do zero.
if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
