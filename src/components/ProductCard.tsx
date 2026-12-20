import { useState } from 'react';
import { Eye, MessageCircle, ShoppingBag } from 'lucide-react';
import type { Product } from '../types.ts';
import {
  buildSingleProductWhatsAppUrl,
  formatBRL,
  getPixPrice,
} from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const pixPrice = getPixPrice(product.price);
  const whatsappUrl = buildSingleProductWhatsAppUrl(product);

  const handleAddToCart = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#EADFD3] rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(62,47,38,0.04)] hover:shadow-[0_8px_24px_rgba(62,47,38,0.08)] hover:-translate-y-1 transition-all duration-200">
      {/* Foto grande em destaque */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        aria-label={`Ver detalhes de ${product.name}`}
        className="block w-full aspect-[4/3] overflow-hidden text-left cursor-pointer bg-[#FBF8F3] relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C57B57]"
      >
        <ProductVisual
          name={product.name}
          category={product.category}
          imageUrl={product.imageUrl}
          illustrationKey={product.illustrationKey}
        />

        {product.allowPersonalization && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FFFFFF]/90 text-[#C57B57] border border-[#EADFD3] shadow-2xs backdrop-blur-xs">
            Personalizável
          </span>
        )}
      </button>

      {/* Conteúdo do Card */}
      <div className="flex-1 flex flex-col p-4 sm:p-5">
        {/* Categoria em texto sutil */}
        <p className="text-[11px] font-extrabold tracking-wider uppercase text-[#B88E4A]">
          {product.category}
        </p>

        {/* Título do produto */}
        <h3 className="mt-1 text-base sm:text-lg font-bold text-[#3E2F26] leading-snug line-clamp-2">
          {product.name}
        </h3>

        {/* Descrição curta */}
        <p className="mt-2 text-xs sm:text-sm text-[#7A685D] leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Área de Preço */}
        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-[#EADFD3]">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-xl sm:text-2xl font-black text-[#C57B57] tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="text-xs font-bold text-[#B88E4A]">
                no Pix à vista (5% OFF)
              </span>
            </div>

            <p className="mt-0.5 text-xs text-[#7A685D] tabular-nums">
              Valor integral: <strong className="text-[#3E2F26]">{formatBRL(product.price)}</strong>
              {product.price > 100
                ? ' · ou 2x no Pix (50%+50%)'
                : ' · ou Link de Pagamento'}
            </p>
          </div>

          {/* Botões de Ação */}
          <div className="mt-4 flex flex-col gap-2">
            {/* Botão Direto Encomendar no WhatsApp (Terracota Queimado) */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Encomendar ${product.name} no WhatsApp`}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#C57B57] text-white text-xs sm:text-sm font-extrabold hover:bg-[#AC623F] active:scale-[0.99] transition-all shadow-[0_2px_8px_rgba(197,123,87,0.25)] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>💬 Encomendar no WhatsApp</span>
            </a>

            {/* Linha secundária de ações: Detalhes e Carrinho */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onViewDetails(product)}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border border-[#EADFD3] bg-[#FBF8F3] text-[#3E2F26] text-xs font-bold hover:bg-white hover:border-[#C57B57] hover:text-[#C57B57] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Ver Detalhes</span>
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  justAdded
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                    : 'border-[#EADFD3] bg-[#FBF8F3] text-[#3E2F26] hover:bg-white hover:border-[#B88E4A] hover:text-[#B88E4A]'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{justAdded ? '✓ Adicionado' : '+ Carrinho'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
