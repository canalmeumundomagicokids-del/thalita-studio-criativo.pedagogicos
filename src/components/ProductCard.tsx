import { useState } from 'react';
import { Eye, MessageCircle, ShoppingBag } from 'lucide-react';
import type { Product } from '../types.ts';
import {
  buildSingleProductWhatsAppUrl,
  formatBRL,
  getPixPrice,
} from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';
import { PinterestIcon } from './PinterestButton.tsx';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

const CATEGORY_COLOR_TAG: Record<string, { text: string; bg: string; border: string }> = {
  'Alfabetização': { text: 'text-[#FF8C00]', bg: 'bg-[#FFF6EE]', border: 'border-[#FFB36B]/30' },
  'Autismo / TEA': { text: 'text-[#0099E6]', bg: 'bg-[#F0FAFF]', border: 'border-[#80D4FF]/30' },
  'Rotina Visual': { text: 'text-[#D4AF37]', bg: 'bg-[#FFFDEB]', border: 'border-[#FFE066]/40' },
  'Coordenação Motora': { text: 'text-[#00B4D8]', bg: 'bg-[#F0FCF9]', border: 'border-[#8CE9D4]/40' },
  'Pareamento': { text: 'text-[#9B5DE5]', bg: 'bg-[#F8F3FF]', border: 'border-[#C299FF]/40' },
  'Cores e Formas': { text: 'text-[#FF6B9D]', bg: 'bg-[#FFF0F6]', border: 'border-[#FF85B3]/30' },
  'Vida Diária (AVDs)': { text: 'text-[#00B4D8]', bg: 'bg-[#F0FCF9]', border: 'border-[#8CE9D4]/40' },
  'Inglês Lúdico': { text: 'text-[#0099E6]', bg: 'bg-[#F0FAFF]', border: 'border-[#80D4FF]/30' },
  'Materiais em PDF': { text: 'text-[#FF8C00]', bg: 'bg-[#FFF6EE]', border: 'border-[#FFB36B]/30' },
};

export function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const pixPrice = getPixPrice(product.price);
  const whatsappUrl = buildSingleProductWhatsAppUrl(product);

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const rawImage = product.imageUrl || '';
  const mediaUrl =
    rawImage.startsWith('/') && typeof window !== 'undefined'
      ? `${window.location.origin}${rawImage}`
      : rawImage;
  const pinterestSaveUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
    pageUrl
  )}&media=${encodeURIComponent(mediaUrl)}&description=${encodeURIComponent(
    `${product.name} - Thalita Studio Criativo • Materiais Pedagógicos`
  )}`;

  const categoryStyle = CATEGORY_COLOR_TAG[product.category] || {
    text: 'text-[#FF6B9D]',
    bg: 'bg-[#FFF0F6]',
    border: 'border-[#FF85B3]/30',
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border-2 border-[#FFB36B]/20 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_2px_10px_rgba(255,133,179,0.05)] hover:shadow-[0_8px_24px_rgba(255,133,179,0.12)] hover:-translate-y-0.5 transition-all duration-200">
      {/* Foto quadrada aspect-square compacta no mobile */}
      <div className="relative w-full aspect-square overflow-hidden bg-[#FFF9F5]">
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          aria-label={`Ver detalhes de ${product.name}`}
          className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF85B3]"
        >
          <ProductVisual
            name={product.name}
            category={product.category}
            imageUrl={product.imageUrl}
            illustrationKey={product.illustrationKey}
          />
        </button>

        {product.allowPersonalization && (
          <span className="pointer-events-none absolute top-2 left-2 inline-flex items-center px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-['Fredoka'] font-bold bg-[#FFFFFF]/95 text-[#FF6B9D] border border-[#FF85B3]/30 shadow-2xs backdrop-blur-xs">
            ✨ Personalizável
          </span>
        )}

        <a
          href={pinterestSaveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          title={`Salvar ${product.name} no Pinterest`}
          aria-label={`Salvar ${product.name} no Pinterest`}
          className="absolute top-2 right-2 z-10 inline-flex items-center gap-1 bg-[#E60023] hover:bg-[#C8001E] text-white rounded-full px-[10px] py-[4px] font-bold text-[11px] leading-none shadow-sm transition-transform hover:scale-105 whitespace-nowrap"
        >
          <PinterestIcon className="w-3 h-3 shrink-0" />
          <span>Salvar</span>
        </a>
      </div>

      {/* Conteúdo do Card compacto */}
      <div className="flex-1 flex flex-col p-3 sm:p-4">
        <span
          className={`inline-block w-fit px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-['Fredoka'] font-bold tracking-wider uppercase border ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}
        >
          {product.category}
        </span>

        {/* Título curto em até 2 linhas */}
        <h3 className="mt-1.5 font-['Fredoka'] text-xs sm:text-sm font-bold text-[#3E2F26] leading-snug line-clamp-2">
          {product.name}
        </h3>

        {/* Área de Preço */}
        <div className="mt-auto pt-3">
          <div className="pt-2.5 border-t border-[#FFB36B]/20">
            <div className="flex items-baseline gap-1 flex-wrap">
              <span className="font-['Fredoka'] text-base sm:text-lg font-bold text-[#FF6B9D] tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="text-[10px] font-['Fredoka'] font-bold text-[#00B4D8]">
                Pix (5% OFF)
              </span>
            </div>

            <p className="mt-0.5 text-[10px] sm:text-xs text-[#7A685D] tabular-nums font-['Nunito']">
              Integral: <strong className="text-[#3E2F26]">{formatBRL(product.price)}</strong>
            </p>
          </div>

          {/* Botões compactos */}
          <div className="mt-3 flex flex-col gap-1.5">
            {/* Botão Pedir no WhatsApp Verde Oficial #25D366 */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir ${product.name} no WhatsApp`}
              className="w-full inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[42px] px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[11px] sm:text-xs font-['Fredoka'] font-bold active:scale-[0.99] transition-all shadow-[0_2px_8px_rgba(37,211,102,0.25)] cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white text-[#25D366] shrink-0" />
              <span>Pedir no WhatsApp</span>
            </a>

            {/* Ações secundárias compactas */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => onViewDetails(product)}
                className="w-full inline-flex items-center justify-center gap-1 min-h-[32px] px-2 py-1 rounded-lg border border-[#80D4FF]/40 bg-[#F0FAFF] text-[#3E2F26] text-[10px] sm:text-xs font-['Fredoka'] font-semibold hover:bg-white hover:text-[#0099E6] cursor-pointer"
              >
                <Eye className="w-3 h-3 text-[#80D4FF]" />
                <span>Detalhes</span>
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full inline-flex items-center justify-center gap-1 min-h-[32px] px-2 py-1 rounded-lg border text-[10px] sm:text-xs font-['Fredoka'] font-semibold transition-colors cursor-pointer ${
                  justAdded
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-[#FF85B3]/40 bg-[#FFF0F6] text-[#3E2F26] hover:bg-white hover:text-[#FF6B9D]'
                }`}
              >
                <ShoppingBag className="w-3 h-3 text-[#FF6B9D]" />
                <span>{justAdded ? '✓' : '+ Carrinho'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
