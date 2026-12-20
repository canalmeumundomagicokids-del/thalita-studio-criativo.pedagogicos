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
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FFFFFF] shadow-2xl flex flex-col border-l border-[#EADFD3]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho do Carrinho */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EADFD3] bg-[#FBF8F3]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#C57B57]/15 flex items-center justify-center text-[#C57B57]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#3E2F26]">
                Seu Carrinho
              </h2>
              <span className="text-xs text-[#7A685D] tabular-nums">
                {items.reduce((acc, i) => acc + i.quantity, 0)} {items.length === 1 ? 'item' : 'itens'} adicionados
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#7A685D] hover:bg-white hover:text-[#C57B57] border border-[#EADFD3] cursor-pointer transition-colors shadow-2xs"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lista de Itens */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#FBF8F3] border border-[#EADFD3] text-[#C57B57] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-base font-bold text-[#3E2F26]">
                Seu carrinho está vazio
              </p>
              <p className="text-xs sm:text-sm text-[#7A685D] max-w-xs mx-auto">
                Selecione os recursos pedagógicos plastificados que deseja e monte seu pedido com atendimento personalizado.
              </p>
            </div>
          ) : (
            <>
              <div className="p-3.5 rounded-xl bg-[#FBF8F3] border border-[#EADFD3] text-xs text-[#7A685D] leading-relaxed space-y-1">
                <p className="font-bold text-[#3E2F26]">
                  📦 Prazo de confecção: até 10 dias úteis + Correios (ou retirada em São Mateus - SP).
                </p>
                <p>
                  ⚡ Pix à vista (100%): 5% OFF • 🤝 Pix em 2x (50%+50%): valor integral acima de R$ 100 • 💳 Link de Pagamento.
                </p>
              </div>

              <ul className="divide-y divide-[#EADFD3]">
                {items.map((item) => (
                  <li key={item.cartItemId} className="py-3.5 flex gap-3">
                    <div className="w-18 h-16 rounded-xl overflow-hidden shrink-0 border border-[#EADFD3] bg-[#FBF8F3]">
                      <ProductVisual
                        name={item.product.name}
                        category={item.product.category}
                        imageUrl={item.product.imageUrl}
                        illustrationKey={item.product.illustrationKey}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B88E4A]">
                        {item.product.category}
                      </p>
                      <h3 className="text-xs sm:text-sm font-bold text-[#3E2F26] leading-snug line-clamp-2">
                        {item.product.name}
                      </h3>
                      {item.childName && (
                        <p className="mt-0.5 text-xs font-semibold text-[#C57B57]">
                          Personalizado para: {item.childName}
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#EADFD3] rounded-lg bg-[#FBF8F3]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                            aria-label="Diminuir quantidade"
                            className="w-7 h-7 flex items-center justify-center text-[#7A685D] hover:text-[#C57B57] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums text-[#3E2F26]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label="Aumentar quantidade"
                            className="w-7 h-7 flex items-center justify-center text-[#7A685D] hover:text-[#C57B57] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-extrabold text-[#C57B57] tabular-nums">
                            {formatBRL(item.product.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            aria-label={`Remover ${item.product.name}`}
                            className="p-1 text-[#7A685D] hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Informações de Checkout */}
              <div className="pt-2 border-t border-[#EADFD3] space-y-3.5">
                <div>
                  <label
                    htmlFor="checkout-customer-name"
                    className="block text-xs font-bold text-[#3E2F26] mb-1"
                  >
                    Seu nome completo *
                  </label>
                  <input
                    id="checkout-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (nameError) setNameError(false);
                    }}
                    placeholder="Digite seu nome"
                    className={`w-full h-10 px-3 rounded-xl border text-xs sm:text-sm text-[#3E2F26] placeholder:text-[#7A685D]/60 focus:outline-none focus:ring-2 ${
                      nameError
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-[#EADFD3] focus:border-[#C57B57] focus:ring-[#C57B57]/15'
                    }`}
                  />
                  {nameError && (
                    <p className="mt-1 text-xs font-semibold text-rose-600">
                      Por favor, digite seu nome para enviar a mensagem do pedido.
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-bold text-[#3E2F26] mb-1.5">
                    Forma de Pagamento
                  </p>
                  <div className="space-y-1.5">
                    <label
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                        effectivePaymentMethod === 'pix'
                          ? 'border-[#C57B57] bg-[#C57B57]/10'
                          : 'border-[#EADFD3] hover:bg-[#FBF8F3]'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs font-bold text-[#3E2F26]">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={effectivePaymentMethod === 'pix'}
                          onChange={() => setPaymentMethod('pix')}
                          className="accent-[#C57B57]"
                        />
                        <span>⚡ Pix à vista (5% OFF)</span>
                      </span>
                      <span className="text-xs font-black text-[#C57B57] tabular-nums shrink-0">
                        {formatBRL(subtotalPix)}
                      </span>
                    </label>

                    {splitEligible && (
                      <label
                        className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                          effectivePaymentMethod === 'split50'
                            ? 'border-[#B88E4A] bg-[#B88E4A]/10'
                            : 'border-[#EADFD3] hover:bg-[#FBF8F3]'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-xs font-bold text-[#3E2F26]">
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={effectivePaymentMethod === 'split50'}
                            onChange={() => setPaymentMethod('split50')}
                            className="accent-[#B88E4A]"
                          />
                          <span>🤝 Pix em 2x (50% + 50%)</span>
                        </span>
                        <span className="text-[11px] font-bold text-[#B88E4A] tabular-nums shrink-0">
                          {formatBRL(halfEntry)} + {formatBRL(halfEntry)}
                        </span>
                      </label>
                    )}

                    <label
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                        effectivePaymentMethod === 'card_link'
                          ? 'border-[#C57B57] bg-[#C57B57]/10'
                          : 'border-[#EADFD3] hover:bg-[#FBF8F3]'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs font-bold text-[#3E2F26]">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={effectivePaymentMethod === 'card_link'}
                          onChange={() => setPaymentMethod('card_link')}
                          className="accent-[#C57B57]"
                        />
                        <span>💳 Link de Pagamento (cartão)</span>
                      </span>
                      <span className="text-[11px] font-bold text-[#7A685D] tabular-nums shrink-0">
                        {formatBRL(subtotalBase)}
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#3E2F26] mb-1.5">
                    Opção de Entrega
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('correios')}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-bold text-center cursor-pointer transition-colors ${
                        deliveryOption === 'correios'
                          ? 'border-[#C57B57] bg-[#C57B57]/10 text-[#C57B57]'
                          : 'border-[#EADFD3] text-[#7A685D] hover:bg-[#FBF8F3]'
                      }`}
                    >
                      Correios (Brasil)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('retirada')}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-bold text-center cursor-pointer transition-colors ${
                        deliveryOption === 'retirada'
                          ? 'border-[#C57B57] bg-[#C57B57]/10 text-[#C57B57]'
                          : 'border-[#EADFD3] text-[#7A685D] hover:bg-[#FBF8F3]'
                      }`}
                    >
                      Retirada São Paulo
                    </button>
                  </div>

                  {deliveryOption === 'correios' && (
                    <input
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="CEP ou Cidade/UF (opcional)"
                      className="mt-2 w-full h-9 px-3 rounded-xl border border-[#EADFD3] text-xs text-[#3E2F26] placeholder:text-[#7A685D]/60 focus:outline-none focus:border-[#C57B57]"
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Rodapé do Carrinho com Ação */}
        {items.length > 0 && (
          <div className="p-4 border-t border-[#EADFD3] bg-[#FBF8F3] space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-[#7A685D]">Subtotal no Pix (5% OFF)</span>
              <span className="text-base font-black text-[#C57B57] tabular-nums">
                {formatBRL(subtotalPix)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCheckoutClick}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#C57B57] text-white text-xs sm:text-sm font-extrabold hover:bg-[#AC623F] transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Finalizar Pedido pelo WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
