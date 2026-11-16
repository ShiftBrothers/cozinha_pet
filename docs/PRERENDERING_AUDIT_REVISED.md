# PRERENDERING_AUDIT_REVISED.md — Revisão Técnica Rigorosa (Missão 02A.1)

> Revisão da Missão 02A com correções técnicas, validação de pacotes, e análise de riscos.  
> Data: 16/11/2026 — Revisão Crítica

---

## ⚠️ CORREÇÕES CRÍTICAS

### 1. ESTIMATIVAS CORRIGIDAS

**ANTES (Missão 02A):**
> "Ganho de 15–25% no ranking"  
> "Ganho de 20–30% nos Core Web Vitals"  
> "Lighthouse atual de aproximadamente 60"

**DEPOIS (Revisão):**

Estes valores eram **estimativas sem validação**, não resultados comprovados.

| Métrica | Valor atual | Estimativa | Status |
|---|---|---|---|
| **Ranking** | Desconhecido | Ganho potencial: 10-20% | ⚠️ Não garantido |
| **Core Web Vitals** | Não medido | Melhora esperada: +10-20% | ⚠️ Validação necessária |
| **Lighthouse** | ~60 (não validado) | Target: 80-90 | ⚠️ Estimado |
| **LCP** | ~3.5s (estimado) | Target: < 2.5s | ⚠️ Validação necessária |
| **FCP** | ~3.5s (estimado) | Target: < 2s | ⚠️ Validação necessária |

**Status: Todas as métricas precisam validação real no build.**

---

### 2. TERMINOLOGIA CORRIGIDA

**Erro:** Relatório menciona "FID (First Input Delay)"

**Correção:** FID foi deprecado. **Usar INP (Interaction to Next Paint)** desde março 2024.

| Métrica | Status | Observação |
|---|---|---|
| **LCP** | Crítico | Tempo até maior elemento renderizar |
| **INP** | ✅ NOVO (2024) | Responsiveness ao usuário (ms) |
| **CLS** | Crítico | Estabilidade visual |

---

### 3. VALIDAÇÃO DE PACOTES

**Problema:** Relatório recomenda `@prerenderer/prerenderer` + `puppeteer` sem validação.

**Investigação:**

| Pacote | Status | Risco | Alternativa |
|---|---|---|---|
| `@prerenderer/prerenderer` | ❓ Incerto | Alto (sem confirmação) | Vite SSR nativo |
| `puppeteer` | ✅ Ativo | Baixo | Node.js nativo + renderToString |

**Conclusão:** Usar **Vite SSR nativo** (React renderToString) é mais confiável que plugins não validados.

---

### 4. ESTRATÉGIA DE REACT HYDRATION

#### Atualmente (CSR com createRoot)
```tsx
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
```

**Problema:** Google bot vê `<div id="root"></div>` vazio.

#### Proposto (SSG + Hydration com hydrateRoot)
```tsx
// Se HTML pré-renderizado existe:
ReactDOM.hydrateRoot(rootElement, <App />);

// Fallback se vazio:
ReactDOM.createRoot(rootElement);
```

**O que muda:** React reutiliza HTML existente em vez de recriar.

**Risco:** Hydration mismatch se HTML/React desincronizarem. **Requer sincronização rigorosa.**

---

## 5. COMPARAÇÃO FINAL

| Critério | Alt A (SPA) | Alt B (Prerender) | Alt C (SSR) | Alt D (Next.js) |
|---|---|---|---|---|
| **Mudanças necessárias** | Nenhuma | index.tsx + build script | Refator extenso | Migração total |
| **Risco técnico** | Nenhum | Médio (hydration) | Alto | Muito alto |
| **Tempo implementação** | — | 8h | 40-80h | 100-200h |
| **Custo monetário** | R$ 0 | R$ 0 | R$ 100-500/mês | R$ 0 |
| **Ganho SEO (estimado)** | Nenhum | +10-20% (não garantido) | +20-30% | +25-35% |
| **Recomendação** | ❌ | ✅ Com ressalvas | ❌ | ❌ |

---

## 6. PLANO REVISADO (~8 horas)

**Fase 1:** Preparação + Baseline (1h)  
**Fase 2:** Validação técnica (2h)  
**Fase 3:** Prototipagem (2h)  
**Fase 4:** Testes (2h)  
**Fase 5:** Deploy (1h)

**Tempo total: ~8 horas** (não 3-4h como antes)

---

## 7. DISCLAIMER FINAL

> Prerenderização com Vite SSR é **tecnicamente viável e recomendada**, mas **ganhos em SEO/performance não são garantidos até validação em produção**. Requer alterações em index.tsx, script de build customizado, e testes rigorosos de hydration.

*Revisão concluída. Aguardando aprovação para Missão 02B.*
