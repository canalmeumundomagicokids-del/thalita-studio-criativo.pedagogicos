import { useEffect, useState } from 'react';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { CUSTOM_QUOTE_WHATSAPP_URL } from '../utils/pricing.ts';

const POPUP_STORAGE_KEY = 'thalita_personalization_popup_seen_v1';

export function PersonalizationBanner() {
  return (
    <section
      aria-label="Personalização sob medida"
      className="max-w-6xl mx-auto px-4 sm:px-6 pb-4"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-50 via-sky-50 to-amber-50 border border-violet-200/80 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-700 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-violet-600" aria-hidden="true" />
              <span>Atendimento Sob Medida</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              ✨ Material Adaptado e Personalizado para Cada Criança!
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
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
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <span>💬 Fazer Orçamento Personalizado no WhatsApp</span>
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalization-popup-title"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white border-2 border-violet-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2 w-full bg-gradient-to-r from-sky-400 via-violet-400 to-amber-300" />

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Fechar aviso de personalização"
          className="absolute right-3 top-4 w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 pr-12 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-violet-700 bg-violet-50 border border-violet-100 px-3 py-1 rounded-lg">
            <Sparkles className="w-4 h-4" />
            <span>Personalização Exclusiva</span>
          </div>

          <h2
            id="personalization-popup-title"
            className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug"
          >
            ✨ Material Adaptado e Personalizado para Cada Criança!
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Personalizamos cada recurso de acordo com o nome da criança! Você também pode nos enviar
            fotos para adaptarmos cada material de acordo com a necessidade e o universo de cada
            pequeno. Converse conosco e faça um orçamento personalizado!
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <a
              href={CUSTOM_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm text-center"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>💬 Fazer Orçamento Personalizado no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
