// Pré-renderização: gera um HTML por página (config/routes.ts), com o
// conteúdo real do <App /> dentro de <div id="root"> e title, description,
// canonical e Open Graph próprios. Também gera dist/404.html e dist/sitemap.xml.
// Roda depois de `vite build` e `vite build --ssr entry-server.tsx`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, ROUTES, NOT_FOUND, absoluteUrl } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`[prerender] "${placeholder}" não encontrado em dist/index.html`);
}

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Substitui exatamente uma ocorrência; falha o build se o template mudar. */
function replaceOnce(html, regex, value, label) {
  const matches = html.match(new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : regex.flags + 'g'));
  if (!matches || matches.length !== 1) {
    throw new Error(`[prerender] esperado 1 ${label} no index.html, encontrado ${matches ? matches.length : 0}`);
  }
  return html.replace(regex, value);
}

function buildHead(html, route, { notFound = false } = {}) {
  const title = escapeAttr(route.title);
  const desc = escapeAttr(route.description);
  const url = absoluteUrl(route.path);
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, '<title>');
  html = replaceOnce(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`, 'meta description');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`, 'og:title');
  html = replaceOnce(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`, 'og:description');
  html = replaceOnce(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`, 'twitter:title');
  html = replaceOnce(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`, 'twitter:description');
  if (notFound) {
    html = replaceOnce(html, /\s*<link rel="canonical" href="[^"]*">/, '', 'canonical');
    html = replaceOnce(html, /\s*<meta property="og:url" content="[^"]*">/, '', 'og:url');
    html = replaceOnce(html, /(<meta name="robots" content=")[^"]*(")/, '$1noindex, follow$2', 'meta robots');
  } else {
    html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'canonical');
    html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url');
  }
  return html;
}

function renderPage(route, outFile, opts) {
  const appHtml = render(route.path);
  if ((appHtml.match(/<h1[\s>]/g) || []).length !== 1) {
    throw new Error(`[prerender] ${route.path}: a página precisa ter exatamente um <h1>`);
  }
  const html = buildHead(template, route, opts).replace(placeholder, `<div id="root">${appHtml}</div>`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`[prerender] ${route.path.padEnd(22)} → ${path.relative(root, outFile)} (${(appHtml.length / 1024).toFixed(1)} KB)`);
}

// O conteúdo principal da home precisa estar no HTML.
const homeHtml = render('/');
for (const required of ['id="calculadora"', 'id="parceiros"', 'id="kit-degustacao"']) {
  if (!homeHtml.includes(required)) throw new Error(`[prerender] home não contém ${required}`);
}

// Com "cleanUrls" no vercel.json, dist/cardapios.html é servido em /cardapios.
for (const route of ROUTES) {
  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  renderPage(route, path.join(distDir, file));
}
renderPage(NOT_FOUND, path.join(distDir, '404.html'), { notFound: true });

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${absoluteUrl(r.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
console.log(`[prerender] sitemap.xml com ${ROUTES.length} URLs`);

fs.rmSync(ssrDir, { recursive: true, force: true });
