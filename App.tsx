import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { FinalCTA } from './components/FinalCTA';
import { PathProvider } from './components/PathContext';
import { HomePage } from './pages/HomePage';
import { ComoFuncionaPage } from './pages/ComoFuncionaPage';
import { CardapiosPage } from './pages/CardapiosPage';
import { CalculadoraPage } from './pages/CalculadoraPage';
import { FaqPage } from './pages/FaqPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Cada caminho tem um HTML próprio gerado no build (scripts/prerender.mjs).
// Os títulos e descrições de cada página ficam em config/routes.ts.
const PAGES: Record<string, React.FC> = {
  '/': HomePage,
  '/como-funciona': ComoFuncionaPage,
  '/cardapios': CardapiosPage,
  '/calculadora': CalculadoraPage,
  '/perguntas-frequentes': FaqPage,
};

const App: React.FC<{ path: string }> = ({ path }) => {
  const Page = PAGES[path] ?? NotFoundPage;

  // Rola até a seção quando a URL tem âncora (ex.: /#parceiros)
  useEffect(() => {
    const hash = window.location.hash?.slice(1);
    if (!hash) return;
    const timer = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <PathProvider path={path}>
      <div className="min-h-screen flex flex-col font-sans selection:bg-brand-blue selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <Page />
          <FinalCTA />
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </PathProvider>
  );
};

export default App;
