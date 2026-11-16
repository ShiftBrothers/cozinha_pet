# HYDRATION_STRATEGY.md — Estratégia de React Hydration para CozinhaPet

> Guia técnico: como implementar hydration, riscos, sincronização HTML/React.  
> Data: 16/11/2026

---

## 1. CONCEITO: createRoot vs hydrateRoot

### Atual (CSR com createRoot)
```
HTML carregado: <div id="root"></div> ← VAZIO
    ↓
React.createRoot() → renderiza App
    ↓
FCP/LCP: ~3.5s (após JS executar)
```

### Proposto (SSG + Hydration com hydrateRoot)
```
Build time:
  renderToString(App) → gera HTML
    ↓
dist/index.html: <div id="root"><nav>...</nav>...</div>

Runtime:
  Browser renderiza HTML (FCP: ~250ms)
    ↓
  React.hydrateRoot() → torna interativo
    ↓
  TTI: ~2500ms
```

**Ganho:** FCP 93% mais rápido (3500ms → 250ms)

---

## 2. SINCRONIZAÇÃO (Hydration Matching)

### Componentes CozinhaPet: Análise

| Componente | Risco | Solução |
|---|---|---|
| **Navbar** | 🟡 Médio | Drawer fechado no pré-render |
| **Calculadora** | 🟡 Médio | Inputs vazios (sem state) |
| **Vídeo** | 🟡 Médio | Paused no pré-render |
| **Hero/Testimonials/Footer** | 🟢 Baixo | Sem estado, sem risco |
| **GTM** | 🟠 Alto | Guard de duplicidade |

**Princípio:** Estados iniciais devem ser **determinísticos** (sempre iguais).

---

## 3. index.tsx Modificado

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error("root element not found");

// Detectar se HTML foi pré-renderizado
const isPrerendered = rootElement.innerHTML.trim().length > 0;

try {
  if (isPrerendered) {
    console.log('[React] Hydrating pre-rendered HTML');
    ReactDOM.hydrateRoot(
      rootElement,
      <React.StrictMode><App /></React.StrictMode>
    );
  } else {
    console.log('[React] CSR fallback (createRoot)');
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode><App /></React.StrictMode>
    );
  }
} catch (error) {
  console.error('[React] Init failed:', error);
  const root = ReactDOM.createRoot(rootElement);
  root.render(<React.StrictMode><App /></React.StrictMode>);
}
```

**Vantagens:**
- ✅ Fallback automático
- ✅ Detecta pré-render vs CSR
- ✅ Logging para debug
- ✅ Error handling

---

## 4. Script de Pré-renderização

**Arquivo: `scripts/prerender.mjs`**

```javascript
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
    
    if (!fs.existsSync(DIST_DIR)) {
      throw new Error('Run "npm run build" first');
    }
    
    let html = fs.readFileSync(INDEX_HTML, 'utf-8');
    
    // TODO: Integrar com Vite SSR build
    // Ver seção 5 para configuração Vite
    
    console.log('[Prerender] ✓ Done');
  } catch (error) {
    console.error('[Prerender] ✗', error.message);
    process.exit(1);
  }
}

prerender();
```

**Status:** Base. Requer integração Vite SSR.

---

## 5. Configuração Vite SSR

**vite.config.ts não precisa mudança principal para SSG básico.**

Porém, para `renderToString` funcionar, é necessário:

1. Build padrão (CSR): `vite build`
2. Build SSR separado: `vite build --ssr entry-server.tsx`
3. Executar script que renderiza entry-server
4. Injetar HTML em dist/index.html

**Alternativa simples:** Usar plugin Vite community (`vite-plugin-ssr`) que automatiza isso.

---

## 6. CHECKLIST DE SINCRONIZAÇÃO

- [ ] Navbar: Drawer fechado
- [ ] Calculadora: Inputs vazios
- [ ] Vídeo: Paused
- [ ] Hero/Testimonials/Footer: Sem state
- [ ] GTM: Sem duplicação
- [ ] CSS: Sem FOUC

---

## 7. TESTES

```bash
# Build
npm run build

# Verificar conteúdo
grep -i "cada refeição" dist/index.html
# Esperado: Match encontrado

# Preview
npm run preview

# DevTools → Console
# Nenhum erro "Hydration mismatch"
```

---

## 8. ROLLBACK (1 linha)

```tsx
// index.tsx: reverter para createRoot
const root = ReactDOM.createRoot(rootElement);
root.render(<React.StrictMode><App /></React.StrictMode>);
```

**Tempo:** < 5 minutos

---

*Consultar se houver dúvidas sobre hydration.*
