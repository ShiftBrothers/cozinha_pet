# CRONOGRAMA E CHECKLIST MISSÃO 02B.1

> Plano de execução e validação da prova de conceito.

---

## CRONOGRAMA DETALHADO (~5 horas)

### Fase 1: Preparação (30 min)

- [ ] Criar branch `feature/prerender-poc`
- [ ] Documentar estado atual (npm run build output)
- [ ] Verificar se GEMINI_API_KEY está em .env
- [ ] Backup de index.tsx (para rollback rápido)

**Bloqueador:** Nenhum

---

### Fase 2: Criar entry-server.tsx (30 min)

**Arquivo:** `scripts/entry-server.tsx`

Conteúdo base:
```tsx
import App from '../App';
export default App;
```

**Objetivo:** Exportar App sem ReactDOM (renderizável por renderToString)

**Validação:**
- [ ] Arquivo criado sem erros de sintaxe
- [ ] Importa App corretamente

---

### Fase 3: Criar prerender.mjs (1 hora)

**Arquivo:** `scripts/prerender.mjs`

Responsabilidades:
1. Verificar se dist/ existe
2. Ler environment vars
3. Importar App compilado (Vite SSR)
4. Executar renderToString(App)
5. Injetar HTML em dist/index.html
6. Salvar resultado

**Validação:**
- [ ] Script executa sem erros
- [ ] dist/index.html é modificado
- [ ] Conteúdo esperado presente (grep "Cada refeição")

---

### Fase 4: Modificar index.tsx (30 min)

**Arquivo:** `index.tsx`

Mudança:
```tsx
// De:
const root = ReactDOM.createRoot(rootElement);
root.render(<React.StrictMode><App /></React.StrictMode>);

// Para:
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

**Validação:**
- [ ] Arquivo compila sem erros TypeScript
- [ ] npm run build completa

---

### Fase 5: Modificar package.json (15 min)

**Arquivo:** `package.json`

Adicionar script:
```json
"build:prerender": "vite build && node scripts/prerender.mjs"
```

**Validação:**
- [ ] JSON syntax válida
- [ ] Script aparece em `npm run`

---

### Fase 6: Testar build local (1 hora)

```bash
npm run build:prerender
```

**Verificações:**
- [ ] Build completa sem erros
- [ ] dist/index.html gerado
- [ ] dist/index.html tem conteúdo (não vazio)
- [ ] grep "Cada refeição" dist/index.html → match
- [ ] grep "<h1" dist/index.html → match
- [ ] Tamanho > 100 linhas (wc -l dist/index.html)

**Falha esperada:** Erros em renderToString / imports Vite SSR (normal, corrigir iterativamente)

---

### Fase 7: Testar hidratação (1 hora)

```bash
npm run preview
# Abrir browser: http://localhost:4173
```

**DevTools Console (F12):**
- [ ] Nenhum erro "Hydration mismatch"
- [ ] Nenhum erro de import/compilação
- [ ] Logs normais (sem warnings de performance)

**Indicadores de sucesso:**
```
[React] Hydrating pre-rendered HTML
```

**Indicadores de falha:**
```
Hydration mismatch on <div id="root">
Cannot read property of undefined
```

---

### Fase 8: Testar funcionalidades (1 hora)

Em browser (npm run preview):

| Funcionalidade | Ação | Esperado | ✓ |
|---|---|---|---|
| **Página carrega** | GET localhost:4173 | Conteúdo renderizado | |
| **Calculadora** | Input peso + submit | Form envia para webhook | |
| **Navbar mobile** | Toggle em <768px | Drawer abre/fecha | |
| **Links scroll** | Click "#calculadora" | Scroll para seção | |
| **Vídeo** | Visualizar embed | Reproduz sem erro | |
| **Animações** | Scroll página | Animações executam | |
| **Links externos** | Click Instagram | Abre em aba nova | |
| **Lighthouse** | PageSpeed Insights | FCP < 2.5s | |

---

## CHECKLIST FINAL 02B.1

### ✅ Deve estar completo

```
[ ] Branch feature/prerender-poc criada
[ ] entry-server.tsx criado e funcional
[ ] prerender.mjs criado e funcional
[ ] index.tsx modificado com hydrateRoot
[ ] package.json com build:prerender
[ ] npm run build:prerender executa com sucesso
[ ] dist/index.html tem conteúdo renderizado
[ ] npm run preview funciona sem erros
[ ] Sem "Hydration mismatch" no console
[ ] Calculadora funciona
[ ] Navbar funciona
[ ] Vídeo funciona
[ ] Links funcionam
[ ] Lighthouse FCP melhora
```

### ❌ Deve estar intacto

```
[ ] vite.config.ts sem mudança
[ ] App.tsx sem mudança
[ ] components/* sem mudança
[ ] index.html sem mudança (template preservado)
[ ] Nenhum arquivo em node_modules modificado
[ ] .env preservado
```

### 🚫 NÃO fazer

```
[ ] NÃO fazer merge em main ainda
[ ] NÃO fazer deploy Vercel
[ ] NÃO fazer commit em main
[ ] NÃO modificar CI/CD
[ ] NÃO instalar dependências novas
```

---

## RESULTADO ESPERADO 02B.1

### Se ✅ (sucesso)

Prosseguir para **Missão 02B.2** (integração + deploy)

```
Aprovação para:
- Integrar prerender.mjs ao build padrão
- Deploy Vercel (branch → produção)
- Monitoração em produção
```

### Se ❌ (falha)

**Opção 1:** Corrigir em branch, re-testar

```
Identificar causa
├─ Hydration mismatch? → Sincronizar estado
├─ Build falha? → Debug renderToString
├─ Funcionalidade quebrada? → Guard APIs
└─ Performance não melhorou? → Investigar bundle
```

**Opção 2:** Rollback imediato

```
git checkout main
Branch descartada
Sem impacto em produção
```

---

## PRÓXIMOS PASSOS

1. **Você aprova esta arquitetura?**
2. Sim → Autorizar Missão 02B.1
3. Não → Identificar pontos a revisar
4. Após 02B.1 → Decisão para 02B.2

**Não implemento nada sem sua aprovação.**
