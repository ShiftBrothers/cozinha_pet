import React from 'react';
import { ADULT_PLANS, SENIOR_PLANS, type MealPlan } from '../data/cardapios';

const MenuCard: React.FC<{ plan: MealPlan }> = ({ plan }) => (
  <article className="bg-white rounded-2xl p-6 border border-neutral-200/60 flex flex-col">
    <div className="flex items-center gap-3 mb-3">
      <span className="text-3xl" aria-hidden="true">{plan.emoji}</span>
      <div>
        <h4 className="text-lg font-bold text-neutral-900 leading-tight">{plan.name}</h4>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-sageDark">Proteína: {plan.proteinLabel.replace(/^\S+\s/, '')}</p>
      </div>
    </div>
    <p className="text-sm text-neutral-500 leading-relaxed">
      <strong className="font-semibold text-neutral-700">Ingredientes:</strong> {plan.ingredients}
    </p>
  </article>
);

export const Menus: React.FC = () => (
  <section id="cardapios" className="py-20 md:py-28 bg-brand-cream scroll-mt-20">
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-neutral-900 mb-4 leading-tight">
          Cardápios de <span className="italic text-brand-red">comida natural</span> para cachorro
        </h2>
        <p className="text-neutral-500 text-base md:text-lg max-w-2xl mx-auto">
          Receitas com ingredientes 100% grau humano e sem conservantes artificiais, validadas por médicas veterinárias. Veja exatamente o que vai no pote.
        </p>
      </div>

      <div className="mb-12">
        <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2 text-center">Linha Adulto</h3>
        <p className="text-sm text-neutral-500 text-center mb-8">Para cães de 1 a 7 anos.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADULT_PLANS.map((plan) => <MenuCard key={plan.id} plan={plan} />)}
        </div>
      </div>

      <div>
        <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2 text-center">Linha Sênior</h3>
        <p className="text-sm text-neutral-500 text-center mb-8">Para cães idosos, a partir de 7 anos.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {SENIOR_PLANS.map((plan) => <MenuCard key={plan.id} plan={plan} />)}
        </div>
      </div>

      <p className="text-center text-sm text-neutral-500 mt-10 max-w-2xl mx-auto">
        Filhotes e cães com alergias ou restrições recebem um cardápio personalizado. Use a{' '}
        <a href="#calculadora" className="text-brand-blue font-semibold underline underline-offset-2">calculadora</a>{' '}
        ou fale com uma das <a href="#parceiros" className="text-brand-blue font-semibold underline underline-offset-2">veterinárias parceiras</a>.
      </p>
    </div>
  </section>
);
