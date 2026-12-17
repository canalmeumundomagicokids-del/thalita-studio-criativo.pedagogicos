import { useState } from 'react';
import type { Product, SkillCategory } from '../types.ts';
import { formatBRL, getInstallmentValue, getPixPrice } from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

const CATEGORY_TOP_BORDER: Record<SkillCategory, string> = {
  'Alfabetização': 'border-t-amber-400',
  'Cognição': 'border-t-emerald-500',
  'Linguagem': 'border-t-sky-500',
  'Coordenação motora': 'border-t-teal-500',
  'Sócio emocional': 'border-t-rose-400',
  'Ciências': 'border-t-lime-500',
  'Rotinas para Autistas': 'border-t-sky-600',
};

const CATEGORY_TEXT_COLOR: Record<SkillCategory, string> = {
  'Alfabetização': 'text-amber-700',
  'Cognição': 'text-emerald-700',
  'Linguagem': 'text-sky-700',
  'Coordenação motora': 'text-teal-700',
  'Sócio emocional': 'text-rose-700',
  'Ciências': 'text-green-700',
  'Rotinas para Autistas': 'text-sky-800',
};

const CATEGORY_ICON: Record<SkillCategory, string> = {
  'Alfabetização': '📚',
  'Cognição': '🧠',
  'Linguagem': '🗣️',
  'Coordenação motora': '✋',
  'Sócio emocional': '💖',
  'Ciências': '🌱',
  'Rotinas para Autistas': '🧩',
};

function getDidacticHint(product: Product): string {
  switch (product.category) {
    case 'Rotinas para Autistas':
      return '2 a 10 anos • Material plastificado com velcro';
    case 'Alfabetização':
      return product.allowPersonalization
        ? '4 a 8 anos • Personalizável com velcro'
        : '5 a 9 anos • Jogo lúdico plastificado';
    case 'Cognição':
      return '3 a 8 anos • Fichas táteis plastificadas';
    case 'Linguagem':
      return '2 a 8 anos • Apoio fonoaudiológico e escolar';
    case 'Coordenação motora':
      return '3 a 8 anos • Reutilizável apague e escreva';
    case 'Sócio emocional':
      return '3 a 10 anos • Cards resistentes de regulação';
    case 'Ciências':
      return '3 a 8 anos • Pareamento visual com velcro';
  }
}

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const pixPrice = getPixPrice(product.price);
  const installment3x = getInstallmentValue(product.price, 3);

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      className={`group flex flex-col bg-white border border-slate-200/90 border-t-4 ${CATEGORY_TOP_BORDER[product.category]} rounded-2xl overflow-hidden shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
    >
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        aria-label={`Ver detalhes de ${product.name}`}
        className="block w-full aspect-[4/3] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <ProductVisual
          name={product.name}
          category={product.category}
          imageUrl={product.imageUrl}
          illustrationKey={product.illustrationKey}
        />
      </button>

      <div className="flex-1 flex flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-wide ${CATEGORY_TEXT_COLOR[product.category]}`}
          >
            <span aria-hidden="true">{CATEGORY_ICON[product.category]}</span>
            <span>{product.category}</span>
          </span>
          {product.allowPersonalization && (
            <span className="text-[11px] font-semibold text-slate-500">
              Personalizável
            </span>
          )}
        </div>

        <h3 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
          {product.description}
        </p>

        <p className="mt-2.5 text-xs font-medium text-sky-900 bg-sky-50/75 border border-sky-100 rounded-lg px-2.5 py-1.5 leading-snug">
          🎯 Ideal para: {getDidacticHint(product)}
        </p>

        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-xl font-extrabold text-emerald-700 tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="text-xs font-bold text-emerald-700">
                no Pix (5% OFF)
              </span>
            </div>
            <p className="mt-0.5 text-xs sm:text-[13px] text-slate-600 tabular-nums">
              ou <span className="font-semibold text-slate-800">{formatBRL(product.price)}</span> no cartão · até 3x de{' '}
              <span className="font-semibold text-slate-800">{formatBRL(installment3x)}</span> sem juros
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84335] focus-visible:ring-offset-1 ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#C84335] text-white hover:bg-[#B4382B] shadow-xs'
              }`}
            >
              <span>
                {justAdded ? '✓ Adicionado ao Carrinho!' : '🛒 Adicionar ao Carrinho'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 bg-slate-50/70 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-sky-50 hover:border-sky-200 hover:text-sky-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span>👁️ Ver Detalhes Pedagógicos</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
