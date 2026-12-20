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

const CATEGORY_COLOR_TAG: Record<string, { text: string; bg: string; border: string }> = {
  'Alfabetização': { text: 'text-[#FFB36B]', bg: 'bg-[#FFF6EE]', border: 'border-[#FFB36B]/30' },
  'Autismo / TEA': { text: 'text-[#80D4FF]', bg: 'bg-[#F0FAFF]', border: 'border-[#80D4FF]/30' },
  'Rotina Visual': { text: 'text-[#E5BF20]', bg: 'bg-[#FFFDEB]', border: 'border-[#FFE066]/40' },
  'Coordenação Motora': { text: 'text-[#48CDB0]', bg: 'bg-[#F0FCF9]', border: 'border-[#8CE9D4]/40' },
  'Pareamento': { text: 'text-[#B285FF]', bg: 'bg-[#F8F3FF]', border: 'border-[#C299FF]/40' },
  'Cores e Formas': { text: 'text-[#FF85B3]', bg: 'bg-[#FFF0F6]', border: 'border-[#FF85B3]/30' },
  'Vida Diária (AVDs)': { text: 'text-[#48CDB0]', bg: 'bg-[#F0FCF9]', border: 'border-[#8CE9D4]/40' },
  'Inglês Lúdico': { text: 'text-[#80D4FF]', bg: 'bg-[#F0FAFF]', border: 'border-[#80D4FF]/30' },
  'Materiais em PDF': { text: 'text-[#FFB36B]', bg: 'bg-[#FFF6EE]', border: 'border-[#FFB36B]/30' },
};

export function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const pixPrice = getPixPrice(product.price);
  const whatsappUrl = buildSingleProductWhatsAppUrl(product);

  const categoryStyle = CATEGORY_COLOR_TAG[product.category] || {
    text: 'text-[#FF85B3]',
    bg: 'bg-[#FFF0F6]',
    border: 'border-[#FF85B3]/30',
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border-2 border-[#FFB36B]/20 rounded-3xl overflow-hidden shadow-[0_4px_16px_rgba(255,133,179,0.06)] hover:shadow-[0_10px_28px_rgba(255,133,179,0.15)] hover:-translate-y-1 transition-all duration-200">
      {/* Foto grande em destaque */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        aria-label={`Ver detalhes de ${product.name}`}
        className="block w-full aspect-[4/3] overflow-hidden text-left cursor-pointer bg-[#FFF9F5] relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF85B3]"
      >
        <ProductVisual
          name={product.name}
          category={product.category}
          imageUrl={product.imageUrl}
          illustrationKey={product.illustrationKey}
        />

        {product.allowPersonalization && (
          <span className="absolute top-3 right-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-['Fredoka'] font-bold bg-[#FFFFFF]/95 text-[#FF85B3] border border-[#FF85B3]/30 shadow-2xs backdrop-blur-xs">
            ✨ Personalizável
          </span>
        )}
      </button>

      {/* Conteúdo do Card */}
      <div className="flex-1 flex flex-col p-4 sm:p-5">
        {/* Categoria com cor pastel Candy Colors */}
        <span
          className={`inline-block w-fit px-2.5 py-0.5 rounded-full text-[10px] font-['Fredoka'] font-bold tracking-wider uppercase border ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}
        >
          {product.category}
        </span>

        {/* Título do produto com fonte Fredoka arredondada */}
        <h3 className="mt-2 font-['Fredoka'] text-base sm:text-lg font-bold text-[#3E2F26] leading-snug line-clamp-2">
          {product.name}
        </h3>

        {/* Descrição curta */}
        <p className="mt-1.5 text-xs sm:text-sm text-[#7A685D] leading-relaxed line-clamp-2 font-['Nunito']">
          {product.description}
        </p>

        {/* Área de Preço */}
        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-[#FFB36B]/20">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-['Fredoka'] text-xl sm:text-2xl font-bold text-[#FF85B3] tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="text-xs font-['Fredoka'] font-bold text-[#48CDB0]">
                no Pix (5% OFF)
              </span>
            </div>

            <p className="mt-0.5 text-xs text-[#7A685D] tabular-nums font-['Nunito']">
              Valor integral: <strong className="text-[#3E2F26]">{formatBRL(product.price)}</strong>
              {product.price > 100
                ? ' · ou 2x no Pix (50%+50%)'
                : ' · ou Link de Pagamento'}
            </p>
          </div>

          {/* Botões de Ação */}
          <div className="mt-4 flex flex-col gap-2">
            {/* Botão Direto Pedir no WhatsApp em Verde Oficial #25D366 */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir ${product.name} no WhatsApp`}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold active:scale-[0.99] transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366] shrink-0" />
              <span>💬 Pedir no WhatsApp</span>
            </a>

            {/* Linha secundária de ações: Detalhes e Carrinho */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onViewDetails(product)}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-[#80D4FF]/40 bg-[#F0FAFF] text-[#3E2F26] text-xs font-['Fredoka'] font-semibold hover:bg-white hover:border-[#80D4FF] hover:text-[#0099E6] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#80D4FF]" />
                <span>Ver Detalhes</span>
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-['Fredoka'] font-semibold transition-colors cursor-pointer ${
                  justAdded
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-[#FF85B3]/40 bg-[#FFF0F6] text-[#3E2F26] hover:bg-white hover:border-[#FF85B3] hover:text-[#FF85B3]'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#FF85B3]" />
                <span>{justAdded ? '✓ Adicionado' : '+ Carrinho'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
