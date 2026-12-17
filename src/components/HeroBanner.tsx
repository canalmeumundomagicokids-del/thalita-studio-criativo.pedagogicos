import { ArrowDown, Brain, MessageCircle, Pencil, Puzzle, Star } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../utils/pricing.ts';

interface HeroBannerProps {
  onExploreCatalog: () => void;
}

export function HeroBanner({ onExploreCatalog }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-100/75 via-emerald-50/55 to-amber-50/80 border-b border-sky-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-sky-800 mb-3">
              <span className="inline-flex items-center gap-1.5">
                <Puzzle className="w-4 h-4 text-sky-600" aria-hidden="true" />
                <span>Inclusão &amp; Autismo (TEA)</span>
              </span>
              <span aria-hidden="true" className="text-sky-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Estímulo Cognitivo</span>
              </span>
              <span aria-hidden="true" className="text-sky-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Pencil className="w-4 h-4 text-amber-600" aria-hidden="true" />
                <span>Plastificado Reutilizável</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 leading-[1.15] text-balance">
              Thalita Criativa • Recursos Pedagógicos
            </h1>

            <p className="mt-4 text-base sm:text-[17px] text-slate-700 leading-relaxed max-w-2xl">
              Nossos recursos são divididos por categorias de habilidades: Alfabetização, Cognição,
              Linguagem, Coordenação motora, Sócio emocional, Ciências e Rotinas para Autistas —
              materiais plastificados feitos com carinho para estimular o desenvolvimento e a
              autonomia.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#C84335] text-white text-sm font-bold hover:bg-[#B4382B] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84335] focus-visible:ring-offset-2"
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
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm font-bold hover:bg-emerald-50 hover:border-emerald-200 transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Tirar dúvidas no WhatsApp</span>
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-sky-200/60 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2 bg-white/80 rounded-xl px-3 py-2 border border-sky-100">
                <Star className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                <span className="font-semibold">5% OFF no Pix à vista</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 rounded-xl px-3 py-2 border border-emerald-100">
                <Brain className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span className="font-semibold">Até 3x sem juros no cartão</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 rounded-xl px-3 py-2 border border-rose-100">
                <Puzzle className="w-4 h-4 text-[#C84335] shrink-0" aria-hidden="true" />
                <span className="font-semibold">Todo o Brasil ou São Mateus/SP</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-60 sm:h-72 lg:h-full min-h-[250px] rounded-2xl overflow-hidden border-2 border-white bg-white shadow-md">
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
