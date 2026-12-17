import { WHATSAPP_NUMBER } from '../utils/pricing.ts';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        'Olá, Thalita! Estou no catálogo digital e gostaria de tirar uma dúvida.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Dúvidas? Fale com a Thalita no WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:bg-emerald-700 hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
    >
      <span>💬 Dúvidas? Fale com a Thalita no WhatsApp</span>
    </a>
  );
}
