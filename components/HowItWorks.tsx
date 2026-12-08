import React from 'react';
import { Calculator, ClipboardList, ChefHat, Truck, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Calculator,
    title: 'Conte sobre o seu cão',
    text: 'Na calculadora, informe peso, idade, nível de atividade, castração e possíveis alergias. Leva menos de 1 minuto.',
  },
  {
    icon: ClipboardList,
    title: 'Receba o plano alimentar',
    text: 'Você vê a porção diária, as calorias e o cardápio indicado. Filhotes e casos especiais recebem um cardápio personalizado, com apoio de veterinárias parceiras.',
  },
  {
    icon: ChefHat,
    title: 'Preparamos as refeições',
    text: 'Comida natural feita com ingredientes 100% grau humano, sem conservantes artificiais, em cardápios validados por médicas veterinárias.',
  },
  {
    icon: Truck,
    title: 'Entregamos na sua casa',
    text: 'Entrega em toda Curitiba e Região Metropolitana. Prazos e frete são combinados pelo WhatsApp.',
  },
];

export const HowItWorks: React.FC = () => (
  <section id="como-funciona" className="py-20 md:py-28 bg-brand-cream scroll-mt-20">
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-neutral-900 mb-4 leading-tight">
          Como funciona a <span className="italic text-brand-red">alimentação natural</span> da CozinhaPet
        </h2>
        <p className="text-neutral-500 text-base md:text-lg max-w-2xl mx-auto">
          Do cálculo da porção à entrega em Curitiba: um passo a passo simples para trocar a ração por comida de verdade.
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="bg-white rounded-2xl p-6 md:p-8 border border-neutral-200/60 flex flex-col">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold text-sm">{i + 1}</span>
              <step.icon size={22} className="text-brand-sage" aria-hidden="true" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-neutral-900 mb-2 leading-snug">{step.title}</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="text-center mt-10 md:mt-12">
        <a href="#calculadora" className="inline-flex items-center gap-2 bg-brand-red text-white px-8 py-4 rounded-full font-bold hover:bg-brand-redDark transition-all shadow-lg active:scale-95 text-sm md:text-base">
          Calcular a porção do meu cão
          <ArrowRight size={18} />
        </a>
      </div>
    </div>
  </section>
);
