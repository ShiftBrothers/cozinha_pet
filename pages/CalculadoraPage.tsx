import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { NutritionalCalculator } from '../components/NutritionalCalculator';
import { ContentBlock } from './ContentBlock';

export const CalculadoraPage: React.FC = () => (
  <>
    <PageHeader
      title={<>Quanto de <span className="italic text-brand-red">comida natural</span> seu cachorro deve comer?</>}
      intro="Informe peso, idade e nível de atividade e veja, em menos de 1 minuto, a porção diária em gramas, as calorias e o cardápio indicado para o seu cão."
    />
    <NutritionalCalculator hideHeader />

    <div className="bg-brand-cream px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <ContentBlock title="Como a porção é calculada">
          <p>
            A quantidade diária de comida natural é calculada como um percentual do peso do cão. Esse percentual muda
            conforme a fase da vida (filhote, adulto ou sênior), o nível de atividade (de sedentário a muito ativo), o porte
            e a castração.
          </p>
          <p>
            Com esses dados, a calculadora mostra a porção em gramas por dia, as calorias diárias e quantos quilos de comida
            o seu cão consome por mês, além do cardápio indicado. Ela também filtra os cardápios pelos ingredientes que o seu
            cão não pode comer.
          </p>
        </ContentBlock>

        <ContentBlock title="Quando procurar uma veterinária">
          <p>
            O resultado é uma estimativa. Filhotes, cães com alergias, doenças renais, obesidade, diabetes ou outras
            condições clínicas precisam de um plano individual. Nesses casos, fale com uma das{' '}
            <a href="/#parceiros">veterinárias parceiras</a>.
          </p>
        </ContentBlock>

        <ContentBlock title="Próximos passos">
          <p>
            Conheça os <a href="/cardapios">cardápios e seus ingredientes</a>, entenda{' '}
            <a href="/como-funciona">como funciona a alimentação natural</a> ou veja as{' '}
            <a href="/perguntas-frequentes">perguntas frequentes</a>.
          </p>
        </ContentBlock>
      </div>
    </div>
  </>
);
