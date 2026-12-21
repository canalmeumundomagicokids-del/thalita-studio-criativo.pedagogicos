import { ArrowDown, MessageCircle, Package, Scissors, Sparkles, Timer } from 'lucide-react';
import { WHATSAPP_QUOTE_URL } from '../utils/pricing.ts';

interface HeroBannerProps {
  onExploreCatalog: () => void;
  founderPhoto?: string | null;
  institutionalBanner?: string | null;
}

export function HeroBanner({
  onExploreCatalog,
  founderPhoto,
  institutionalBanner,
}: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#E8F7FF] via-[#FFF9F5] to-[#E6FFF7] border-b border-[#FFB36B]/25 py-6 sm:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3 sm:space-y-4">
            {/* Tagline alegre */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FF85B3]/35 text-[#FF85B3] font-['Fredoka'] text-xs font-bold w-fit shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FF85B3]" />
              <span>Materiais Pedagógicos Plastificados com Velcro</span>
              <span>💖</span>
            </div>

            {/* Título com Fredoka e efeitos multicoloridos */}
            <h1 className="font-['Fredoka'] text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.2] text-balance">
              <span className="text-[#FF6B9D]">Recursos</span>{' '}
              <span className="text-[#FFB703]">Pedagógicos</span>{' '}
              <span className="text-[#00B4D8]">Interativos</span>{' '}
              <span className="text-[#3A86FF]">para</span>{' '}
              <span className="text-[#9B5DE5]">Estimular</span>{' '}
              <span className="text-[#FF6B9D]">a</span>{' '}
              <span className="text-[#00B4D8]">Autonomia!</span>
            </h1>

            <p className="font-['Caveat'] text-lg sm:text-xl text-[#FF6B9D] font-bold">
              ✨ Feitos à mão com muito carinho e cuidado para crianças autistas (TEA), famílias e escolas!
            </p>

            <p className="text-xs sm:text-sm text-[#4A4E69] leading-relaxed max-w-2xl font-['Nunito']">
              Nossos recursos são divididos por categorias pedagógicas especializadas: Alfabetização,
              Autismo / TEA, Rotina Visual, Coordenação Motora, Pareamento, Cores e Formas, Vida Diária (AVDs),
              Inglês Lúdico e Apostilas em PDF — com alta durabilidade e cantos arredondados seguros.
            </p>

            {/* Selos de destaque da loja */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="flex flex-col sm:flex-row items-center gap-1.5 bg-white/90 border border-[#80D4FF]/40 rounded-2xl p-2.5 text-[11px] sm:text-xs font-['Fredoka'] font-bold text-[#4A4E69] text-center sm:text-left shadow-2xs">
                <Package className="w-4 h-4 text-[#00B4D8] shrink-0" />
                <span>Enviado Todo o Brasil</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-1.5 bg-white/90 border border-[#FFE066] rounded-2xl p-2.5 text-[11px] sm:text-xs font-['Fredoka'] font-bold text-[#4A4E69] text-center sm:text-left shadow-2xs">
                <Timer className="w-4 h-4 text-[#FFB703] shrink-0" />
                <span>10 Dias Úteis</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-1.5 bg-white/90 border border-[#8CE9D4]/60 rounded-2xl p-2.5 text-[11px] sm:text-xs font-['Fredoka'] font-bold text-[#4A4E69] text-center sm:text-left shadow-2xs">
                <Scissors className="w-4 h-4 text-[#00B4D8] shrink-0" />
                <span>Velcro e Polaseal</span>
              </div>
            </div>

            {/* Ações principais do Hero */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FF6B9D] hover:bg-[#F06A9E] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_4px_14px_rgba(255,107,157,0.35)] cursor-pointer whitespace-nowrap hover:scale-102"
              >
                <span>Ver Catálogo Completo</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href={WHATSAPP_QUOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-['Fredoka'] font-bold transition-all shadow-[0_3px_10px_rgba(37,211,102,0.3)] whitespace-nowrap hover:scale-102"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>Orçamento WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            {institutionalBanner ? (
              <div className="rounded-[24px] overflow-hidden border-4 border-white bg-white p-1.5 shadow-[0_10px_28px_rgba(0,180,216,0.12)]">
                <img
                  src={institutionalBanner}
                  alt="Thalita Studio Criativo • Mãe Atípica & Empreendedora • Quem Somos"
                  className="w-full h-auto object-contain rounded-[20px] block"
                />
              </div>
            ) : (
              <div className="relative h-60 sm:h-72 lg:h-92 rounded-3xl overflow-hidden border-4 border-white bg-white shadow-[0_10px_28px_rgba(0,180,216,0.12)]">
                {founderPhoto ? (
                  <img
                    src={founderPhoto}
                    alt="Thalita - Fundadora da Thalita Studio Criativo"
                    className="w-full h-full object-cover object-[center_top]"
                  />
                ) : (
                  <img
                    src="/src/assets/images/products/prod-56d5159a.jpg"
                    alt="Recursos pedagógicos plastificados artesanais Thalita Studio Criativo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-3.5">
                  <span className="text-white text-xs sm:text-sm font-['Fredoka'] font-semibold drop-shadow-sm">
                    {founderPhoto
                      ? '💖 Thalita • Mãe atípica & idealizadora do Studio'
                      : '✂️ Confecção artesanal com acabamento em Polaseal'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
