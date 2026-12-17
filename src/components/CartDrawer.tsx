import { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem, DeliveryOption, PaymentMethod } from '../types.ts';
import { buildWhatsAppOrderUrl, formatBRL, getPixPrice } from '../utils/pricing.ts';
import { ProductVisual } from './ProductIllustration.tsx';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOption>('correios');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [nameError, setNameError] = useState(false);

  if (!isOpen) return null;

  const subtotalBase = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const subtotalPix = getPixPrice(subtotalBase);
  const splitEligible = subtotalBase > 100;
  const halfEntry = Math.round((subtotalBase / 2) * 100) / 100;

  const effectivePaymentMethod: PaymentMethod =
    paymentMethod === 'split50' && !splitEligible ? 'pix' : paymentMethod;

  const whatsappUrl = buildWhatsAppOrderUrl({
    customerName: customerName.trim() || 'Cliente',
    items,
    paymentMethod: effectivePaymentMethod,
    deliveryOption,
    deliveryNotes,
  });

  const handleCheckoutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!customerName.trim()) {
      e.preventDefault();
      setNameError(true);
      const input = document.getElementById('checkout-customer-name');
      input?.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C84335]" />
            <h2 className="text-lg font-extrabold text-slate-900">
              Seu Carrinho ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="text-base font-bold text-slate-800">
                Seu carrinho está vazio
              </p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Explore as categorias de habilidades e adicione recursos pedagógicos plastificados para o seu pedido.
              </p>
            </div>
          ) : (
            <>
              <div className="p-3.5 rounded-xl bg-sky-50/90 border border-sky-200/80 text-xs text-slate-700 leading-relaxed space-y-1.5">
                <p className="font-semibold text-slate-900">
                  📦 Produto Físico Artesanal: Confecção em até 10 dias úteis + prazo dos Correios para todo o Brasil (ou retirada em São Mateus - SP).
                </p>
                <p>
                  ⚡ Pix à vista (100%): 5% OFF • 🤝 Pix em 2x (50% entrada + 50% na entrega): valor integral acima de R$ 100,00 • 💳 Link de Pagamento (cartão com taxa da operadora).
                </p>
              </div>

              <ul className="divide-y divide-slate-100">
                {items.map((item) => (
                  <li key={item.cartItemId} className="py-3.5 flex gap-3.5">
                    <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-100">
                      <ProductVisual
                        name={item.product.name}
                        category={item.product.category}
                        imageUrl={item.product.imageUrl}
                        illustrationKey={item.product.illustrationKey}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-sky-700">
                        {item.product.category}
                      </p>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                        {item.product.name}
                      </h3>
                      {item.childName && (
                        <p className="mt-1 text-xs font-medium text-emerald-700">
                          Nome para personalizar: {item.childName}
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                            aria-label="Diminuir quantidade"
                            className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label="Aumentar quantidade"
                            className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900 tabular-nums">
                            {formatBRL(item.product.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            aria-label={`Remover ${item.product.name}`}
                            className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-slate-100 space-y-4">
                <div>
                  <label
                    htmlFor="checkout-customer-name"
                    className="block text-sm font-bold text-slate-800 mb-1.5"
                  >
                    Seu nome *
                  </label>
                  <input
                    id="checkout-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (nameError) setNameError(false);
                    }}
                    placeholder="Digite seu nome completo"
                    className={`w-full h-11 px-3.5 rounded-xl border text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      nameError
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-200 focus:border-sky-400 focus:ring-sky-100'
                    }`}
                  />
                  {nameError && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      Por favor, informe seu nome para montar a mensagem do pedido.
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800 mb-2">
                    Forma de Pagamento
                  </p>
                  <div className="space-y-2">
                    <label
                      className={`flex items-center justify-between gap-2 p-3 rounded-xl border cursor-pointer transition-colors ${
                        effectivePaymentMethod === 'pix'
                          ? 'border-emerald-500 bg-emerald-50/70'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={effectivePaymentMethod === 'pix'}
                          onChange={() => setPaymentMethod('pix')}
                          className="accent-emerald-600"
                        />
                        <span>⚡ Pix à vista (100% — 5% OFF)</span>
                      </span>
                      <span className="text-sm font-extrabold text-emerald-700 tabular-nums shrink-0">
                        {formatBRL(subtotalPix)}
                      </span>
                    </label>

                    {splitEligible && (
                      <label
                        className={`flex items-center justify-between gap-2 p-3 rounded-xl border cursor-pointer transition-colors ${
                          effectivePaymentMethod === 'split50'
                            ? 'border-amber-500 bg-amber-50/70'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={effectivePaymentMethod === 'split50'}
                            onChange={() => setPaymentMethod('split50')}
                            className="accent-amber-600"
                          />
                          <span>🤝 Pix em 2x (50% + 50% entrega)</span>
                        </span>
                        <span className="text-xs font-bold text-amber-900 tabular-nums text-right shrink-0">
                          {formatBRL(halfEntry)} + {formatBRL(halfEntry)}
                        </span>
                      </label>
                    )}

                    <label
                      className={`flex items-center justify-between gap-2 p-3 rounded-xl border cursor-pointer transition-colors ${
                        effectivePaymentMethod === 'card_link'
                          ? 'border-sky-500 bg-sky-50/70'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={effectivePaymentMethod === 'card_link'}
                          onChange={() => setPaymentMethod('card_link')}
                          className="accent-sky-600"
                        />
                        <span>💳 Link de Pagamento (cartão)</span>
                      </span>
                      <span className="text-xs font-bold text-slate-800 tabular-nums text-right shrink-0">
                        {formatBRL(subtotalBase)} + taxa
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800 mb-2">
                    Opção de Entrega
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('correios')}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold text-left cursor-pointer transition-colors ${
                        deliveryOption === 'correios'
                          ? 'border-sky-500 bg-sky-50 text-sky-900'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Envio via Correios (Brasil)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('retirada')}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold text-left cursor-pointer transition-colors ${
                        deliveryOption === 'retirada'
                          ? 'border-sky-500 bg-sky-50 text-sky-900'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Retirada em São Mateus (SP)
                    </button>
                  </div>

                  {deliveryOption === 'correios' && (
                    <input
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="Informe seu CEP ou Cidade/UF (opcional)"
                      className="mt-2.5 w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-slate-100 bg-slate-50/80 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <span>Valor integral dos recursos</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {formatBRL(subtotalBase)}
                </span>
              </div>
              <div className="flex items-center justify-between text-emerald-700">
                <span className="font-semibold">Total com 5% OFF no Pix à vista</span>
                <span className="text-base font-extrabold tabular-nums">
                  {formatBRL(subtotalPix)}
                </span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCheckoutClick}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Finalizar Pedido pelo WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
