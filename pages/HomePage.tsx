import React from 'react';
import { Hero } from '../components/Hero';
import { SocialProof } from '../components/SocialProof';
import { HowItWorks } from '../components/HowItWorks';
import { NutritionalCalculator } from '../components/NutritionalCalculator';
import { Menus } from '../components/Menus';
import { PricingComparison } from '../components/PricingComparison';
import { Testimonials } from '../components/Testimonials';
import { KnowledgePills } from '../components/KnowledgePills';
import { FAQ } from '../components/FAQ';
import { useKitSelection } from '../components/useKitSelection';

export const HomePage: React.FC = () => {
  const { degustationKit, selectKit, clearKit } = useKitSelection();
  return (
    <>
      <Hero />
      <SocialProof />
      <HowItWorks />
      <NutritionalCalculator degustationKit={degustationKit} clearDegustationKit={clearKit} />
      <Menus compact />
      <PricingComparison onSelectKit={selectKit} />
      <Testimonials />
      <KnowledgePills />
      <FAQ limit={3} />
    </>
  );
};
