import type { CartItem, DeliveryOption, PaymentMethod } from '../types.ts';

export const WHATSAPP_NUMBER = '5511960545145';
export const WHATSAPP_DISPLAY = '(11) 96054-5145';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function getPixPrice(cardPrice: number): number {
  return Math.round(cardPrice * 0.95 * 100) / 100;
}

export function getInstallmentValue(cardPrice: number, installments = 3): number {
  return Math.round((cardPrice / installments) * 100) / 100;
}

export function buildWhatsAppOrderUrl(params: {
  customerName: string;
  items: CartItem[];
  paymentMethod: PaymentMethod;
  deliveryOption: DeliveryOption;
  deliveryNotes?: string;
}): string {
  const { customerName, items, paymentMethod, deliveryOption, deliveryNotes } = params;

  const subtotalCard = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const subtotalPix = getPixPrice(subtotalCard);
  const installment3x = getInstallmentValue(subtotalCard, 3);
  const halfEntry = Math.round((subtotalCard / 2) * 100) / 100;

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
    paymentLabel = 'Pix à vista (5% OFF)';
    finalAmountLabel = `${formatBRL(subtotalPix)} (valor original ${formatBRL(subtotalCard)})`;
  } else if (paymentMethod === 'split50' && subtotalCard > 100) {
    paymentLabel = '50% de entrada + 50% na entrega (valor integral)';
    finalAmountLabel = `${formatBRL(subtotalCard)} (${formatBRL(halfEntry)} entrada + ${formatBRL(halfEntry)} na entrega)`;
  } else {
    paymentLabel = 'Cartão (até 3x sem juros)';
    finalAmountLabel = `${formatBRL(subtotalCard)} (ou até 3x de ${formatBRL(installment3x)} sem juros)`;
  }

  const deliveryLabel =
    deliveryOption === 'retirada'
      ? 'Retirada em São Mateus (SP)'
      : `Envio via Correios para todo o Brasil${deliveryNotes?.trim() ? ` (${deliveryNotes.trim()})` : ''}`;

  lines.push(`*Forma de Pagamento:* ${paymentLabel}`);
  lines.push(`*Total:* ${finalAmountLabel}`);
  lines.push(`*Entrega:* ${deliveryLabel}`);

  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
