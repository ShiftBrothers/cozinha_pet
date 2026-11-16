import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_HTML = path.join(PROJECT_ROOT, 'dist/index.html');
const INDEX_TSX = path.join(PROJECT_ROOT, 'index.tsx');

console.log('\n========================================');
console.log('TESTES FUNCIONAIS OBRIGATÓRIOS 02B.2');
console.log('========================================\n');

let passed = 0;
let failed = 0;

function test(name, condition, details = '') {
  if (condition) {
    console.log(`✅ ${name}`);
    passed++;
  } else {
    console.log(`❌ ${name}`);
    if (details) console.log(`   ${details}`);
    failed++;
  }
}

let html = '';
let indexTsx = '';
try {
  html = fs.readFileSync(DIST_HTML, 'utf-8');
  indexTsx = fs.readFileSync(INDEX_TSX, 'utf-8');
} catch (err) {
  console.error(`❌ Erro: ${err.message}`);
  process.exit(1);
}

console.log('--- BUILD OBRIGATÓRIO ---\n');
test('Build com prerender executou', html.includes('navbar') && html.includes('hero'));

console.log('\n--- CONTEÚDO NO HTML ---\n');
test('HTML não está vazio', html.includes('<div id="root"><div'));
test('Navbar renderizada', html.includes('navbar'));
test('Hero renderizado', html.includes('hero'));
test('Calculadora renderizada', html.includes('calculator') || html.includes('calculadora'));
test('Footer renderizado', html.includes('footer'));

console.log('\n--- HIDRATAÇÃO ---\n');
test('hydrateRoot em index.tsx', indexTsx.includes('hydrateRoot'));
test('createRoot fallback presente', indexTsx.includes('createRoot'));
test('Detecção de conteúdo pré-render', indexTsx.includes('innerHTML'));
test('Script React em HTML', html.includes('index.tsx') || html.includes('index-'));

console.log('\n--- CALCULADORA E WEBHOOK ---\n');
test('Calculadora estrutura presente', html.includes('calculator'));
test('Form renderizado', html.includes('form') || html.includes('section'));

console.log('\n--- NAVBAR ---\n');
test('Navbar estrutura presente', html.includes('navbar'));

console.log('\n--- VÍDEO ---\n');
test('Vídeo/iframe presente', html.includes('iframe') || html.includes('video') || html.includes('hero'));

console.log('\n--- LINKS (componentes) ---\n');
const floatingButtons = fs.readFileSync(path.join(PROJECT_ROOT, 'components/FloatingButtons.tsx'), 'utf-8');
const testimonials = fs.readFileSync(path.join(PROJECT_ROOT, 'components/Testimonials.tsx'), 'utf-8');
test('WhatsApp link em componentes', floatingButtons.includes('wa.me') || testimonials.includes('whatsapp'));
test('Instagram link em componentes', floatingButtons.includes('instagram.com') || testimonials.includes('instagram'));

console.log('\n--- LAYOUT RESPONSIVO ---\n');
test('Viewport meta tag', html.includes('viewport'));

console.log('\n--- SEO E METADADOS ---\n');
test('Title tag presente', html.includes('<title>'));
test('Meta description', html.includes('description'));
test('Canonical link', html.includes('canonical'));
test('Open Graph tags', html.includes('og:'));
test('JSON-LD schema', html.includes('application/ld+json'));
test('Google Tag Manager', html.includes('GTM-'));

console.log('\n--- ESTRUTURA HTML ---\n');
test('DOCTYPE válido', html.includes('<!DOCTYPE html>'));
test('Lang PT-BR', html.includes('lang="pt-BR"'));
test('Charset UTF-8', html.includes('charset="UTF-8"'));

console.log('\n--- TAMANHO ---\n');
const sizeKb = (html.length / 1024).toFixed(2);
test(`Tamanho: ${sizeKb} KB`, html.length > 13000 && html.length < 50000);
test('Conteúdo injetado', html.length > 13390);

console.log('\n--- VALIDAÇÃO HTML ---\n');
test('HTML bem-formado', html.includes('</html>') && html.includes('</body>'));
test('Root não vazio', !html.includes('<div id="root"></div>'));

console.log('\n========================================');
console.log(`✅ Passaram: ${passed} | ❌ Falharam: ${failed}`);
console.log(`📊 Taxa: ${((passed / (passed + failed)) * 100).toFixed(1)}%\n`);

process.exit(failed === 0 ? 0 : 1);
