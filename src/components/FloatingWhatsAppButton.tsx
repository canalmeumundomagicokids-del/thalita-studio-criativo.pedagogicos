import { MessageCircle } from 'lucide-react';
import { WHATSAPP_ASSISTANT_URL } from '../utils/pricing.ts';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_ASSISTANT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Assistente 24h • Orçamento pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 min-h-[48px] px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold shadow-[0_6px_20px_rgba(37,211,102,0.4)] border-2 border-white hover:scale-105 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <div className="w-6 h-6 rounded-full bg-white/25 flex items-center justify-center">
        <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
      </div>
      <span className="tracking-wide">💬 Assistente 24h • Orçamento</span>
    </a>
  );
}
