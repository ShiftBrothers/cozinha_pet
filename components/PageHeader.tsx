import React from 'react';
import { ChevronRight } from 'lucide-react';
import { absoluteUrl, getRoute } from '../config/routes';
import { usePath } from './PathContext';

interface PageHeaderProps {
  title: React.ReactNode;
  intro: React.ReactNode;
}

// Cabeçalho das páginas internas: breadcrumb visível + schema BreadcrumbList + H1.
export const PageHeader: React.FC<PageHeaderProps> = ({ title, intro }) => {
  const path = usePath();
  const route = getRoute(path);
  const crumbs = [
    { name: 'Início', path: '/' },
    ...(route && path !== '/' ? [{ name: route.name, path }] : []),
  ];
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };

  return (
    <header className="bg-brand-cream pt-28 md:pt-36 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <nav aria-label="Você está em" className="mb-6">
          <ol className="inline-flex flex-wrap items-center justify-center gap-1 text-xs md:text-sm text-neutral-500">
            {crumbs.map((c, i) => (
              <li key={c.path} className="inline-flex items-center gap-1">
                {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
                {i < crumbs.length - 1 ? (
                  <a href={c.path} className="hover:text-brand-blue underline-offset-2 hover:underline">{c.name}</a>
                ) : (
                  <span aria-current="page" className="text-neutral-700 font-semibold">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-neutral-900 mb-5 leading-tight tracking-tight">
          {title}
        </h1>
        <div className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">{intro}</div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
    </header>
  );
};
