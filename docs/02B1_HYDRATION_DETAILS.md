# HIDRATAÇÃO E PRESERVAÇÃO DO HTML

> Como o HTML será preservado e tornará interativo.

---

## 4. PRESERVAÇÃO DO HTML DURANTE HIDRATAÇÃO

### Estratégia: reutilizar, não destruir

**Antes (createRoot — atual):**
```tsx
ReactDOM.createRoot(rootElement).render(<App />);
// React CRIA novo DOM a partir de zero
```

**Depois (hydrateRoot — proposto):**
```tsx
const isPrerendered = rootElement.innerHTML.trim().length > 0;

if (isPrerendered) {
  // HTML já existe (pré-renderizado)
  ReactDOM.hydrateRoot(rootElement, <App />);
} else {
  // HTML vazio (fallback para CSR)
  ReactDOM.createRoot(rootElement).render(<App />);
}
```

### Processo de hidratação React

```
1. HTML do servidor carregado:
   <div id="root"><nav>...</nav><h1>...</h1></div>

2. React no cliente:
   a) Lê HTML existente
   b) Renderiza App() (cria Virtual DOM em memória)
   c) Compara Virtual DOM com HTML real
   
3. Resultado:
   ✅ Se iguais: React preserva DOM, apenas adiciona event listeners
   ❌ Se diferentes: "Hydration mismatch" erro em console

4. Interatividade adicionada:
   - Event listeners (onClick, onChange, onSubmit)
   - State inicializado (useState)
   - Effects executados (useEffect)
```

**Resultado:** HTML não é recriado, apenas tornado interativo.

---

## 5. COMPONENTES DEPENDENTES DO NAVEGADOR

### Problema: Node.js vs Browser

**Em renderToString (servidor Node.js):**
- ❌ `window` indefinido
- ❌ `document` indefinido
- ❌ `localStorage` indefinido
- ❌ `navigator` indefinido

**Em hydrateRoot (navegador):**
- ✅ Tudo disponível

### Solução: Guards determinísticos

**Padrão 1: Conditional rendering**
```tsx
export default function Video() {
  if (typeof window === 'undefined') {
    return <div className="video-placeholder">Vídeo</div>;
  }
  return <iframe src="..." />;
}
```

**Padrão 2: useEffect (cliente apenas)**
```tsx
export default function Animated() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // Só executa no cliente
  }, []);

  return mounted ? <AnimatedDiv /> : null;
}
```

### CozinhaPet — análise de componentes

| Componente | APIs necessárias | Risco | Sincronização |
|---|---|---|---|
| **Navbar** | useState (drawer) | 🟡 Médio | Estado inicial: closed |
| **Calculadora** | useState, fetch | 🟡 Médio | Estado inicial: vazio |
| **Vídeo** | iframe | 🟢 Baixo | Renderiza igual em ambos |
| **Webhook** | fetch | 🟡 Médio | Só funciona no cliente |
| **Animações** | CSS | 🟢 Baixo | Renderiza igual em ambos |
| **GTM** | window.dataLayer | 🟠 Alto | Guard necessário |

### Sem mudanças necessárias em componentes

Estados iniciais já são determinísticos:

```tsx
// Calculadora — segura para servidor
const [weight, setWeight] = useState('');    // Sempre ''
const [result, setResult] = useState(null);  // Sempre null

// HTML servidor:
// <input value="" />
// (sem result div)

// React cliente hidrata com:
// weight = ''
// result = null
// ✅ MATCH!
```

---

## 6. PLANO DE ROLLBACK

### Cenário 1: Falha durante 02B.1 (branch isolada)

```
1. Trabalhar em branch: feature/prerender-poc
2. Se quebrar: git checkout main
3. Branch é descartada
4. Sem impacto em produção
```

### Cenário 2: Falha em produção (após 02B.2)

**Opção A: Reverter código (1 linha)**

```tsx
// index.tsx — mudar de volta para createRoot
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(<React.StrictMode><App /></React.StrictMode>);
```

**Resultado:** Site volta para CSR puro, sem pré-renderização.

**Opção B: Remover pré-renderização do build**

```json
// package.json
{
  "scripts": {
    "build": "vite build"  // remove: && node scripts/prerender.mjs
  }
}
```

**Resultado:** dist/index.html fica vazio, hydrateRoot detecta e fallback para createRoot.

**Tempo total de rollback:** < 5 minutos (git push).

---

## 7. ESTRUTURA 02B.1

### Arquivos a criar

```
scripts/entry-server.tsx
└─ Exporta App sem ReactDOM
└─ Importável por renderToString

scripts/prerender.mjs
└─ Lê environment vars (GEMINI_API_KEY)
└─ Importa App compilado
└─ renderToString(App)
└─ Injeta em dist/index.html
└─ Salva resultado
```

### Arquivos a modificar

```
index.tsx
├─ Detecta HTML pré-renderizado
├─ hydrateRoot se existe
└─ createRoot se vazio (fallback)

package.json
└─ Adiciona: "build:prerender": "vite build && node scripts/prerender.mjs"
```

### Testes a executar

```
✓ npm run build:prerender completa sem erros
✓ dist/index.html tem conteúdo renderizado
✓ npm run preview funciona
✓ Calculadora envia dados
✓ Navbar abre/fecha
✓ Vídeo reproduz
✓ Webhook recebe requests
✓ DevTools Console sem "Hydration mismatch"
✓ Lighthouse FCP melhora
```

### NÃO será feito

```
✗ Deploy Vercel
✗ Monitoração em produção
✗ Search Console
✗ Integração CI/CD
✗ Mudanças em outros arquivos
```
