import type { CartItem, DeliveryOption, PaymentMethod } from '../types.ts';

export const WHATSAPP_NUMBER = '5511960545145';
export const WHATSAPP_DISPLAY = '(11) 96054-5145';
export const CUSTOM_QUOTE_WHATSAPP_URL =
  'https://wa.me/5511960545145?text=Ol%C3%A1%2C%20Thalita!%20Gostaria%20de%20um%20or%C3%A7amento%20personalizado%20com%20nome%2Ffoto%20para%20uma%20crian%C3%A7a.';

export const PINTEREST_URL = 'https://br.pinterest.com/Studiothalitacriativa/';
export const INSTAGRAM_URL = 'https://www.instagram.com/big.artes.digitais/';
export const WHATSAPP_QUOTE_URL = 'https://wa.me/5511960545145';
export const WHATSAPP_ASSISTANT_URL =
  'https://wa.me/5511960545145?text=Ol%C3%A1%2C%20Thalita!%20Gostaria%20de%20um%20or%C3%A7amento%20de%20materiais%20pedag%C3%B3gicos%20personalizados.';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function getPixPrice(basePrice: number): number {
  return Math.round(basePrice * 0.95 * 100) / 100;
}

export function getInstallmentValue(basePrice: number, installments = 3): number {
  return Math.round((basePrice / installments) * 100) / 100;
}

export function buildSingleProductWhatsAppUrl(product: {
  name: string;
  category: string;
  price: number;
}): string {
  const pixPrice = getPixPrice(product.price);
  const text = [
    'Olá, Thalita Studio Criativo! Gostaria de encomendar este recurso pedagógico:',
    '',
    `*Recurso:* ${product.name}`,
    `*Categoria:* ${product.category}`,
    `*Preço:* ${formatBRL(pixPrice)} no Pix à vista (5% OFF) ou ${formatBRL(product.price)} integral`,
    '',
    'Poderia me passar os dados para pagamento e prazo de entrega?',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppOrderUrl(params: {
  customerName: string;
  items: CartItem[];
  paymentMethod: PaymentMethod;
  deliveryOption: DeliveryOption;
  deliveryNotes?: string;
}): string {
  const { customerName, items, paymentMethod, deliveryOption, deliveryNotes } = params;

  const subtotalBase = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const subtotalPix = getPixPrice(subtotalBase);
  const halfEntry = Math.round((subtotalBase / 2) * 100) / 100;

  const lines: string[] = [
    'Olá, Thalita Criativa! Gostaria de fazer um pedido pelo catálogo digital:',
    '',
    `*Cliente:* ${customerName.trim()}`,
    '',
    '*Recursos Pedagógicos Escolhidos:*',
  ];

  items.forEach((item, index) => {
    const itemTotal = formatBRL(item.product.price * item.quantity);
    const childTag = item.childName?.trim()
      ? ` — Personalizar com o nome: *${item.childName.trim()}*`
      : '';
    lines.push(
      `${index + 1}. ${item.quantity}x ${item.product.name} (${item.product.category}) — ${itemTotal}${childTag}`
    );
  });

  lines.push('');

  let paymentLabel = '';
  let finalAmountLabel = '';

  if (paymentMethod === 'pix') {
    paymentLabel = 'Pix à vista (100% — 5% OFF)';
    finalAmountLabel = `${formatBRL(subtotalPix)} (valor original ${formatBRL(subtotalBase)})`;
  } else if (paymentMethod === 'split50' && subtotalBase > 100) {
    paymentLabel = 'Pix em 2x (50% entrada + 50% na entrega — valor integral)';
    finalAmountLabel = `${formatBRL(subtotalBase)} (${formatBRL(halfEntry)} entrada + ${formatBRL(halfEntry)} na entrega)`;
  } else {
    paymentLabel = 'Link de Pagamento (Cartão — com taxa da operadora)';
    finalAmountLabel = `${formatBRL(subtotalBase)} (+ taxa da operadora no link)`;
  }

  const deliveryLabel =
    deliveryOption === 'retirada'
      ? 'Retirada em São Mateus (SP) • Prazo de confecção: até 10 dias úteis'
      : `Envio via Correios para todo o Brasil${deliveryNotes?.trim() ? ` (${deliveryNotes.trim()})` : ''} • Prazo de confecção: até 10 dias úteis + Correios`;

  lines.push(`*Forma de Pagamento:* ${paymentLabel}`);
  lines.push(`*Total:* ${finalAmountLabel}`);
  lines.push(`*Entrega:* ${deliveryLabel}`);

  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
