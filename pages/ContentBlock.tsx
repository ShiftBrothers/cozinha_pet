import React from 'react';

// Bloco de texto das páginas internas (H2 + parágrafos).
export const ContentBlock: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="py-8 md:py-10 border-b border-neutral-200 last:border-0">
    <h2 className="text-2xl md:text-3xl font-serif text-neutral-900 mb-4 leading-tight">{title}</h2>
    <div className="space-y-4 text-neutral-600 text-base md:text-lg leading-relaxed [&_a]:text-brand-blue [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2">
      {children}
    </div>
  </section>
);
