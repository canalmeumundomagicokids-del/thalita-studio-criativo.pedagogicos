import { useState } from 'react';
import {
  Check,
  MessageCircle,
  Package,
  Plus,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import type { Product } from '../types.ts';
import {
  buildSingleProductWhatsAppUrl,
  formatBRL,
  getPixPrice,
} from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, childName?: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [childName, setChildName] = useState('');
  const [added, setAdded] = useState(false);

  const pixPrice = getPixPrice(product.price);
  const halfPrice = Math.round((product.price / 2) * 100) / 100;
  const whatsappUrl = buildSingleProductWhatsAppUrl(product);

  const handleAdd = () => {
    onAddToCart(product, childName.trim() || undefined);
    setAdded(true);
    window.setTimeout(() => {
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] rounded-t-3xl sm:rounded-3xl shadow-2xl border-2 border-[#FFB36B]/25"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes"
          className="absolute right-3.5 top-3.5 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#FF85B3]/30 text-[#7A685D] flex items-center justify-center hover:text-[#FF85B3] hover:border-[#FF85B3] cursor-pointer transition-colors shadow-2xs"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-[#FFF9F5] overflow-hidden">
          <ProductVisual
            name={product.name}
            category={product.category}
            imageUrl={product.imageUrl}
            illustrationKey={product.illustrationKey}
          />
        </div>

        <div className="p-5 sm:p-7 space-y-4">
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full text-xs font-['Fredoka'] font-bold uppercase tracking-wider bg-[#FFF0F6] text-[#FF85B3] border border-[#FF85B3]/30">
              {product.category}
            </span>
            <h2
              id="modal-product-title"
              className="mt-2 font-['Fredoka'] text-xl sm:text-2xl font-bold text-[#3E2F26] leading-snug"
            >
              {product.name}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#7A685D] leading-relaxed font-['Nunito']">
              {product.description}
            </p>
          </div>

          {/* Destaque de Preço Candy Colors */}
          <div className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#FFB36B]/30 space-y-1">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="font-['Fredoka'] text-2xl font-bold text-[#FF85B3] tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="font-['Fredoka'] text-xs font-bold text-[#48CDB0]">
                no Pix à vista (5% OFF)
              </span>
            </div>
            <p className="text-xs text-[#7A685D] tabular-nums font-['Nunito']">
              Valor integral: <strong className="text-[#3E2F26]">{formatBRL(product.price)}</strong>
              {product.price > 100
                ? ` · ou Pix em 2x de ${formatBRL(halfPrice)} (50% entrada + 50% entrega)`
                : ' · ou Link de Pagamento no cartão'}
            </p>
          </div>

          {/* Benefícios Pedagógicos */}
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-[#FFF0F6] border border-[#FF85B3]/30 flex items-center justify-center text-[#FF85B3] shrink-0 mt-0.5">
                <Target className="w-4 h-4 stroke-[2.2]" />
              </span>
              <div>
                <h3 className="font-['Fredoka'] font-bold text-[#3E2F26]">Objetivo Pedagógico</h3>
                <p className="mt-0.5 text-[#7A685D] leading-relaxed font-['Nunito']">
                  {product.pedagogicalObjective}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-[#F0FCF9] border border-[#8CE9D4]/40 flex items-center justify-center text-[#48CDB0] shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4 stroke-[2.2]" />
              </span>
              <div>
                <h3 className="font-['Fredoka'] font-bold text-[#3E2F26]">Acabamento e Durabilidade</h3>
                <p className="mt-0.5 text-[#7A685D] leading-relaxed font-['Nunito']">
                  {product.finishDetails}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-[#F0FAFF] border border-[#80D4FF]/40 flex items-center justify-center text-[#80D4FF] shrink-0 mt-0.5">
                <Package className="w-4 h-4 stroke-[2.2]" />
              </span>
              <div>
                <h3 className="font-['Fredoka'] font-bold text-[#3E2F26]">Confecção e Envio</h3>
                <p className="mt-0.5 text-[#7A685D] leading-relaxed font-['Nunito']">
                  Confecção em até 10 dias úteis + Correios para todo o Brasil (ou retirada em São Mateus - SP).
                </p>
              </div>
            </div>
          </div>

          {/* Personalização com Nome */}
          {product.allowPersonalization && (
            <div className="p-4 rounded-2xl bg-[#FFF6EE] border border-[#FFB36B]/30">
              <label
                htmlFor="child-name-input"
                className="flex items-center gap-2 text-xs sm:text-sm font-['Fredoka'] font-bold text-[#3E2F26]"
              >
                <Sparkles className="w-4 h-4 text-[#FFB36B]" />
                <span>Personalizar com o nome da criança (opcional)</span>
              </label>
              <p className="mt-1 text-xs text-[#7A685D] font-['Nunito']">
                Adaptamos o recurso especialmente com o nome da criança para estimular a identidade e o afeto.
              </p>
              <input
                id="child-name-input"
                type="text"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                placeholder="Ex: Lucas, Alice, Davi..."
                maxLength={40}
                className="mt-2 w-full h-10 px-3.5 rounded-xl bg-white border border-[#FFB36B]/40 text-xs sm:text-sm text-[#3E2F26] placeholder:text-[#7A685D]/60 focus:outline-none focus:border-[#FF85B3] focus:ring-2 focus:ring-[#FF85B3]/20 font-['Nunito']"
              />
            </div>
          )}

          {/* Ações do Modal com botão Verde Oficial do WhatsApp #25D366 */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] hover:scale-102"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>💬 Pedir no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-2xl border text-xs sm:text-sm font-['Fredoka'] font-bold transition-all cursor-pointer ${
                added
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-[#FF85B3]/40 bg-[#FFF0F6] text-[#3E2F26] hover:bg-white hover:border-[#FF85B3] hover:text-[#FF85B3]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Adicionado ao Carrinho!</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-[#FF85B3]" />
                  <span>+ Carrinho</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
