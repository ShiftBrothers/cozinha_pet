import React from 'react';

export const NotFoundPage: React.FC = () => (
  <section className="bg-brand-cream pt-32 md:pt-40 pb-20 px-4 text-center">
    <p className="text-sm font-semibold uppercase tracking-widest text-brand-sageDark mb-4">Erro 404</p>
    <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-neutral-900 mb-5">Página não encontrada</h1>
    <p className="text-neutral-600 text-lg mb-10 max-w-xl mx-auto">
      O endereço que você acessou não existe ou mudou. Veja as páginas principais:
    </p>
    <ul className="flex flex-wrap justify-center gap-3">
      {[
        ['/', 'Início'],
        ['/cardapios', 'Cardápios'],
        ['/calculadora', 'Calculadora de porções'],
        ['/como-funciona', 'Como funciona'],
        ['/perguntas-frequentes', 'Perguntas frequentes'],
      ].map(([href, label]) => (
        <li key={href}>
          <a href={href} className="inline-block bg-white border border-neutral-200 px-5 py-3 rounded-full font-semibold text-brand-blue hover:border-brand-blue">
            {label}
          </a>
        </li>
      ))}
    </ul>
  </section>
);
