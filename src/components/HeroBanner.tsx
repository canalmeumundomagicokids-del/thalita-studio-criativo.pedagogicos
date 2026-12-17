import { ArrowDown, Brain, MessageCircle, Pencil, Puzzle, Star } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../utils/pricing.ts';

interface HeroBannerProps {
  onExploreCatalog: () => void;
}

export function HeroBanner({ onExploreCatalog }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-100/80 via-emerald-50/50 via-55% to-violet-100/60 border-b border-sky-200/70">
      {/* Elementos gráficos decorativos sutis de inclusão, ABC, cérebro criativo, lápis e estrelas */}
      <div className="pointer-events-none select-none hidden sm:block" aria-hidden="true">
        <div className="absolute top-5 left-6 flex items-center gap-1.5 opacity-85">
          <span className="w-7 h-7 rounded-lg bg-sky-500 text-white font-extrabold text-xs flex items-center justify-center shadow-xs -rotate-6">
            A
          </span>
          <span className="w-7 h-7 rounded-lg bg-amber-400 text-slate-900 font-extrabold text-xs flex items-center justify-center shadow-xs rotate-3">
            B
          </span>
          <span className="w-7 h-7 rounded-lg bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center shadow-xs -rotate-3">
            C
          </span>
        </div>

        <div className="absolute bottom-5 left-6 flex items-center gap-2 opacity-80">
          <Puzzle className="w-5 h-5 text-sky-500" />
          <Puzzle className="w-5 h-5 text-amber-500" />
          <Puzzle className="w-5 h-5 text-[#C84335]" />
          <Puzzle className="w-5 h-5 text-emerald-500" />
        </div>

        <Star className="w-5 h-5 text-amber-400 fill-amber-300 absolute top-8 right-8 opacity-90" />
        <Pencil className="w-5 h-5 text-violet-500 absolute bottom-6 right-10 -rotate-12 opacity-80" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 lg:py-14 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-bold text-sky-900 mb-3">
              <span className="inline-flex items-center gap-1.5">
                <Puzzle className="w-4 h-4 text-sky-600" aria-hidden="true" />
                <span>Inclusão &amp; Autismo (TEA)</span>
              </span>
              <span aria-hidden="true" className="text-sky-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-violet-600" aria-hidden="true" />
                <span>Estímulo Cognitivo</span>
              </span>
              <span aria-hidden="true" className="text-sky-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Pencil className="w-4 h-4 text-amber-600" aria-hidden="true" />
                <span>Feito à Mão com Carinho</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-slate-900 leading-[1.16] text-balance">
              Recursos Pedagógicos Plastificados e Interativos — Para Todas as Crianças, Pais, Escolas e Terapeutas!
            </h1>

            <p className="mt-4 text-base sm:text-[17px] text-slate-700 leading-relaxed max-w-2xl">
              Nossos recursos são divididos por categorias de habilidades: Alfabetização, Cognição,
              Linguagem, Coordenação motora, Sócio emocional, Ciências e Rotinas para Autistas —
              materiais plastificados feitos com carinho para estimular o desenvolvimento e a
              autonomia.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="flex items-center gap-2 bg-white/95 border border-sky-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] font-bold text-slate-800 shadow-xs">
                <span>📦 Produto Físico Enviado na Sua Casa (Todo o Brasil)</span>
              </div>
              <div className="flex items-center gap-2 bg-white/95 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] font-bold text-slate-800 shadow-xs">
                <span>⏳ Prazo de Confecção: 10 Dias Úteis + Correios</span>
              </div>
              <div className="flex items-center gap-2 bg-white/95 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] font-bold text-slate-800 shadow-xs">
                <span>✂️ Plastificado e Encadernado com Velcro</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#C84335] text-white text-sm font-bold hover:bg-[#B4382B] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84335] focus-visible:ring-offset-2"
              >
                <span>Ver Catálogo Completo</span>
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
                <span>Falar com a Thalita no WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-60 sm:h-72 lg:h-full min-h-[260px] rounded-2xl overflow-hidden border-4 border-white bg-white shadow-md">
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
