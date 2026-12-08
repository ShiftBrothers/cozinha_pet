import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { HowItWorks } from '../components/HowItWorks';
import { faqs } from '../components/FAQ';
import { ADULT_PLANS, SENIOR_PLANS } from '../data/cardapios';
import { ContentBlock } from './ContentBlock';

const answer = (q: string) => faqs.find((f) => f.q === q)?.a ?? '';
const proteinName = (label: string) => label.replace(/^\S+\s/, '').toLowerCase();

export const ComoFuncionaPage: React.FC = () => (
  <>
    <PageHeader
      title={<>Como funciona a <span className="italic text-brand-red">alimentação natural</span> para cães</>}
      intro="Do cálculo da porção à entrega em Curitiba: veja como a CozinhaPet monta, prepara e entrega as refeições naturais do seu cão."
    />
    <HowItWorks hideHeader />

    <div className="bg-white px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <ContentBlock title="O que vai em cada refeição">
          <p>
            Todos os cardápios são preparados com ingredientes 100% grau humano e não levam conservantes artificiais. A Linha
            Adulto tem {ADULT_PLANS.length} receitas, uma para cada proteína:{' '}
            {ADULT_PLANS.map((p) => `${p.name} (${proteinName(p.proteinLabel)})`).join(', ')}. A Linha Sênior, para cães a
            partir de 7 anos, tem {SENIOR_PLANS.map((p) => p.name).join(' e ')}.
          </p>
          <p>
            Veja a lista completa de ingredientes de cada receita na página de <a href="/cardapios">cardápios</a>.
          </p>
        </ContentBlock>

        <ContentBlock title="Quem valida os cardápios">
          <p>
            Os cardápios contam com a validação técnica de médicas veterinárias com atuação em nutrição clínica, como a
            Dra. Daniela Facanali (CRMV-SP 35.845) e a Dra. Carol Cattani (CRMV-PR 11.458). Filhotes e cães com alergias ou
            condições clínicas podem receber um cardápio personalizado.{' '}
            <a href="/#parceiros">Conheça as veterinárias parceiras</a>.
          </p>
        </ContentBlock>

        <ContentBlock title="Quanto o seu cão deve comer">
          <p>{answer('Quanto de comida natural meu cachorro deve comer por dia?')}</p>
          <p>
            <a href="/calculadora">Calcule a porção diária do seu cão</a>.
          </p>
        </ContentBlock>

        <ContentBlock title="Transição da ração para a comida natural">
          <p>{answer('Como fazer a transição da ração para a comida natural?')}</p>
        </ContentBlock>

        <ContentBlock title="Entrega em Curitiba e região">
          <p>{answer('Vocês entregam na minha região?')}</p>
        </ContentBlock>

        <ContentBlock title="Como começar">
          <p>
            O jeito mais simples de começar é pelo <a href="/cardapios#kit-degustacao">kit degustação</a>: 4 porções, uma de
            cada receita da Linha Adulto, por R$ 40,00 (porções de 150 g) ou R$ 60,00 (porções de 250 g). Ainda tem dúvidas?
            Veja as <a href="/perguntas-frequentes">perguntas frequentes</a>.
          </p>
        </ContentBlock>
      </div>
    </div>
  </>
);
