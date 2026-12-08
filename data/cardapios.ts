// Cardápios da CozinhaPet. Usados pela calculadora e pela seção "Cardápios".
export interface MealPlan {
  id: string;
  name: string;
  protein: string;
  proteinLabel: string;
  emoji: string;
  ingredients: string;
  allergenKeywords: string[];
}

// ─── Ingredientes completos extraídos da planilha (Página 2) ───────────────
export const ADULT_PLANS: MealPlan[] = [
  {
    id: 'frangolino',
    name: 'Frangolino',
    protein: 'frango',
    proteinLabel: '🐔 Frango',
    emoji: '🐔',
    ingredients: 'Peito de Frango, Fígado de Frango, Arroz integral, Abobrinha, Cenoura, Gengibre, Salsinha, Farelo de Aveia, Sal Rosa do Himalaia, Óleo de Canola e Food Dog Basic.',
    allergenKeywords: [
      'frango', 'ave', 'aves', 'galinha', 'peito de frango', 'fígado de frango',
      'arroz', 'arroz integral', 'abobrinha', 'cenoura', 'gengibre', 'salsinha',
      'farelo de aveia', 'aveia', 'sal rosa', 'óleo de canola', 'canola',
    ],
  },
  {
    id: 'nemo',
    name: 'Procurando Nemo',
    protein: 'peixe',
    proteinLabel: '🐟 Peixe',
    emoji: '🐟',
    ingredients: 'Tilápia, Arroz branco, Batata doce, Couve-Flor, Chuchu, Alecrim, Salsinha, Sal Rosa do Himalaia, Óleo de Canola, Óleo de Girassol e Food Dog Basic.',
    allergenKeywords: [
      'peixe', 'tilapia', 'tilápia', 'pescado', 'frutos do mar',
      'arroz', 'arroz branco', 'batata doce', 'batata', 'couve flor', 'couve-flor', 'couve',
      'chuchu', 'alecrim', 'salsinha', 'sal rosa', 'óleo de canola', 'canola', 'óleo de girassol', 'girassol',
    ],
  },
  {
    id: 'musculo',
    name: 'Mr. Músculo',
    protein: 'boi',
    proteinLabel: '🐂 Boi',
    emoji: '💪',
    ingredients: 'Músculo Bovino, Moela de Frango, Arroz integral, Inhame, Beterraba, Abóbora Moranga, Sal Rosa do Himalaia, Alecrim, Cúrcuma, Óleo de Canola, Óleo de Girassol e Food Dog Basic.',
    allergenKeywords: [
      'boi', 'bovino', 'bovinos', 'carne bovina', 'carne vermelha', 'vaca', 'músculo bovino',
      'moela', 'moela de frango', 'frango',
      'arroz', 'arroz integral', 'inhame', 'beterraba', 'abóbora', 'moranga',
      'alecrim', 'cúrcuma', 'curcuma', 'sal rosa', 'óleo de canola', 'canola', 'óleo de girassol', 'girassol',
    ],
  },
  {
    id: 'baby',
    name: 'Baby o Porquinho',
    protein: 'porco',
    proteinLabel: '🐷 Porco',
    emoji: '🐷',
    ingredients: 'Lombo Suíno, Arroz branco, Batata doce, Chuchu, Brócolis, Tomilho, Manjericão, Sal Rosa do Himalaia, Óleo de Canola, Óleo de Girassol e Food Dog Basic.',
    allergenKeywords: [
      'porco', 'suino', 'suíno', 'carne suína', 'carne suina', 'lombo suíno', 'lombo',
      'arroz', 'arroz branco', 'batata doce', 'batata', 'chuchu', 'brócolis', 'brocolis',
      'tomilho', 'manjericão', 'manjericao', 'sal rosa', 'óleo de canola', 'canola', 'óleo de girassol', 'girassol',
    ],
  },
];

export const SENIOR_PLANS: MealPlan[] = [
  {
    id: 'sr-musculo',
    name: 'Sr. Músculo',
    protein: 'boi',
    proteinLabel: '🐂 Boi',
    emoji: '💪',
    ingredients: 'Músculo bovino, Coração bovino, Lentilha, Batata doce, Beterraba, Couve-flor, Couve manteiga, Óleo de girassol, Óleo de linhaça, Sal rosa do Himalaia, Farelo de aveia, Gengibre, Alecrim desidratado, Food Dog Sênior.',
    allergenKeywords: [
      'boi', 'bovino', 'bovinos', 'carne bovina', 'carne vermelha', 'vaca', 'músculo bovino',
      'coração bovino', 'coracao bovino',
      'lentilha', 'batata doce', 'batata', 'beterraba', 'couve flor', 'couve-flor', 'couve', 'couve manteiga',
      'óleo de girassol', 'girassol', 'óleo de linhaça', 'linhaça', 'linhaca',
      'sal rosa', 'farelo de aveia', 'aveia', 'gengibre', 'alecrim',
    ],
  },
  {
    id: 'sr-frangolino',
    name: 'Sr. Frangolino',
    protein: 'frango',
    proteinLabel: '🐔 Frango',
    emoji: '🐔',
    ingredients: 'Peito de Frango, Fígado de Frango, Quinoa, Inhame, Cenoura, Abobrinha, Brócolis, Salsinha, Cúrcuma, Farelo de Aveia, Sal Rosa do Himalaia, Óleo de Linhaça, Óleo de Girassol e Food Dog Sênior.',
    allergenKeywords: [
      'frango', 'ave', 'aves', 'galinha', 'peito de frango', 'fígado de frango',
      'quinoa', 'inhame', 'cenoura', 'abobrinha', 'brócolis', 'brocolis',
      'salsinha', 'cúrcuma', 'curcuma', 'farelo de aveia', 'aveia',
      'sal rosa', 'óleo de linhaça', 'linhaça', 'linhaca', 'óleo de girassol', 'girassol',
    ],
  },
];
