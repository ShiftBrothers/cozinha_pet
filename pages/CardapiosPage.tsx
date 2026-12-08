import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { Menus } from '../components/Menus';
import { PricingComparison } from '../components/PricingComparison';
import { NutritionalCalculator } from '../components/NutritionalCalculator';
import { useKitSelection } from '../components/useKitSelection';

export const CardapiosPage: React.FC = () => {
  const { degustationKit, selectKit, clearKit } = useKitSelection();
  return (
    <>
      <PageHeader
        title={<>Cardápios de <span className="italic text-brand-red">comida natural</span> para cachorro</>}
        intro="Receitas com ingredientes 100% grau humano e sem conservantes artificiais, validadas por médicas veterinárias. Veja exatamente o que vai em cada pote."
      />
      <Menus hideHeader />
      <PricingComparison onSelectKit={selectKit} />
      <NutritionalCalculator degustationKit={degustationKit} clearDegustationKit={clearKit} />
    </>
  );
};
