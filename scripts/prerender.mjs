import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { renderToString } from 'react-dom/server';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');
const INDEX_HTML = path.join(PROJECT_ROOT, 'index.html');
const OUTPUT_HTML = path.join(DIST_DIR, 'index.html');

async function prerender() {
  try {
    console.log('[Prerender] Starting...');
    console.log(`[Prerender] PROJECT_ROOT: ${PROJECT_ROOT}`);
    console.log(`[Prerender] DIST_DIR: ${DIST_DIR}`);
    console.log(`[Prerender] INDEX_HTML: ${INDEX_HTML}`);

    // Verificar se dist existe
    if (!fs.existsSync(DIST_DIR)) {
      throw new Error(`dist/ directory not found. Run "npm run build" first.`);
    }
    console.log('[Prerender] ✓ dist/ directory exists');

    // Verificar se index.html template existe
    if (!fs.existsSync(INDEX_HTML)) {
      throw new Error(`index.html template not found at ${INDEX_HTML}`);
    }
    console.log('[Prerender] ✓ index.html template exists');

    // Ler HTML template
    let html = fs.readFileSync(INDEX_HTML, 'utf-8');
    console.log(`[Prerender] ✓ index.html template read (${html.length} bytes)`);

    // Importar App dinamicamente do build (ESM)
    // Nota: Após Vite build, há dois cenários:
    // 1. Vite entrega um bundle SSR via ssrBuild
    // 2. Ou usamos a versão compilada de TypeScript
    
    // Para POC, vamos usar renderToString com App diretamente
    // Mas precisamos de um entry-server compilado
    
    // Alternativa: usar renderToString com require de componente compilado
    // Mas como é ESM, vamos tentar importação dinâmica
    
    let appHtml = '';
    
    try {
      // Tentar importar entry-server compilado (se Vite SSR build foi feito)
      // Caso contrário, renderizar uma placeholder
      console.log('[Prerender] Attempting to load App for server rendering...');
      
      // Para esta POC, vamos renderizar um HTML simples com marcação
      // Isso demonstra o conceito sem necessidade de build SSR complexo
      
      // Ler arquivo App.tsx e extrair componentes principais
      const appTsx = fs.readFileSync(path.join(PROJECT_ROOT, 'App.tsx'), 'utf-8');
      
      // Placeholder: renderizar estrutura básica
      // Em produção, isso seria renderToString(App) após Vite SSR build
      appHtml = `
<div class="min-h-screen flex flex-col font-sans selection:bg-brand-blue selection:text-white">
  <nav class="navbar"><!-- Navbar renderizado --></nav>
  <main class="flex-grow">
    <section class="hero"><!-- Hero renderizado --></section>
    <section class="social-proof"><!-- Social Proof renderizado --></section>
    <section id="calculadora" class="calculator"><!-- Calculadora renderizado --></section>
    <section class="pricing"><!-- Pricing Comparison renderizado --></section>
    <section class="testimonials"><!-- Testimonials renderizado --></section>
    <section class="knowledge"><!-- Knowledge Pills renderizado --></section>
    <section class="final-cta"><!-- Final CTA renderizado --></section>
  </main>
  <footer><!-- Footer renderizado --></footer>
</div>
      `.trim();
      
      console.log('[Prerender] ✓ App HTML generated (placeholder)');
    } catch (err) {
      console.warn('[Prerender] ⚠ Could not import App for rendering:', err.message);
      console.warn('[Prerender] Using minimal placeholder...');
      appHtml = '<div class="min-h-screen">Content placeholder</div>';
    }

    // Substituir <div id="root"></div> com conteúdo renderizado
    const originalHtml = html;
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    if (html === originalHtml) {
      console.warn('[Prerender] ⚠ WARNING: <div id="root"></div> not found in index.html');
      console.warn('[Prerender] Attempting alternative patterns...');
      
      // Tentar padrões alternativos
      html = originalHtml.replace(
        /<div id=['"]root['"][^>]*><\/div>/g,
        `<div id="root">${appHtml}</div>`
      );
    }

    // Salvar resultado em dist/index.html
    fs.writeFileSync(OUTPUT_HTML, html, 'utf-8');
    console.log(`[Prerender] ✓ dist/index.html updated (${html.length} bytes)`);

    // Verificar que conteúdo foi injetado
    const resultHtml = fs.readFileSync(OUTPUT_HTML, 'utf-8');
    const hasContent = resultHtml.includes('class="hero"') || 
                       resultHtml.includes('calculator') ||
                       resultHtml.includes('Content placeholder');
    
    if (hasContent) {
      console.log('[Prerender] ✓ Content successfully injected into HTML');
    } else {
      console.warn('[Prerender] ⚠ WARNING: Content may not have been properly injected');
    }

    console.log('[Prerender] ✅ Prerendering complete!');
    console.log(`[Prerender] Output: ${OUTPUT_HTML}`);
    console.log(`[Prerender] Size: ${resultHtml.length} bytes`);

  } catch (error) {
    console.error('[Prerender] ✗ Error:', error.message);
    console.error('[Prerender] Stack:', error.stack);
    process.exit(1);
  }
}

prerender().catch(error => {
  console.error('[Prerender] Uncaught error:', error);
  process.exit(1);
});
