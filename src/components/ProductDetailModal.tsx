import { useState } from 'react';
import { Check, Plus, ShieldCheck, Sparkles, Target, X } from 'lucide-react';
import type { Product } from '../types.ts';
import { formatBRL, getInstallmentValue, getPixPrice } from '../utils/pricing.ts';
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
  const installment3x = getInstallmentValue(product.price, 3);

  const handleAdd = () => {
    onAddToCart(product, childName.trim() || undefined);
    setAdded(true);
    window.setTimeout(() => {
      onClose();
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-2xl shadow-xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes"
          className="absolute right-3 top-3 z-10 w-10 h-10 rounded-full bg-white/95 border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-slate-50 overflow-hidden">
          <ProductVisual
            name={product.name}
            category={product.category}
            imageUrl={product.imageUrl}
            illustrationKey={product.illustrationKey}
          />
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div>
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider">
              {product.category}
            </p>
            <h2
              id="modal-product-title"
              className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug"
            >
              {product.name}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl font-extrabold text-emerald-800 tabular-nums">
                {formatBRL(pixPrice)}
              </span>
              <span className="text-sm font-semibold text-emerald-700">
                no Pix à vista (5% OFF)
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-700 tabular-nums">
              Valor no cartão: <span className="font-semibold">{formatBRL(product.price)}</span> · até 3x de{' '}
              <span className="font-semibold">{formatBRL(installment3x)}</span> sem juros
            </p>
          </div>

          <div className="space-y-3.5 text-sm">
            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-slate-900">Objetivo Pedagógico</h3>
                <p className="mt-0.5 text-slate-600 leading-relaxed">
                  {product.pedagogicalObjective}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-slate-900">Acabamento Plastificado Resistente</h3>
                <p className="mt-0.5 text-slate-600 leading-relaxed">
                  {product.finishDetails}
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-100">
            <label
              htmlFor="child-name-input"
              className="flex items-center gap-2 text-sm font-bold text-slate-900"
            >
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span>
                {product.allowPersonalization
                  ? 'Personalizar com o nome da criança (opcional)'
                  : 'Observação ou nome da criança para o pedido (opcional)'}
              </span>
            </label>
            <p className="mt-1 text-xs text-slate-600">
              {product.allowPersonalization
                ? 'Este recurso pode ser personalizado com o nome da criança sem custo adicional.'
                : 'Se desejar enviar alguma observação de preferência ou nome do aluno/paciente, informe abaixo.'}
            </p>
            <input
              id="child-name-input"
              type="text"
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
              placeholder="Ex: Lucas, Maria Eduarda..."
              maxLength={40}
              className="mt-2.5 w-full h-11 px-3.5 rounded-xl bg-white border border-sky-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#C84335] text-white hover:bg-[#B4382B]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Adicionado ao Carrinho!</span>
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>+ Adicionar ao Carrinho</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] px-5 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Continuar escolhendo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
