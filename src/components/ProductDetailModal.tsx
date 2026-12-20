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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] rounded-t-3xl sm:rounded-2xl shadow-2xl border border-[#EADFD3]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes"
          className="absolute right-3.5 top-3.5 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#EADFD3] text-[#7A685D] flex items-center justify-center hover:text-[#C57B57] hover:border-[#C57B57] cursor-pointer transition-colors shadow-2xs"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-[#FBF8F3] overflow-hidden">
          <ProductVisual
            name={product.name}
            category={product.category}
            imageUrl={product.imageUrl}
            illustrationKey={product.illustrationKey}
          />
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#B88E4A]">
              {product.category}
            </p>
            <h2
              id="modal-product-title"
              className="mt-1 text-xl sm:text-2xl font-bold text-[#3E2F26] leading-snug"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#7A685D] leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Destaque de Preço Oficial */}
          <div className="p-4 rounded-xl bg-[#FBF8F3] border border-[#EADFD3] space-y-1">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl font-black text-[#C57B57] tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="text-xs font-bold text-[#B88E4A]">
                no Pix à vista (5% OFF)
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#7A685D] tabular-nums">
              Valor integral: <strong className="text-[#3E2F26]">{formatBRL(product.price)}</strong>
              {product.price > 100
                ? ` · ou Pix em 2x de ${formatBRL(halfPrice)} (50% entrada + 50% entrega)`
                : ' · ou Link de Pagamento no cartão'}
            </p>
          </div>

          {/* Benefícios Pedagógicos */}
          <div className="space-y-3.5 text-sm">
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-[#FBF8F3] border border-[#EADFD3] flex items-center justify-center text-[#C57B57] shrink-0 mt-0.5">
                <Target className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-bold text-[#3E2F26]">Objetivo Pedagógico</h3>
                <p className="mt-0.5 text-[#7A685D] leading-relaxed">
                  {product.pedagogicalObjective}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-[#FBF8F3] border border-[#EADFD3] flex items-center justify-center text-[#B88E4A] shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-bold text-[#3E2F26]">Acabamento e Durabilidade</h3>
                <p className="mt-0.5 text-[#7A685D] leading-relaxed">
                  {product.finishDetails}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-[#FBF8F3] border border-[#EADFD3] flex items-center justify-center text-[#C57B57] shrink-0 mt-0.5">
                <Package className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-bold text-[#3E2F26]">Confecção e Envio</h3>
                <p className="mt-0.5 text-[#7A685D] leading-relaxed">
                  Confecção em até 10 dias úteis + Correios para todo o Brasil (ou retirada em São Mateus - SP).
                </p>
              </div>
            </div>
          </div>

          {/* Personalização com Nome */}
          {product.allowPersonalization && (
            <div className="p-4 rounded-xl bg-[#F6EDE4]/60 border border-[#EADFD3]">
              <label
                htmlFor="child-name-input"
                className="flex items-center gap-2 text-sm font-bold text-[#3E2F26]"
              >
                <Sparkles className="w-4 h-4 text-[#C57B57]" />
                <span>Personalizar com o nome da criança (opcional)</span>
              </label>
              <p className="mt-1 text-xs text-[#7A685D]">
                Adaptamos o recurso especialmente com o nome da criança para estimular a identidade e o afeto.
              </p>
              <input
                id="child-name-input"
                type="text"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                placeholder="Ex: Lucas, Alice, Davi..."
                maxLength={40}
                className="mt-2.5 w-full h-11 px-3.5 rounded-xl bg-white border border-[#EADFD3] text-sm text-[#3E2F26] placeholder:text-[#7A685D]/60 focus:outline-none focus:border-[#C57B57] focus:ring-2 focus:ring-[#C57B57]/15"
              />
            </div>
          )}

          {/* Ações do Modal */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#C57B57] text-white text-sm font-extrabold hover:bg-[#AC623F] transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>💬 Encomendar no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${
                added
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-[#EADFD3] bg-[#FBF8F3] text-[#3E2F26] hover:bg-white hover:border-[#B88E4A]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Adicionado ao Carrinho!</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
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
