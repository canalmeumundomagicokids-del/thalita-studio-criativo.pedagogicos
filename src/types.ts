export type StoreCategory =
  | 'Alfabetização'
  | 'Autismo / TEA'
  | 'Rotina Visual'
  | 'Coordenação Motora'
  | 'Pareamento'
  | 'Cores e Formas'
  | 'Vida Diária (AVDs)'
  | 'Inglês Lúdico'
  | 'Materiais em PDF'
  | 'Linguagem'
  | 'Cognição'
  | 'Coordenação motora'
  | 'Sócio emocional'
  | 'Ciências'
  | 'Rotinas para Autistas';

export type SkillCategory = StoreCategory;

export type CategoryFilter =
  | 'TODOS'
  | 'ALFABETIZAÇÃO'
  | 'AUTISMO / TEA'
  | 'ROTINA VISUAL'
  | 'COORDENAÇÃO MOTORA'
  | 'PAREAMENTO'
  | 'CORES E FORMAS'
  | 'VIDA DIÁRIA (AVDs)'
  | 'INGLÊS LÚDICO'
  | 'MATERIAIS EM PDF';

export type FilterOption = CategoryFilter | 'Todos os Produtos';

export const OFFICIAL_CATEGORIES: StoreCategory[] = [
  'Alfabetização',
  'Autismo / TEA',
  'Rotina Visual',
  'Coordenação Motora',
  'Pareamento',
  'Cores e Formas',
  'Vida Diária (AVDs)',
  'Inglês Lúdico',
  'Materiais em PDF',
];

export const CATEGORY_FILTERS: CategoryFilter[] = [
  'TODOS',
  'ALFABETIZAÇÃO',
  'AUTISMO / TEA',
  'ROTINA VISUAL',
  'COORDENAÇÃO MOTORA',
  'PAREAMENTO',
  'CORES E FORMAS',
  'VIDA DIÁRIA (AVDs)',
  'INGLÊS LÚDICO',
  'MATERIAIS EM PDF',
];

export const SKILL_CATEGORIES: StoreCategory[] = OFFICIAL_CATEGORIES;
export const FILTER_OPTIONS: FilterOption[] = CATEGORY_FILTERS;

export type IllustrationKey =
  | 'comunicacao_alternativa'
  | 'aprendendo_nome'
  | 'numeros_quantidades'
  | 'estimulo_fala'
  | 'escrevendo_letras'
  | 'tracados_labirintos'
  | 'baralho_expressoes'
  | 'animais_fazenda'
  | 'estacoes_clima'
  | 'opostos_ilustrado'
  | 'fichario_pecs';

export interface Product {
  id: string;
  name: string;
  category: SkillCategory;
  price: number;
  description: string;
  pedagogicalObjective: string;
  finishDetails: string;
  allowPersonalization: boolean;
  imageUrl?: string;
  illustrationKey?: IllustrationKey;
}

export interface CartItem {
  cartItemId: string;
  product: Product;
  quantity: number;
  childName?: string;
}

export type PaymentMethod = 'pix' | 'split50' | 'card_link';
export type DeliveryOption = 'correios' | 'retirada';
