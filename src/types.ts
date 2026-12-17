export type SkillCategory =
  | 'Alfabetização'
  | 'Cognição'
  | 'Linguagem'
  | 'Coordenação motora'
  | 'Sócio emocional'
  | 'Ciências'
  | 'Rotinas para Autistas';

export type FilterOption = 'Todos os Produtos' | SkillCategory;

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Alfabetização',
  'Cognição',
  'Linguagem',
  'Coordenação motora',
  'Sócio emocional',
  'Ciências',
  'Rotinas para Autistas',
];

export const FILTER_OPTIONS: FilterOption[] = [
  'Todos os Produtos',
  ...SKILL_CATEGORIES,
];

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
