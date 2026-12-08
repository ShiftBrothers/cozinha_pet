
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { NutritionalCalculator } from './components/NutritionalCalculator';
import { PricingComparison } from './components/PricingComparison';
import { Testimonials } from './components/Testimonials';
import { KnowledgePills } from './components/KnowledgePills';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { HowItWorks } from './components/HowItWorks';
import { Menus } from './components/Menus';
import { FAQ } from './components/FAQ';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from './config/site';

const App: React.FC = () => {
  const [degustationKit, setDegustationKit] = useState<'kit_degust_150' | 'kit_degust_250' | null>(null);

  const handleSelectKit = (kit: 'kit_degust_150' | 'kit_degust_250') => {
    setDegustationKit(kit);
    // Scroll to calculator section
    const el = document.getElementById('calculadora');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handle direct URL navigation with hash anchors (e.g. /#parceiros)
  useEffect(() => {
    const hash = window.location.hash?.slice(1); // remove the '#'
    if (!hash) return;

    // Small delay to ensure all components are mounted and have their final dimensions
    const timer = setTimeout(() => {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-blue selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <SocialProof />
        <HowItWorks />
        <NutritionalCalculator
          degustationKit={degustationKit}
          clearDegustationKit={() => setDegustationKit(null)}
        />
        <Menus />
        <PricingComparison onSelectKit={handleSelectKit} />
        <Testimonials />
        <KnowledgePills />
        <FAQ />
        
        {/* Final CTA Section */}
        <section className="py-20 md:py-32 bg-neutral-900 text-white px-4 sm:px-6 relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-brand-red/8 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-brand-sage/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="max-w-[1440px] mx-auto text-center relative z-10 px-4">
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif mb-6 leading-tight tracking-tight">
              A saúde dele <span className="italic text-brand-red">não pode</span><br className="hidden sm:block" /> esperar mais um dia.
            </h2>
            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Comida de verdade, preparada com ingredientes grau humano e entregue na sua casa em Curitiba e região. Comece pelo cálculo da porção ideal.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#calculadora" className="bg-brand-red text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-brand-redDark transition-all shadow-2xl hover:shadow-brand-red/30 transform hover:-translate-y-1 active:scale-95 w-full sm:w-auto flex items-center justify-center gap-3 group">
                Começar o Plano de Vitalidade
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="bg-transparent border border-neutral-700 text-white px-12 py-5 rounded-full font-semibold text-lg hover:bg-white/5 transition-all w-full sm:w-auto text-center">
                Tirar dúvidas no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default App;
