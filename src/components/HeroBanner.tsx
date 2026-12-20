import { ArrowDown, MessageCircle, Package, Scissors, Sparkles, Timer } from 'lucide-react';
import { CUSTOM_QUOTE_WHATSAPP_URL, WHATSAPP_QUOTE_URL } from '../utils/pricing.ts';

interface HeroBannerProps {
  onExploreCatalog: () => void;
}

export function HeroBanner({ onExploreCatalog }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FBF8F3] to-[#F6EDE4]/60 border-b border-[#EADFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Tagline com selo de acolhimento */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C57B57]/10 border border-[#C57B57]/20 text-[#C57B57] text-xs font-bold w-fit mb-3.5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Materiais Pedagógicos Plastificados com Velcro</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#3E2F26] leading-[1.18] text-balance">
              Recursos Pedagógicos Interativos para Estimular a Autonomia e o Aprendizado
            </h1>

            <p className="mt-3.5 text-sm sm:text-base text-[#7A685D] leading-relaxed max-w-2xl">
              Nossos recursos são divididos por categorias pedagógicas especializadas: Alfabetização,
              Autismo / TEA, Rotina Visual, Coordenação Motora, Pareamento, Cores e Formas, Vida Diária (AVDs),
              Inglês Lúdico e Apostilas Digitais em PDF — feitos com carinho e acabamento durável.
            </p>

            {/* Selos de destaque da loja */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#EADFD3] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#3E2F26] shadow-2xs">
                <Package className="w-4 h-4 text-[#C57B57] shrink-0" />
                <span>Enviado para Todo o Brasil</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#EADFD3] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#3E2F26] shadow-2xs">
                <Timer className="w-4 h-4 text-[#B88E4A] shrink-0" />
                <span>Confecção: 10 Dias Úteis</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#EADFD3] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#3E2F26] shadow-2xs">
                <Scissors className="w-4 h-4 text-[#C57B57] shrink-0" />
                <span>Plastificado com Velcro</span>
              </div>
            </div>

            {/* Ações principais do Hero */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#C57B57] text-white text-xs sm:text-sm font-extrabold hover:bg-[#AC623F] transition-all shadow-[0_4px_12px_rgba(197,123,87,0.3)] cursor-pointer whitespace-nowrap"
              >
                <span>Ver Catálogo Completo</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href={CUSTOM_QUOTE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#FFFFFF] border border-[#EADFD3] text-[#3E2F26] text-xs sm:text-sm font-bold hover:border-[#C57B57] hover:text-[#C57B57] transition-all shadow-2xs whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C57B57]" />
                <span>Orçamento com Nome/Foto</span>
              </a>
            </div>
          </div>

          {/* Imagem do Ateliê */}
          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden border-4 border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_8px_24px_rgba(62,47,38,0.08)]">
              <img
                src="/src/assets/images/hero_pedagogical_studio_1797471137845.jpg"
                alt="Ateliê de produção de recursos pedagógicos plastificados Thalita Studio Criativo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-bold drop-shadow-sm">
                  ✂️ Confecção artesanal com acabamento de alta resistência em Polaseal
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
