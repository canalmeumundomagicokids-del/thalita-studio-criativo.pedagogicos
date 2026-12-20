import { ArrowDown, MessageCircle, Package, Scissors, Sparkles, Timer } from 'lucide-react';
import { CUSTOM_QUOTE_WHATSAPP_URL } from '../utils/pricing.ts';

interface HeroBannerProps {
  onExploreCatalog: () => void;
}

export function HeroBanner({ onExploreCatalog }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F5] to-[#FFF0F6]/40 border-b border-[#FFB36B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Tagline alegre estilo adesivo infantil Candy Colors */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF0F6] border border-[#FF85B3]/35 text-[#FF85B3] font-['Fredoka'] text-xs font-bold w-fit mb-3.5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FF85B3]" />
              <span>Materiais Pedagógicos Plastificados com Velcro</span>
              <span className="text-sm">💖</span>
            </div>

            <h1 className="font-['Fredoka'] text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#3E2F26] leading-[1.18] text-balance">
              Recursos Pedagógicos Interativos para Estimular a Autonomia e o Aprendizado
            </h1>

            <p className="mt-2 font-['Caveat'] text-lg sm:text-xl text-[#FF85B3] font-bold">
              ✨ Feitos à mão com muito carinho e cuidado para crianças autistas (TEA), famílias e escolas!
            </p>

            <p className="mt-2 text-xs sm:text-sm text-[#7A685D] leading-relaxed max-w-2xl font-['Nunito']">
              Nossos recursos são divididos por categorias pedagógicas especializadas: Alfabetização,
              Autismo / TEA, Rotina Visual, Coordenação Motora, Pareamento, Cores e Formas, Vida Diária (AVDs),
              Inglês Lúdico e Apostilas em PDF — com alta durabilidade e cantos arredondados seguros.
            </p>

            {/* Selos de destaque da loja em Candy Colors */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#80D4FF]/35 rounded-2xl px-3.5 py-2.5 text-xs font-['Fredoka'] font-semibold text-[#3E2F26] shadow-2xs">
                <Package className="w-4 h-4 text-[#80D4FF] shrink-0 stroke-[2.2]" />
                <span>Enviado para Todo o Brasil</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#FFE066] rounded-2xl px-3.5 py-2.5 text-xs font-['Fredoka'] font-semibold text-[#3E2F26] shadow-2xs">
                <Timer className="w-4 h-4 text-[#E5BF20] shrink-0 stroke-[2.2]" />
                <span>Confecção: 10 Dias Úteis</span>
              </div>
              <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#8CE9D4] rounded-2xl px-3.5 py-2.5 text-xs font-['Fredoka'] font-semibold text-[#3E2F26] shadow-2xs">
                <Scissors className="w-4 h-4 text-[#48CDB0] shrink-0 stroke-[2.2]" />
                <span>Plastificado com Velcro</span>
              </div>
            </div>

            {/* Ações principais do Hero */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#FF85B3] hover:bg-[#F06A9E] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_4px_14px_rgba(255,133,179,0.35)] cursor-pointer whitespace-nowrap hover:scale-102"
              >
                <span>Ver Catálogo Completo</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              {/* Botão WhatsApp em Verde Oficial #25D366 */}
              <a
                href={CUSTOM_QUOTE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] whitespace-nowrap hover:scale-102"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>Orçamento com Nome/Foto</span>
              </a>
            </div>
          </div>

          {/* Imagem do Ateliê com moldura alegre */}
          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden border-4 border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_10px_28px_rgba(255,133,179,0.12)]">
              <img
                src="/src/assets/images/hero_pedagogical_studio_1797471137845.jpg"
                alt="Ateliê de produção de recursos pedagógicos plastificados Thalita Studio Criativo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-['Fredoka'] font-semibold drop-shadow-sm flex items-center gap-1.5">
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
