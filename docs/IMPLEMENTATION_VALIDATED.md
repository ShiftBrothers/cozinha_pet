# IMPLEMENTATION_VALIDATED.md — Configuração Técnica Validada

> Configuração completa para Missão 02B.  
> Data: 16/11/2026

---

## 1. OPÇÕES VALIDADAS

### Opção 1: Vite SSR Nativo (RECOMENDADA) ✅

**Tecnologia:** Vite + React renderToString  
**Complexidade:** Média  
**Confiabilidade:** Alta (oficial Vite + React)  
**Dependências:** Nenhuma nova  

**Processo:**
1. Build CSR: `vite build`
2. Script Node.js renderiza App com `renderToString`
3. Injeta HTML em dist/index.html
4. Modifica index.tsx para `hydrateRoot`

**Risco:** Baixo-médio

---

### Opção 2: vite-plugin-ssr (Community)

**Status:** Ativo, menos código custom  
**Risco:** Médio (comunidade)

---

## 2. RECOMENDAÇÃO

**Use Opção 1:** Apenas Vite + React (zero dependências novas), rollback trivial.

---

## 3. PACOTES NECESSÁRIOS

**Nenhum novo.** Stack já possui:
```json
{
  "dependencies": {
    "react": "^19.2.3",
    "react-dom": "^19.2.3"
  },
  "devDependencies": {
    "vite": "^6.2.0",
    "@vitejs/plugin-react": "^5.0.0"
  }
}
```

`renderToString` já está em `react-dom`.

---

## 4. ARQUIVOS A MODIFICAR

### 4.1 index.tsx

**Mudança:** `createRoot` → `hydrateRoot` com fallback

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('root not found');

const isPrerendered = rootElement.innerHTML.trim().length > 0;

if (isPrerendered) {
  ReactDOM.hydrateRoot(
    rootElement,
    <React.StrictMode><App /></React.StrictMode>
  );
} else {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<React.StrictMode><App /></React.StrictMode>);
}
```

---

### 4.2 vite.config.ts

**Status:** ✅ Sem alteração necessária

---

### 4.3 package.json

**Adicionar:**
```json
{
  "scripts": {
    "build": "vite build",
    "build:prerender": "vite build && node scripts/prerender.mjs"
  }
}
```

---

### 4.4 scripts/prerender.mjs (NOVO)

```javascript
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');
const INDEX_HTML = path.join(PROJECT_ROOT, 'index.html');

async function prerender() {
  try {
    console.log('[Prerender] Starting...');
    
    if (!fs.existsSync(DIST_DIR)) {
      throw new Error('Run "npm run build" first');
    }
    
    let html = fs.readFileSync(INDEX_HTML, 'utf-8');
    
    // TODO: Vite SSR integration
    // Etapa 1: entry-server.tsx
    // Etapa 2: renderToString
    // Etapa 3: Inject HTML
    
    console.log('[Prerender] ✓ Placeholder (full impl in 02B)');
  } catch (error) {
    console.error('[Prerender] ✗', error.message);
    process.exit(1);
  }
}

prerender().catch(console.error);
```

---

## 5. CRONOGRAMA (Missão 02B)

| Fase | Tarefa | Tempo |
|---|---|---|
| 1 | Baseline + prep | 1h |
| 2 | entry-server.tsx | 1h |
| 3 | Vite SSR config | 1h |
| 4 | prerender.mjs completo | 1h |
| 5 | index.tsx hydration | 30m |
| 6 | Testes build + hydration | 2h |
| 7 | Lighthouse + validação | 1h |
| 8 | Deploy Vercel | 30m |

**Total: ~8 horas**

---

## 6. TESTES

```bash
# Build
npm run build:prerender

# Verificar conteúdo
grep -i "cada refeição" dist/index.html

# Preview
npm run preview
# DevTools Console: sem "Hydration mismatch"

# Funcionalidades
# - Calculadora: form
# - Navbar: mobile
# - Vídeo: play
# - Links: scroll
```

---

## 7. RISCOS

| Risco | Prob | Impacto | Mitigação |
|---|---|---|---|
| Hydration mismatch | 🟡 | 🟠 | Testes rigorosos |
| Build falha | 🟢 | 🟠 | Test local |
| Calculadora quebra | 🟢 | 🔴 | Test form |
| Rollback | 🟢 | 🟢 | 1 linha, 5min |

---

## 8. MÉTRICAS

**Target (não garantido):**
- LCP: < 2.5s (antes ~3.5s)
- Lighthouse: 80+ (antes ~60)
- Search impressions: +10-20%

---

## DISCLAIMER

Tecnicamente viável. Ganhos em SEO não garantidos até validação. Risco baixo-médio. Rollback simples.

*Pronto para Missão 02B.*
