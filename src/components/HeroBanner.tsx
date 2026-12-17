import { ArrowDown, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../utils/pricing.ts';

interface HeroBannerProps {
  onExploreCatalog: () => void;
}

export function HeroBanner({ onExploreCatalog }: HeroBannerProps) {
  return (
    <section className="relative bg-gradient-to-br from-sky-50/90 via-white to-emerald-50/70 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-sky-700 mb-3">
              Materiais pedagógicos plastificados · Atendimento para pais, escolas e clínicas
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-[1.15] text-balance">
              Thalita Criativa • Recursos Pedagógicos
            </h1>
            <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
              Nossos recursos são divididos por categorias de habilidades: Alfabetização, Cognição,
              Linguagem, Coordenação motora, Sócio emocional, Ciências e Rotinas para Autistas —
              materiais plastificados feitos com carinho para estimular o desenvolvimento e a
              autonomia.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl bg-[#C84335] text-white text-sm font-semibold hover:bg-[#B4382B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84335] focus-visible:ring-offset-2"
              >
                <span>Ver Recursos Pedagógicos</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Olá, Thalita Criativa! Gostaria de tirar uma dúvida sobre os recursos pedagógicos.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Tirar dúvidas no WhatsApp</span>
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/70 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600">
              <span>5% OFF no Pix à vista</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Até 3x sem juros no cartão</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Envio para todo o Brasil ou retirada em São Mateus (SP)</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-56 sm:h-72 lg:h-full min-h-[240px] rounded-2xl overflow-hidden border border-sky-100 bg-white shadow-sm">
              <img
                src="/src/assets/images/hero_pedagogical_studio_1797471137845.jpg"
                alt="Mesa organizada com recursos pedagógicos plastificados, quadro de rotina visual e jogos educativos"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
