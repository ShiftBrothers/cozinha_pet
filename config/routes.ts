// Páginas do site. Cada rota vira um HTML pré-renderizado no build
// (scripts/prerender.mjs), com title, description e canonical próprios,
// e entra automaticamente no sitemap.xml.
import { SITE_URL } from './site';

export interface RouteMeta {
  path: string;
  /** Nome curto, usado no breadcrumb e no menu. */
  name: string;
  /** <title>: até ~60 caracteres. */
  title: string;
  /** Meta description: até ~155 caracteres. */
  description: string;
  changefreq: 'weekly' | 'monthly';
  priority: number;
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    name: 'Início',
    title: 'Alimentação Natural para Cães em Curitiba | CozinhaPet',
    description:
      'Comida natural para cães em Curitiba e região: ingredientes grau humano, cardápios validados por veterinárias e entrega em casa. Peça o kit degustação!',
    changefreq: 'weekly',
    priority: 1.0,
  },
  {
    path: '/como-funciona',
    name: 'Como funciona',
    title: 'Como Funciona a Alimentação Natural para Cães | CozinhaPet',
    description:
      'Passo a passo da alimentação natural da CozinhaPet: cálculo da porção, cardápio indicado, preparo com ingredientes grau humano e entrega em Curitiba.',
    changefreq: 'monthly',
    priority: 0.8,
  },
  {
    path: '/cardapios',
    name: 'Cardápios',
    title: 'Cardápios de Comida Natural para Cachorro | CozinhaPet',
    description:
      'Conheça os cardápios de comida natural para cachorro da CozinhaPet: Linha Adulto e Sênior, ingredientes de cada receita e kit degustação a partir de R$ 40.',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/calculadora',
    name: 'Calculadora de porções',
    title: 'Quantidade de Comida Natural para Cachorro: Calculadora',
    description:
      'Descubra quanto de comida natural seu cachorro deve comer por dia. Informe peso, idade e atividade e veja a porção em gramas, as calorias e o cardápio.',
    changefreq: 'monthly',
    priority: 0.9,
  },
  {
    path: '/perguntas-frequentes',
    name: 'Perguntas frequentes',
    title: 'Perguntas Frequentes sobre Alimentação Natural | CozinhaPet',
    description:
      'Dúvidas sobre alimentação natural para cães: preço, quantidade por dia, cardápios, alergias, transição da ração e entrega em Curitiba e região.',
    changefreq: 'monthly',
    priority: 0.7,
  },
];

export const NOT_FOUND: RouteMeta = {
  path: '/404',
  name: 'Página não encontrada',
  title: 'Página não encontrada | CozinhaPet',
  description: 'A página que você procurou não existe. Conheça a alimentação natural para cães da CozinhaPet.',
  changefreq: 'monthly',
  priority: 0,
};

export const getRoute = (path: string): RouteMeta | undefined => ROUTES.find((r) => r.path === path);

export const absoluteUrl = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

/** Normaliza o caminho da URL: remove barra final, "index" e ".html". */
export function normalizePath(pathname: string): string {
  let p = pathname.replace(/\/index(\.html)?$/, '/').replace(/\.html$/, '');
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p || '/';
}

/** Páginas que exibem a calculadora (os links internos só rolam a tela). */
const PAGES_WITH_CALCULATOR = ['/', '/cardapios', '/calculadora'];

export const calculatorHref = (path: string) =>
  PAGES_WITH_CALCULATOR.includes(path) ? '#calculadora' : '/calculadora';
