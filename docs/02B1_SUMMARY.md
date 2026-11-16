# SUMÁRIO ARQUITETURA 02B.1 — APROVAÇÃO NECESSÁRIA

> Apresentação final antes de implementação.  
> Data: 16/11/2026 | Status: Aguardando aprovação

---

## 1. QUESTÕES RESPONDIDAS

### ❓ Arquitetura exata da solução?

**✅ SSG (Static Site Generation) no build:**

```
npm run build:prerender
  ↓
Vite build normal (CSR)
  ↓
prerender.mjs executa renderToString(App)
  ↓
Injeta HTML em dist/index.html
  ↓
Deploy: Vercel serve arquivo estático (zero overhead)
```

**Resultado:** HTML pré-renderizado uma única vez no build, servido como arquivo estático.

---

### ❓ Diferença: geração estática vs SSR em produção?

| Aspecto | SSG (Nossa solução) | SSR (Não fazemos) |
|---|---|---|
| **Quando** | Build time | Cada request |
| **Onde** | Sua máquina | Servidor Node.js |
| **Custo** | R$ 0 | R$ 20-100/mês |
| **Performance** | Muito rápido (static) | Mais lento (compute) |
| **Conteúdo** | Mesmo para todos | Dinâmico por usuário |
| **Aplicável?** | ✅ Site institucional | ❌ Não (sem dados dinâmicos) |

**Conclusão:** SSG é a escolha certa para CozinhaPet.

---

### ❓ Arquivos criados/modificados?

**Criar:**
```
scripts/entry-server.tsx    (30 linhas) ← Entry point SSR
scripts/prerender.mjs       (80 linhas) ← renderToString + injetar HTML
```

**Modificar:**
```
index.tsx                   (5 linhas) ← createRoot → hydrateRoot
package.json                (1 linha)  ← Adicionar build:prerender
```

**SEM MUDANÇA:**
```
vite.config.ts, index.html, App.tsx, components/*, vercel.json, etc.
```

---

### ❓ Como HTML será preservado durante hidratação?

**Estratégia:**

```
HTML servidor (pré-renderizado):
  <div id="root"><nav>...</nav><h1>...</h1></div>

React.hydrateRoot():
  1. Lê HTML existente
  2. Renderiza App() (cria Virtual DOM)
  3. Compara Virtual DOM com HTML
  4. Se iguais: preserva DOM, adiciona event listeners
  5. Se diferentes: "Hydration mismatch" erro

Resultado: DOM não é recriado, apenas tornado interativo
```

**Fallback:** Se HTML estiver vazio, cai para createRoot (CSR).

---

### ❓ Componentes dependentes do navegador?

**Solução:** Guards determinísticos

```tsx
if (typeof window === 'undefined') {
  return <Placeholder />; // Servidor
}
return <Interactive />; // Cliente
```

**CozinhaPet — análise:**

| Componente | Risco | Sincronização |
|---|---|---|
| Navbar | 🟡 Médio | drawer: fechado (inicial) |
| Calculadora | 🟡 Médio | inputs: vazios (inicial) |
| Vídeo | 🟢 Baixo | iframe renderiza igual |
| Webhook | 🟡 Médio | só funciona cliente |
| Animações | 🟢 Baixo | CSS renderiza igual |

**Sem mudanças necessárias:** Estados iniciais já são determinísticos.

---

### ❓ Como será o rollback?

**Opção A: Reverter código (1 linha)**
```tsx
// index.tsx
const root = ReactDOM.createRoot(rootElement);
root.render(<React.StrictMode><App /></React.StrictMode>);
// Volta para CSR puro
```

**Opção B: Remover pré-renderização**
```json
// package.json
"build": "vite build"  // remove: && node scripts/prerender.mjs
```

**Tempo:** < 5 minutos (git push).

---

## 2. ESTRUTURA 02B.1 (Prova de Conceito)

### Fase 1: Preparação (30 min)
- Criar branch `feature/prerender-poc`
- Backup de index.tsx

### Fase 2: Criar entry-server.tsx (30 min)
- Exporta App renderizável

### Fase 3: Criar prerender.mjs (1h)
- renderToString(App)
- Injetar HTML em dist/index.html

### Fase 4: Modificar index.tsx (30 min)
- createRoot → hydrateRoot

### Fase 5: Modificar package.json (15 min)
- Adicionar build:prerender

### Fase 6: Testar build local (1h)
- npm run build:prerender
- Verificar dist/index.html conteúdo

### Fase 7: Testar hidratação (1h)
- npm run preview
- DevTools: sem "Hydration mismatch"

### Fase 8: Testar funcionalidades (1h)
- Calculadora, Navbar, Vídeo, Links, Webhook, Lighthouse

**Total: ~5 horas**

---

## 3. O QUE SERÁ TESTADO

```
✓ Build gera HTML pré-renderizado
✓ Calculadora funciona (form + webhook)
✓ Navbar funciona (drawer mobile)
✓ Vídeo funciona (sem erro)
✓ Links funcionam (scroll, externos)
✓ Animações executam
✓ DevTools sem "Hydration mismatch"
✓ Lighthouse FCP melhora (target < 2.5s)
```

---

## 4. O QUE NÃO SERÁ FEITO EM 02B.1

```
✗ Deploy Vercel
✗ Monitoração em produção
✗ Search Console
✗ Integração CI/CD
✗ Nenhuma mudança em main
```

---

## 5. PRÓXIMAS FASES

### 02B.1 — Prova de conceito (branch isolada)
**Status:** ⏳ Aguardando sua aprovação

### 02B.2 — Integração + Deploy
**Apenas após aprovação de 02B.1**
- Integrar prerender.mjs ao build padrão
- Deploy Vercel
- Monitoração em produção

---

## QUESTÕES PARA VOCÊ

1. **Está claro como o HTML será preservado e tornado interativo?**
2. **Concorda com a divisão em 02B.1 (POC) e 02B.2 (Deploy)?**
3. **Tem preocupações com sincronização de hidratação?**
4. **Quer que eu proceda com 02B.1?**

---

## DOCUMENTAÇÃO ENTREGUE

- `02B1_ARCHITECTURE.md` — Arquitetura (fluxos, arquivos, SSG vs SSR)
- `02B1_HYDRATION_DETAILS.md` — Hidratação (preservação, componentes, rollback)
- `02B1_CHECKLIST.md` — Cronograma e checklist
- `02B1_SUMMARY.md` — Este documento (sumário final)

**Total: 4 documentos de planejamento detalhado**

---

**Aguardando sua aprovação para proceder com implementação.**

*Sem código alterado, sem branch criada, sem implementação até sua confirmação.*
