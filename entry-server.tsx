import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

// Usado só no build (scripts/prerender.mjs): gera o HTML da página
// para que o Google e outros robôs leiam o conteúdo sem executar JavaScript.
export { ROUTES, NOT_FOUND, absoluteUrl } from './config/routes';

export function render(path: string): string {
  return renderToString(
    <React.StrictMode>
      <App path={path} />
    </React.StrictMode>
  );
}
