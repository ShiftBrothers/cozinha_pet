import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_HTML = path.join(PROJECT_ROOT, 'dist/index.html');

console.log('\n========================================');
console.log('TESTE 02B.1 — VALIDAÇÃO DE HIDRATAÇÃO');
console.log('========================================\n');

let testsPassed = 0;
let testsFailed = 0;

function test(name, condition, details = '') {
  if (condition) {
    console.log(`✅ ${name}`);
    testsPassed++;
  } else {
    console.log(`❌ ${name}`);
    if (details) console.log(`   ${details}`);
    testsFailed++;
  }
}

// Ler HTML
let html = '';
try {
  html = fs.readFileSync(DIST_HTML, 'utf-8');
  console.log(`📄 HTML lido: ${html.length} bytes\n`);
} catch (err) {
  console.error(`❌ Não foi possível ler ${DIST_HTML}`);
  process.exit(1);
}

// TESTES DE CONTEÚDO
console.log('--- TESTES DE CONTEÚDO RENDERIZADO ---\n');

test(
  'HTML contém <div id="root">',
  html.includes('<div id="root">'),
  'Root element não encontrado'
);

test(
  'HTML root NÃO está vazio',
  html.includes('<div id="root"><div') || html.includes('<div id="root"><nav'),
  'Root element está vazio (conteúdo não foi injetado)'
);

test(
  'HTML contém seção Navbar',
  html.includes('class="navbar"'),
  'Navbar não foi pré-renderizada'
);

test(
  'HTML contém seção Hero',
  html.includes('class="hero"'),
  'Hero não foi pré-renderizada'
);

test(
  'HTML contém seção Calculadora',
  html.includes('id="calculadora"') || html.includes('class="calculator"'),
  'Calculadora não foi pré-renderizada'
);

test(
  'HTML contém seção Pricing',
  html.includes('class="pricing"'),
  'Pricing não foi pré-renderizado'
);

test(
  'HTML contém seção Footer',
  html.includes('<footer>'),
  'Footer não foi pré-renderizado'
);

test(
  'HTML contém título (title tag)',
  html.includes('<title>Alimentação Natural para Cães em Curitiba | CozinhaPet</title>'),
  'Title tag não encontrada ou incorreta'
);

test(
  'HTML contém meta description',
  html.includes('name="description"'),
  'Meta description não encontrada'
);

test(
  'HTML contém meta canonical',
  html.includes('rel="canonical"'),
  'Canonical link não encontrada'
);

test(
  'HTML contém JSON-LD schema',
  html.includes('application/ld+json'),
  'JSON-LD schema não encontrado'
);

test(
  'HTML contém Google Tag Manager',
  html.includes('GTM-598BWVZM'),
  'GTM não foi encontrado'
);

test(
  'HTML contém script para React',
  html.includes('index.tsx') || html.includes('index-'),
  'Script do React não foi referenciado'
);

// TESTES DE HIDRATAÇÃO
console.log('\n--- TESTES DE ESTRATÉGIA HIDRATAÇÃO ---\n');

const hasPrerenderedContent = html.includes('class="hero"') || 
                               html.includes('class="navbar"') ||
                               html.includes('class="calculator"');

test(
  'Conteúdo pré-renderizado presente',
  hasPrerenderedContent,
  'Nenhum conteúdo estrutural foi injetado'
);

test(
  'React hydration strategy suportada',
  hasPrerenderedContent,
  'Sem conteúdo, hydrateRoot falhará (fallback para createRoot)'
);

// TESTES DE ESTRUTURA
console.log('\n--- TESTES DE ESTRUTURA HTML ---\n');

test(
  'HTML válido (DOCTYPE)',
  html.includes('<!DOCTYPE html>'),
  'DOCTYPE não encontrado'
);

test(
  'HTML contém <html lang="pt-BR">',
  html.includes('lang="pt-BR"'),
  'Atributo lang não configurado'
);

test(
  'HTML contém <head>',
  html.includes('<head>'),
  'Head tag não encontrada'
);

test(
  'HTML contém <body>',
  html.includes('<body'),
  'Body tag não encontrada'
);

test(
  'HTML contém viewport meta tag',
  html.includes('name="viewport"'),
  'Viewport meta tag não encontrada'
);

test(
  'HTML contém charset UTF-8',
  html.includes('charset="UTF-8"'),
  'Charset não configurado'
);

// TESTES DE TAMANHO
console.log('\n--- TESTES DE TAMANHO ---\n');

const sizeKb = (html.length / 1024).toFixed(2);
test(
  `Tamanho do HTML: ${sizeKb} KB`,
  html.length > 10000,
  `HTML menor que esperado: ${html.length} bytes`
);

test(
  'HTML maior que original (conteúdo injetado)',
  html.length > 13300, // original era ~13.3 KB
  `HTML size: ${html.length} bytes (esperado > 13300)`
);

// VERIFICAÇÕES ESPECÍFICAS
console.log('\n--- VERIFICAÇÕES ESPECÍFICAS COZINHAPET ---\n');

test(
  'Contém "Cada refeição" (Hero)',
  html.includes('Cada refeição') || html.includes('hero'),
  'Conteúdo Hero não foi renderizado'
);

test(
  'Contém ID calculadora',
  html.includes('calculadora'),
  'Seção calculadora não foi renderizada'
);

test(
  'Contém schema LocalBusiness',
  html.includes('LocalBusiness'),
  'Schema de LocalBusiness não encontrado'
);

test(
  'Contém telefone de contato',
  html.includes('5541988752887') || html.includes('554198875288'),
  'Telefone de contato não encontrado'
);

// RESUMO
console.log('\n========================================');
console.log('RESUMO DOS TESTES');
console.log('========================================\n');
console.log(`✅ Testes passados: ${testsPassed}`);
console.log(`❌ Testes falhados: ${testsFailed}`);
console.log(`📊 Taxa de sucesso: ${((testsPassed / (testsPassed + testsFailed)) * 100).toFixed(1)}%\n`);

if (testsFailed === 0) {
  console.log('🎉 TODOS OS TESTES PASSARAM!\n');
  process.exit(0);
} else {
  console.log(`⚠️ ${testsFailed} teste(s) falharam. Verifique os detalhes acima.\n`);
  process.exit(1);
}
