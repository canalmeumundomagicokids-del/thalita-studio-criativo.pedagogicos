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
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FFFFFF] shadow-2xl flex flex-col border-l-2 border-[#FF85B3]/25"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho do Carrinho */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#FFB36B]/20 bg-[#FFF9F5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FFF0F6] border border-[#FF85B3]/35 flex items-center justify-center text-[#FF85B3]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-['Fredoka'] text-base font-bold text-[#3E2F26]">
                Seu Carrinho Candy
              </h2>
              <span className="text-xs text-[#7A685D] tabular-nums font-['Nunito']">
                {items.reduce((acc, i) => acc + i.quantity, 0)} {items.length === 1 ? 'item' : 'itens'} adicionados
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#7A685D] hover:bg-white hover:text-[#FF85B3] border border-[#FF85B3]/30 cursor-pointer transition-colors shadow-2xs"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lista de Itens */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#FFF0F6] border border-[#FF85B3]/30 text-[#FF85B3] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 stroke-[2.2]" />
              </div>
              <p className="font-['Fredoka'] text-base font-bold text-[#3E2F26]">
                Seu carrinho está vazio
              </p>
              <p className="text-xs text-[#7A685D] max-w-xs mx-auto font-['Nunito']">
                Selecione os recursos pedagógicos plastificados que deseja e monte seu pedido com atendimento personalizado no WhatsApp.
              </p>
            </div>
          ) : (
            <>
              <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#FFB36B]/30 text-xs text-[#7A685D] leading-relaxed space-y-1 font-['Nunito']">
                <p className="font-bold text-[#3E2F26]">
                  📦 Prazo de confecção: até 10 dias úteis + Correios (ou retirada em São Mateus - SP).
                </p>
                <p>
                  ⚡ Pix à vista (100%): 5% OFF • 🤝 Pix em 2x (50%+50%): acima de R$ 100 • 💳 Link de Pagamento.
                </p>
              </div>

              <ul className="divide-y divide-[#FFB36B]/15">
                {items.map((item) => (
                  <li key={item.cartItemId} className="py-3.5 flex gap-3">
                    <div className="w-18 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#FF85B3]/25 bg-[#FFF9F5]">
                      <ProductVisual
                        name={item.product.name}
                        category={item.product.category}
                        imageUrl={item.product.imageUrl}
                        illustrationKey={item.product.illustrationKey}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-['Fredoka'] font-bold uppercase tracking-wider text-[#FF85B3]">
                        {item.product.category}
                      </p>
                      <h3 className="font-['Fredoka'] text-xs sm:text-sm font-bold text-[#3E2F26] leading-snug line-clamp-2">
                        {item.product.name}
                      </h3>
                      {item.childName && (
                        <p className="mt-0.5 text-xs font-semibold text-[#48CDB0] font-['Nunito']">
                          Personalizado para: {item.childName}
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#FFB36B]/30 rounded-lg bg-[#FFF9F5]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                            aria-label="Diminuir quantidade"
                            className="w-7 h-7 flex items-center justify-center text-[#7A685D] hover:text-[#FF85B3] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-['Fredoka'] font-bold tabular-nums text-[#3E2F26]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label="Aumentar quantidade"
                            className="w-7 h-7 flex items-center justify-center text-[#7A685D] hover:text-[#FF85B3] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-['Fredoka'] text-xs sm:text-sm font-bold text-[#FF85B3] tabular-nums">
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
              <div className="pt-2 border-t border-[#FFB36B]/20 space-y-3.5">
                <div>
                  <label
                    htmlFor="checkout-customer-name"
                    className="block text-xs font-['Fredoka'] font-bold text-[#3E2F26] mb-1"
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
                    className={`w-full h-10 px-3 rounded-xl border text-xs sm:text-sm text-[#3E2F26] placeholder:text-[#7A685D]/60 focus:outline-none focus:ring-2 font-['Nunito'] ${
                      nameError
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-[#FFB36B]/40 focus:border-[#FF85B3] focus:ring-[#FF85B3]/20'
                    }`}
                  />
                  {nameError && (
                    <p className="mt-1 text-xs font-semibold text-rose-600 font-['Nunito']">
                      Por favor, digite seu nome para enviar a mensagem do pedido.
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-['Fredoka'] font-bold text-[#3E2F26] mb-1.5">
                    Forma de Pagamento
                  </p>
                  <div className="space-y-1.5">
                    <label
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                        effectivePaymentMethod === 'pix'
                          ? 'border-[#25D366] bg-[#25D366]/10'
                          : 'border-[#FFB36B]/25 hover:bg-[#FFF9F5]'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs font-['Fredoka'] font-bold text-[#3E2F26]">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={effectivePaymentMethod === 'pix'}
                          onChange={() => setPaymentMethod('pix')}
                          className="accent-[#25D366]"
                        />
                        <span>⚡ Pix à vista (5% OFF)</span>
                      </span>
                      <span className="text-xs font-['Fredoka'] font-bold text-[#25D366] tabular-nums shrink-0">
                        {formatBRL(subtotalPix)}
                      </span>
                    </label>

                    {splitEligible && (
                      <label
                        className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                          effectivePaymentMethod === 'split50'
                            ? 'border-[#FFB36B] bg-[#FFB36B]/15'
                            : 'border-[#FFB36B]/25 hover:bg-[#FFF9F5]'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-xs font-['Fredoka'] font-bold text-[#3E2F26]">
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={effectivePaymentMethod === 'split50'}
                            onChange={() => setPaymentMethod('split50')}
                            className="accent-[#FFB36B]"
                          />
                          <span>🤝 Pix em 2x (50% + 50%)</span>
                        </span>
                        <span className="text-[11px] font-['Fredoka'] font-bold text-[#FFB36B] tabular-nums shrink-0">
                          {formatBRL(halfEntry)} + {formatBRL(halfEntry)}
                        </span>
                      </label>
                    )}

                    <label
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                        effectivePaymentMethod === 'card_link'
                          ? 'border-[#80D4FF] bg-[#80D4FF]/15'
                          : 'border-[#FFB36B]/25 hover:bg-[#FFF9F5]'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs font-['Fredoka'] font-bold text-[#3E2F26]">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={effectivePaymentMethod === 'card_link'}
                          onChange={() => setPaymentMethod('card_link')}
                          className="accent-[#80D4FF]"
                        />
                        <span>💳 Link de Pagamento (cartão)</span>
                      </span>
                      <span className="text-[11px] font-['Fredoka'] font-bold text-[#7A685D] tabular-nums shrink-0">
                        {formatBRL(subtotalBase)}
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-['Fredoka'] font-bold text-[#3E2F26] mb-1.5">
                    Opção de Entrega
                  </p>
                  <div className="grid grid-cols-2 gap-2 font-['Fredoka']">
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('correios')}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-bold text-center cursor-pointer transition-colors ${
                        deliveryOption === 'correios'
                          ? 'border-[#FF85B3] bg-[#FFF0F6] text-[#FF85B3]'
                          : 'border-[#FFB36B]/30 text-[#7A685D] hover:bg-[#FFF9F5]'
                      }`}
                    >
                      Correios (Brasil)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryOption('retirada')}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-bold text-center cursor-pointer transition-colors ${
                        deliveryOption === 'retirada'
                          ? 'border-[#80D4FF] bg-[#F0FAFF] text-[#0099E6]'
                          : 'border-[#FFB36B]/30 text-[#7A685D] hover:bg-[#FFF9F5]'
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
                      className="mt-2 w-full h-9 px-3 rounded-xl border border-[#FFB36B]/30 text-xs text-[#3E2F26] placeholder:text-[#7A685D]/60 focus:outline-none focus:border-[#FF85B3] font-['Nunito']"
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Rodapé do Carrinho com Botão Verde Oficial WhatsApp #25D366 */}
        {items.length > 0 && (
          <div className="p-4 border-t border-[#FFB36B]/20 bg-[#FFF9F5] space-y-3">
            <div className="flex items-center justify-between text-xs sm:text-sm font-['Fredoka']">
              <span className="font-semibold text-[#7A685D]">Subtotal no Pix (5% OFF)</span>
              <span className="text-base font-bold text-[#FF85B3] tabular-nums">
                {formatBRL(subtotalPix)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCheckoutClick}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] hover:scale-102"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>Finalizar Pedido pelo WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
