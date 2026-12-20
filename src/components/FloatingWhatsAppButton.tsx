import { MessageCircle } from 'lucide-react';
import { WHATSAPP_ASSISTANT_URL } from '../utils/pricing.ts';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_ASSISTANT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Assistente 24h • Orçamento pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 min-h-[48px] px-5 py-3 rounded-full bg-gradient-to-r from-[#C57B57] to-[#AC623F] text-white text-xs sm:text-sm font-extrabold shadow-[0_6px_20px_rgba(197,123,87,0.45)] border-2 border-white hover:scale-105 hover:shadow-[0_8px_24px_rgba(197,123,87,0.55)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C57B57] focus-visible:ring-offset-2"
    >
      <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
        <MessageCircle className="w-3.5 h-3.5 text-white" />
      </div>
      <span className="tracking-wide">💬 Assistente 24h • Orçamento</span>
    </a>
  );
}
