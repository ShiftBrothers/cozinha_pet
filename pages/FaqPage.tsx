import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { FAQ } from '../components/FAQ';

export const FaqPage: React.FC = () => (
  <>
    <PageHeader
      title={<>Perguntas frequentes sobre <span className="italic text-brand-red">alimentação natural</span> para cães</>}
      intro={
        <>
          Preço, quantidade por dia, cardápios, alergias, transição da ração e entrega. Não encontrou sua dúvida?{' '}
          <a href="/calculadora" className="text-brand-blue font-semibold underline underline-offset-2">Faça o cálculo da porção</a>{' '}
          ou fale com a gente pelo WhatsApp.
        </>
      }
    />
    <FAQ hideHeader />
  </>
);
