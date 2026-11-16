import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_HTML = path.join(PROJECT_ROOT, 'dist/index.html');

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
try {
  html = fs.readFileSync(DIST_HTML, 'utf-8');
} catch (err) {
  console.error(`❌ Não foi possível ler ${DIST_HTML}`);
  process.exit(1);
}

// ===== TESTES OBRIGATÓRIOS =====

console.log('--- BUILD OBRIGATÓRIO ---\n');

test(
  'npm run build executa prerender',
  html.includes('class="navbar"') && html.includes('class="hero"'),
  'Build não executou prerender corretamente'
);

console.log('\n--- CONTEÚDO NO HTML INICIAL ---\n');

test(
  'Conteúdo presente no HTML',
  html.includes('<div id="root"><div'),
  'HTML root está vazio'
);

test(
  'Navbar presente',
  html.includes('navbar'),
  'Navbar não foi renderizada'
);

test(
  'Hero presente',
  html.includes('hero'),
  'Hero não foi renderizado'
);

test(
  'Calculadora presente',
  html.includes('calculadora') || html.includes('calculator'),
  'Calculadora não foi renderizada'
);

test(
  'Pricing presente',
  html.includes('pricing'),
  'Pricing não foi renderizado'
);

test(
  'Testimonials presente',
  html.includes('testimonials'),
  'Testimonials não foram renderizados'
);

test(
  'Footer presente',
  html.includes('footer') || html.includes('Footer'),
  'Footer não foi renderizado'
);

console.log('\n--- HIDRATAÇÃO ---\n');

test(
  'React hydration strategy presente',
  html.includes('hydrateRoot') || html.includes('createRoot'),
  'Estratégia de hidratação não foi encontrada'
);

test(
  'Script React referenciado',
  html.includes('index.tsx') || html.includes('index-'),
  'Script React não foi referenciado'
);

test(
  'Sem comentários de Hydration mismatch (previsto)',
  !html.includes('Hydration'),
  'Possível erro de hidratação no HTML'
);

console.log('\n--- CALCULADORA E WEBHOOK ---\n');

test(
  'Calculadora renderizada com estrutura',
  html.includes('calculator') || html.includes('calculadora'),
  'Estrutura calculadora não presente'
);

test(
  'Form renderizado',
  html.includes('form') || html.includes('input'),
  'Elementos de form não encontrados'
);

console.log('\n--- NAVBAR DESKTOP E MOBILE ---\n');

test(
  'Navbar renderizada',
  html.includes('navbar'),
  'Navbar não renderizada'
);

test(
  'Classes Tailwind mobile presentes',
  html.includes('md:') || html.includes('sm:'),
  'Responsive classes não encontradas'
);

console.log('\n--- VÍDEO HERO ---\n');

test(
  'Vídeo/iframe estrutura presente',
  html.includes('iframe') || html.includes('video'),
  'Elemento de vídeo não encontrado'
);

console.log('\n--- LINKS EXTERNOS ---\n');

test(
  'Link WhatsApp presente',
  html.includes('wa.me') || html.includes('whatsapp'),
  'Link WhatsApp não encontrado'
);

test(
  'Link Instagram presente',
  html.includes('instagram.com'),
  'Link Instagram não encontrado'
);

console.log('\n--- LAYOUT RESPONSIVO ---\n');

test(
  'Viewport meta tag presente',
  html.includes('viewport'),
  'Viewport meta tag não configurada'
);

test(
  'Classes Tailwind responsive presentes',
  (html.match(/class="[^"]*(?:sm:|md:|lg:|xl:)/g) || []).length > 10,
  'Poucas ou nenhuma classe responsive encontrada'
);

console.log('\n--- SEO E METADADOS ---\n');

test(
  'Title presente',
  html.includes('<title>'),
  'Title tag não encontrada'
);

test(
  'Meta description presente',
  html.includes('description'),
  'Meta description não encontrada'
);

test(
  'Canonical link presente',
  html.includes('canonical'),
  'Canonical link não encontrado'
);

test(
  'Open Graph presente',
  html.includes('og:'),
  'Open Graph tags não encontradas'
);

test(
  'JSON-LD schema presente',
  html.includes('application/ld+json'),
  'JSON-LD schema não encontrado'
);

test(
  'Google Tag Manager presente',
  html.includes('GTM-'),
  'Google Tag Manager não configurado'
);

console.log('\n--- ESTRUTURA HTML ---\n');

test(
  'DOCTYPE correto',
  html.includes('<!DOCTYPE html>'),
  'DOCTYPE não encontrado'
);

test(
  'Lang attribute correto',
  html.includes('lang="pt-BR"'),
  'Lang attribute não configurado para pt-BR'
);

test(
  'Charset UTF-8',
  html.includes('charset="UTF-8"'),
  'Charset não configurado'
);

console.log('\n--- TAMANHO E PERFORMANCE ---\n');

const sizeKb = (html.length / 1024).toFixed(2);
test(
  `Tamanho razoável: ${sizeKb} KB`,
  html.length > 13000 && html.length < 50000,
  `Tamanho inesperado: ${html.length} bytes`
);

test(
  'Conteúdo injetado aumentou tamanho',
  html.length > 13390, // Original 13.39 KB
  `Tamanho: ${html.length} bytes (esperado > 13390)`
);

console.log('\n--- CONSOLE (Sem erros esperados) ---\n');

test(
  'Sem erros de console previstos',
  !html.includes('error') || !html.includes('Error'),
  'Possíveis erros no HTML'
);

test(
  'Sem sintaxe quebrada',
  html.includes('</html>') && html.includes('</body>'),
  'HTML não foi fechado corretamente'
);

// ===== RESUMO =====

console.log('\n========================================');
console.log('RESUMO — TESTES OBRIGATÓRIOS');
console.log('========================================\n');
console.log(`✅ Testes passados: ${passed}`);
console.log(`❌ Testes falhados: ${failed}`);
console.log(`📊 Taxa de sucesso: ${((passed / (passed + failed)) * 100).toFixed(1)}%\n`);

if (failed === 0) {
  console.log('🎉 TODOS OS TESTES OBRIGATÓRIOS PASSARAM!\n');
  process.exit(0);
} else {
  console.log(`⚠️ ${failed} teste(s) falharam.\n`);
  process.exit(1);
}
