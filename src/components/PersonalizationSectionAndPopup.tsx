import { useEffect, useState } from 'react';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { CUSTOM_QUOTE_WHATSAPP_URL } from '../utils/pricing.ts';

const POPUP_STORAGE_KEY = 'thalita_personalization_popup_seen_v3';

export function PersonalizationBanner() {
  return (
    <section
      aria-label="Personalização sob medida Candy Colors"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-6"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#FFF0F6] via-[#FFF9F5] to-[#F0FAFF] border-2 border-[#FF85B3]/30 p-6 sm:p-8 shadow-[0_4px_16px_rgba(255,133,179,0.08)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-['Fredoka'] font-bold text-[#FF85B3] uppercase tracking-wider bg-white/80 px-3 py-1 rounded-full border border-[#FF85B3]/25 w-fit">
              <Sparkles className="w-4 h-4 text-[#FF85B3]" aria-hidden="true" />
              <span>Atendimento Sob Medida</span>
              <span className="text-sm">🌸</span>
            </div>
            <h2 className="font-['Fredoka'] text-xl sm:text-2xl font-bold text-[#3E2F26] leading-snug">
              ✨ Material Adaptado e Personalizado para Cada Criança!
            </h2>
            <p className="font-['Caveat'] text-lg text-[#FF85B3] font-bold">
              Cada pequeno tem seu jeitinho único de aprender e se comunicar.
            </p>
            <p className="text-xs sm:text-sm text-[#7A685D] leading-relaxed font-['Nunito']">
              Personalizamos cada recurso de acordo com o nome da criança! Você também pode nos
              enviar fotos para adaptarmos cada material de acordo com a necessidade e o universo de
              cada pequeno. Converse conosco e faça um orçamento personalizado!
            </p>
          </div>

          <div className="shrink-0">
            {/* Botão em Verde Oficial do WhatsApp #25D366 */}
            <a
              href={CUSTOM_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] hover:scale-102"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span>💬 Fazer Orçamento no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PersonalizationPopup({ disabled = false }: { disabled?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (disabled) return;
    try {
      if (window.sessionStorage.getItem(POPUP_STORAGE_KEY)) return;
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
      try {
        window.sessionStorage.setItem(POPUP_STORAGE_KEY, '1');
      } catch {
        // ignore storage errors
      }
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [disabled]);

  if (!isOpen || disabled) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalization-popup-title"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#FFFFFF] border-2 border-[#FF85B3]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2 w-full bg-gradient-to-r from-[#FF85B3] via-[#FFE066] to-[#80D4FF]" />

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Fechar aviso de personalização"
          className="absolute right-3.5 top-4 w-9 h-9 rounded-full bg-[#FFF9F5] hover:bg-white text-[#7A685D] hover:text-[#FF85B3] border border-[#FF85B3]/30 flex items-center justify-center cursor-pointer transition-colors shadow-2xs"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8 pr-12 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-['Fredoka'] font-bold text-[#FF85B3] bg-[#FFF0F6] px-3 py-1 rounded-full border border-[#FF85B3]/25">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personalização Exclusiva com Amor</span>
            <span className="text-sm">💖</span>
          </div>

          <h2
            id="personalization-popup-title"
            className="font-['Fredoka'] text-xl sm:text-2xl font-bold text-[#3E2F26] leading-snug"
          >
            ✨ Material Adaptado e Personalizado para Cada Criança!
          </h2>

          <p className="font-['Caveat'] text-lg text-[#FF85B3] font-bold">
            Feito sob medida para o universo do seu pequeno!
          </p>

          <p className="text-xs sm:text-sm text-[#7A685D] leading-relaxed font-['Nunito']">
            Personalizamos cada recurso de acordo com o nome da criança! Você também pode nos enviar
            fotos para adaptarmos cada material de acordo com a necessidade e a rotina do dia a dia.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            {/* Botão em Verde Oficial do WhatsApp #25D366 */}
            <a
              href={CUSTOM_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] text-center hover:scale-102"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366] shrink-0" />
              <span>💬 Fazer Orçamento no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
