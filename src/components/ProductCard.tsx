import { useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';
import type { Product, SkillCategory } from '../types.ts';
import { formatBRL, getInstallmentValue, getPixPrice } from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

const CATEGORY_TEXT_COLOR: Record<SkillCategory, string> = {
  'Rotinas para Autistas': 'text-sky-700',
  'Alfabetização': 'text-amber-700',
  'Cognição': 'text-emerald-700',
  'Linguagem': 'text-sky-800',
  'Coordenação motora': 'text-teal-700',
  'Sócio emocional': 'text-rose-700',
  'Ciências': 'text-emerald-800',
};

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
    <article className="group flex flex-col bg-white border border-slate-200/90 rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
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
          <span className={`text-xs font-semibold tracking-wide ${CATEGORY_TEXT_COLOR[product.category]}`}>
            {product.category}
          </span>
          {product.allowPersonalization && (
            <span className="text-[11px] font-medium text-slate-500">
              Personalizável
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-xl font-extrabold text-emerald-700 tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="text-xs font-semibold text-emerald-700">
                no Pix (5% OFF)
              </span>
            </div>
            <p className="mt-0.5 text-xs sm:text-[13px] text-slate-600 tabular-nums">
              ou <span className="font-semibold text-slate-800">{formatBRL(product.price)}</span> no cartão · até 3x de{' '}
              <span className="font-semibold text-slate-800">{formatBRL(installment3x)}</span> sem juros
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84335] focus-visible:ring-offset-1 ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#C84335] text-white hover:bg-[#B4382B]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Adicionado</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 shrink-0" />
                  <span>Adicionar ao Carrinho</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Eye className="w-4 h-4 shrink-0 text-sky-600" />
              <span>Ver Detalhes</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
