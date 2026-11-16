# ARQUITETURA MISSÃO 02B.1 — PROVA DE CONCEITO

> Especificação técnica exata antes da implementação.  
> Data: 16/11/2026 | Status: Aguardando aprovação

---

## 1. ARQUITETURA EXATA

### Fluxo atual (CSR puro)

```
Build: Vite bundela React
  └─ dist/index.html: <div id="root"></div> ← VAZIO

Runtime: Browser
  HTML vazio → JS executa (2000ms) → React cria DOM
  └─ FCP/LCP: ~3.5s
```

### Fluxo novo (SSG + Hydration)

```
Build (npm run build:prerender):
  1. Vite build normal
  2. prerender.mjs executa renderToString(App)
  3. Injeta HTML em dist/index.html
  └─ Resultado: <div id="root"><nav>...</nav>...</div>

Runtime: Browser
  HTML com conteúdo → navegador renderiza (FCP: ~250ms)
  → JS executa em paralelo
  → React.hydrateRoot() reutiliza HTML
  └─ TTI: ~2500ms
```

**Ganho FCP:** 3.5s → 250ms (93% mais rápido).

---

## 2. GERAÇÃO ESTÁTICA vs SSR

### SSG — Nossa abordagem

```
QUANDO: Build time (npm run build:prerender)
ONDE: Sua máquina / CI/CD
OUTPUT: dist/index.html estático pré-renderizado
SERVER: Vercel serve sem executar Node.js
```

**Vantagens:** R$ 0, muito rápido, sem overhead.

### SSR em produção — NÃO fazemos

```
QUANDO: Runtime (cada requisição)
ONDE: Servidor Node.js
OUTPUT: HTML dinâmico por usuário
SERVER: Vercel com Node.js executando
```

**Desvantagem:** Mais caro (R$ 20-100/mês), mais lento, desnecessário para site estático.

---

## 3. ARQUIVOS: CRIAR vs MODIFICAR

### Criar

```
scripts/prerender.mjs      ← renderToString + injetar HTML
scripts/entry-server.tsx   ← Entry point para SSR
```

### Modificar

```
index.tsx                  ← createRoot → hydrateRoot
package.json               ← Adicionar build:prerender
```

### SEM MUDANÇA

```
vite.config.ts, index.html, App.tsx, components/*
```
