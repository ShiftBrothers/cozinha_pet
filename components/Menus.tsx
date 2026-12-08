import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ADULT_PLANS, SENIOR_PLANS, type MealPlan } from '../data/cardapios';
import { calculatorHref } from '../config/routes';
import { usePath } from './PathContext';

const MenuCard: React.FC<{ plan: MealPlan; compact: boolean; level: 'h3' | 'h4' }> = ({ plan, compact, level: Title }) => (
  <article className="bg-white rounded-2xl p-6 border border-neutral-200/60 flex flex-col">
    <div className="flex items-center gap-3 mb-3">
      <span className="text-3xl" aria-hidden="true">{plan.emoji}</span>
      <div>
        <Title className="text-lg font-bold text-neutral-900 leading-tight">{plan.name}</Title>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-sageDark">Proteína: {plan.proteinLabel.replace(/^\S+\s/, '')}</p>
      </div>
    </div>
    {!compact && (
      <p className="text-sm text-neutral-500 leading-relaxed">
        <strong className="font-semibold text-neutral-700">Ingredientes:</strong> {plan.ingredients}
      </p>
    )}
  </article>
);

interface MenusProps {
  /** Versão resumida (home): só nomes e proteínas, com link para /cardapios. */
  compact?: boolean;
  /** Esconde o título da seção (quando a página já tem um H1 equivalente). */
  hideHeader?: boolean;
}

export const Menus: React.FC<MenusProps> = ({ compact = false, hideHeader = false }) => {
  const path = usePath();
  // Sem o H2 da seção, as linhas viram H2 e os cardápios H3.
  const LineTitle = hideHeader ? 'h2' : 'h3';
  const cardLevel = hideHeader ? 'h3' : 'h4';
  return (
  <section id="cardapios" className={`${hideHeader ? 'pt-4 pb-16 md:pb-24' : 'py-20 md:py-28'} bg-brand-cream scroll-mt-20`}>
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      {!hideHeader && (
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-neutral-900 mb-4 leading-tight">
          Cardápios de <span className="italic text-brand-red">comida natural</span> para cachorro
        </h2>
        <p className="text-neutral-500 text-base md:text-lg max-w-2xl mx-auto">
          Receitas com ingredientes 100% grau humano e sem conservantes artificiais, validadas por médicas veterinárias. Veja exatamente o que vai no pote.
        </p>
      </div>
      )}

      <div className="mb-12">
        <LineTitle className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2 text-center">Linha Adulto</LineTitle>
        <p className="text-sm text-neutral-500 text-center mb-8">Para cães de 1 a 7 anos.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADULT_PLANS.map((plan) => <MenuCard key={plan.id} plan={plan} compact={compact} level={cardLevel} />)}
        </div>
      </div>

      <div>
        <LineTitle className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2 text-center">Linha Sênior</LineTitle>
        <p className="text-sm text-neutral-500 text-center mb-8">Para cães idosos, a partir de 7 anos.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {SENIOR_PLANS.map((plan) => <MenuCard key={plan.id} plan={plan} compact={compact} level={cardLevel} />)}
        </div>
      </div>

      {compact && (
        <div className="text-center mt-10">
          <a href="/cardapios" className="inline-flex items-center gap-2 bg-brand-blue text-white px-8 py-4 rounded-full font-bold hover:bg-brand-blueDark transition-all shadow-lg active:scale-95 text-sm md:text-base">
            Ver os ingredientes de cada cardápio
            <ArrowRight size={18} />
          </a>
        </div>
      )}

      <p className="text-center text-sm text-neutral-500 mt-10 max-w-2xl mx-auto">
        Filhotes e cães com alergias ou restrições recebem um cardápio personalizado. Use a{' '}
        <a href={calculatorHref(path)} className="text-brand-blue font-semibold underline underline-offset-2">calculadora</a>{' '}
        ou fale com uma das <a href="/#parceiros" className="text-brand-blue font-semibold underline underline-offset-2">veterinárias parceiras</a>.
      </p>
    </div>
  </section>
  );
};
