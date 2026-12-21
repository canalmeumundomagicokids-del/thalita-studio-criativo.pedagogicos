import type { Product } from '../types.ts';
import { formatBRL, getPixPrice } from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';

interface InfiniteMarqueeProductsBarProps {
  products: Product[];
  onViewDetails: (product: Product) => void;
}

export function InfiniteMarqueeProductsBar({
  products,
  onViewDetails,
}: InfiniteMarqueeProductsBarProps) {
  if (products.length === 0) return null;

  // Duplicamos os produtos para criar um loop contínuo perfeito (marquee)
  const marqueeItems = [...products, ...products];

  return (
    <div className="w-full bg-gradient-to-r from-[#FFF0F6] via-[#FFF9F5] to-[#F0FAFF] border-y border-[#FFB36B]/25 py-3 sm:py-4 overflow-hidden relative shadow-2xs">
      <div className="flex items-center gap-2 px-4 mb-2 max-w-7xl mx-auto">
        <span className="text-xs" aria-hidden="true">✨</span>
        <span className="font-['Fredoka'] text-xs font-bold text-[#FF6B9D] uppercase tracking-wider">
          Destaques em Tempo Real do Ateliê
        </span>
      </div>

      <div className="relative w-full overflow-hidden flex whitespace-nowrap group">
        <div className="flex gap-4 animate-[marquee_35s_linear_infinite] group-hover:[animation-play-state:paused]">
          {marqueeItems.map((product, index) => {
            const pixPrice = getPixPrice(product.price);
            return (
              <button
                key={`${product.id}-${index}`}
                type="button"
                onClick={() => onViewDetails(product)}
                className="w-40 sm:w-48 bg-white border-2 border-[#FFB36B]/20 rounded-2xl p-2.5 shadow-2xs shrink-0 text-left cursor-pointer hover:border-[#FF6B9D] hover:scale-102 transition-all flex flex-col"
              >
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#FFF9F5] mb-2">
                  <ProductVisual
                    name={product.name}
                    category={product.category}
                    imageUrl={product.imageUrl}
                    illustrationKey={product.illustrationKey}
                  />
                </div>
                <h3 className="font-['Fredoka'] text-xs font-bold text-[#3E2F26] truncate">
                  {product.name}
                </h3>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-['Fredoka'] text-xs font-bold text-[#FF6B9D] tabular-nums">
                    {formatBRL(pixPrice)}
                  </span>
                  <span className="text-[10px] text-[#7A685D] line-through tabular-nums">
                    {formatBRL(product.price)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
