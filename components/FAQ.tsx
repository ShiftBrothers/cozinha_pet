import React from 'react';
import { ChevronDown } from 'lucide-react';
import { ADULT_PLANS, SENIOR_PLANS } from '../data/cardapios';
import { PHONE_DISPLAY } from '../config/site';

const adultNames = ADULT_PLANS.map((p) => `${p.name} (${p.protein})`).join(', ');
const seniorNames = SENIOR_PLANS.map((p) => `${p.name} (${p.protein})`).join(' e ');

// Respostas em texto puro: são usadas tanto na página quanto no schema FAQPage.
// Revise com a veterinária responsável antes de alterar respostas sobre saúde.
export const faqs: { q: string; a: string }[] = [
  {
    q: 'O que é alimentação natural para cães?',
    a: 'É a alimentação feita com ingredientes frescos, como carnes, legumes, verduras e cereais, cozidos e balanceados, no lugar da ração seca. Na CozinhaPet, os cardápios usam ingredientes 100% grau humano, não têm conservantes artificiais e são validados por médicas veterinárias.',
  },
  {
    q: 'Quanto custa a alimentação natural da CozinhaPet?',
    a: 'O Kit Degustação custa R$ 40,00 (4 porções de 150 g, para cães de pequeno porte) ou R$ 60,00 (4 porções de 250 g, para cães de médio e grande porte). O valor do plano contínuo depende da porção diária do seu cão: faça o cálculo na calculadora do site.',
  },
  {
    q: 'Quanto de comida natural meu cachorro deve comer por dia?',
    a: 'A quantidade depende do peso, da idade, do nível de atividade e de o cão ser castrado ou não. A calculadora da CozinhaPet estima a porção diária em gramas e as calorias a partir desses dados. Para cães com condições de saúde específicas, a orientação de uma veterinária é indispensável.',
  },
  {
    q: 'Quais cardápios vocês oferecem?',
    a: `Na Linha Adulto: ${adultNames}. Na Linha Sênior, para cães a partir de 7 anos: ${seniorNames}. Filhotes recebem um cardápio 100% personalizado.`,
  },
  {
    q: 'Meu cão tem alergia ou restrição alimentar. Ele pode comer?',
    a: 'Sim. Na calculadora você informa os ingredientes que o seu cão não pode comer e vê apenas os cardápios compatíveis. Se nenhum cardápio pronto atender, uma das nossas veterinárias parceiras pode montar um cardápio exclusivo.',
  },
  {
    q: 'Como fazer a transição da ração para a comida natural?',
    a: 'A troca deve ser gradual: misture a comida natural à ração e aumente a proporção aos poucos, ao longo de alguns dias, observando a aceitação e as fezes do cão. As veterinárias parceiras da CozinhaPet podem orientar o ritmo ideal para o seu pet.',
  },
  {
    q: 'Vocês entregam na minha região?',
    a: `Entregamos em toda Curitiba e na Região Metropolitana. Prazos e frete são combinados pelo WhatsApp ${PHONE_DISPLAY}.`,
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

interface FAQProps {
  /** Mostra só as primeiras N perguntas, com link para a página completa. */
  limit?: number;
  /** Esconde o título da seção (quando a página já tem um H1 equivalente). */
  hideHeader?: boolean;
}

export const FAQ: React.FC<FAQProps> = ({ limit, hideHeader = false }) => {
  const items = limit ? faqs.slice(0, limit) : faqs;
  // O schema FAQPage fica só na página que mostra todas as perguntas.
  const withSchema = !limit;
  const Question = hideHeader ? 'h2' : 'h3';
  return (
  <section id="perguntas-frequentes" className={`${hideHeader ? 'pt-4 pb-16 md:pb-24' : 'py-20 md:py-28'} bg-white scroll-mt-20`}>
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      {!hideHeader && (
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-neutral-900 mb-4 leading-tight">
          Perguntas frequentes sobre <span className="italic text-brand-red">comida natural</span> para cães
        </h2>
      </div>
      )}

      <div className="divide-y divide-neutral-200 border-y border-neutral-200">
        {items.map(({ q, a }) => (
          <details key={q} className="group py-5">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <Question className="text-base md:text-lg font-bold text-neutral-900">{q}</Question>
              <ChevronDown size={20} className="shrink-0 text-neutral-400 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-3 text-sm md:text-base text-neutral-600 leading-relaxed">{a}</p>
          </details>
        ))}
      </div>

      {limit && (
        <div className="text-center mt-10">
          <a href="/perguntas-frequentes" className="text-brand-blue font-semibold underline underline-offset-4 hover:text-brand-blueDark">
            Ver todas as perguntas frequentes
          </a>
        </div>
      )}
    </div>
    {withSchema && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
    )}
  </section>
  );
};
