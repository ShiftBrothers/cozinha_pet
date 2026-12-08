// Pré-renderização: injeta o HTML real do <App /> dentro de <div id="root">
// em dist/index.html. Roda depois de `vite build` e `vite build --ssr`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distHtml = path.join(root, 'dist', 'index.html');
const ssrDir = path.join(root, 'dist-ssr');
const ssrEntry = path.join(ssrDir, 'entry-server.js');

const placeholder = '<div id="root"></div>';
const template = fs.readFileSync(distHtml, 'utf-8');
if (!template.includes(placeholder)) {
  throw new Error(`[prerender] "${placeholder}" não encontrado em dist/index.html`);
}

const { render } = await import(pathToFileURL(ssrEntry).href);
const appHtml = render();

// Falha o build se o conteúdo principal não estiver no HTML.
for (const required of ['<h1', 'id="calculadora"', 'id="parceiros"']) {
  if (!appHtml.includes(required)) {
    throw new Error(`[prerender] HTML gerado não contém ${required}`);
  }
}

fs.writeFileSync(distHtml, template.replace(placeholder, `<div id="root">${appHtml}</div>`));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`[prerender] dist/index.html gerado com ${(appHtml.length / 1024).toFixed(1)} KB de conteúdo`);
