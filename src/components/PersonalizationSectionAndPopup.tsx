import { useEffect, useState } from 'react';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { CUSTOM_QUOTE_WHATSAPP_URL } from '../utils/pricing.ts';

const POPUP_STORAGE_KEY = 'thalita_personalization_popup_seen_v2';

export function PersonalizationBanner() {
  return (
    <section
      aria-label="Personalização sob medida"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-6"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FFFFFF] via-[#FBF8F3] to-[#F6EDE4] border border-[#EADFD3] p-6 sm:p-8 shadow-[0_2px_12px_rgba(62,47,38,0.04)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C57B57] uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#C57B57]" aria-hidden="true" />
              <span>Atendimento Sob Medida</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#3E2F26] leading-snug">
              ✨ Material Adaptado e Personalizado para Cada Criança!
            </h2>
            <p className="text-xs sm:text-sm text-[#7A685D] leading-relaxed">
              Personalizamos cada recurso de acordo com o nome da criança! Você também pode nos
              enviar fotos para adaptarmos cada material de acordo com a necessidade e o universo de
              cada pequeno. Converse conosco e faça um orçamento personalizado!
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={CUSTOM_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#C57B57] text-white text-xs sm:text-sm font-extrabold hover:bg-[#AC623F] transition-all shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalization-popup-title"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#FFFFFF] border border-[#EADFD3] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#C57B57] via-[#B88E4A] to-[#C57B57]" />

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Fechar aviso de personalização"
          className="absolute right-3.5 top-4 w-9 h-9 rounded-full bg-[#FBF8F3] hover:bg-white text-[#7A685D] hover:text-[#C57B57] border border-[#EADFD3] flex items-center justify-center cursor-pointer transition-colors shadow-2xs"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8 pr-12 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C57B57] bg-[#C57B57]/10 px-3 py-1 rounded-full border border-[#C57B57]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personalização Exclusiva</span>
          </div>

          <h2
            id="personalization-popup-title"
            className="font-serif text-xl sm:text-2xl font-bold text-[#3E2F26] leading-snug"
          >
            ✨ Material Adaptado e Personalizado para Cada Criança!
          </h2>

          <p className="text-xs sm:text-sm text-[#7A685D] leading-relaxed">
            Personalizamos cada recurso de acordo com o nome da criança! Você também pode nos enviar
            fotos para adaptarmos cada material de acordo com a necessidade e o universo de cada
            pequeno. Converse conosco e faça um orçamento sob medida!
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <a
              href={CUSTOM_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#C57B57] text-white text-xs sm:text-sm font-extrabold hover:bg-[#AC623F] transition-all shadow-xs text-center"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>💬 Fazer Orçamento no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
