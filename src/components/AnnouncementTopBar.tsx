import { MessageCircle } from 'lucide-react';
import { WHATSAPP_QUOTE_URL } from '../utils/pricing.ts';

export function AnnouncementTopBar() {
  return (
    <aside
      aria-label="Avisos de Frete e Entrega"
      className="w-full bg-gradient-to-r from-[#FF85B3] via-[#FFB36B] to-[#80D4FF] text-white py-2 px-3 text-center text-xs sm:text-sm font-['Fredoka'] font-bold shadow-2xs z-50"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4">
        <span>🚚 FRETE GRÁTIS ACIMA DE R$ 100,00 • TODO O BRASIL</span>
        <span className="hidden sm:inline" aria-hidden="true">|</span>
        <span>🏍️ UBER MOTO SP (ENTREGA RÁPIDA)</span>
        <a
          href={WHATSAPP_QUOTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all ml-1"
        >
          <MessageCircle className="w-3 h-3 fill-white text-transparent" />
          <span>Consulte CEP</span>
        </a>
      </div>
    </aside>
  );
}
