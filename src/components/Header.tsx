import { Heart, MessageCircle, Search, ShoppingBag, Sparkles, Star, X } from 'lucide-react';
import {
  INSTAGRAM_URL,
  PINTEREST_URL,
  WHATSAPP_QUOTE_URL,
} from '../utils/pricing.ts';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  isAdminRoute: boolean;
  onNavigateHome: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  isAdminRoute,
  onNavigateHome,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#FFB36B]/25 shadow-[0_4px_16px_rgba(255,133,179,0.06)]">
      {/* Faixa decorativa ondulada no topo estilo glacê rosa pastel #FF85B3 */}
      <div className="relative w-full overflow-hidden leading-none z-10">
        <div className="h-2 w-full bg-[#FF85B3]" />
        <svg
          viewBox="0 0 1200 12"
          preserveAspectRatio="none"
          className="w-full h-2.5 text-[#FF85B3] fill-current block"
          aria-hidden="true"
        >
          <path d="M0,0 Q30,12 60,0 Q90,12 120,0 Q150,12 180,0 Q210,12 240,0 Q270,12 300,0 Q330,12 360,0 Q390,12 420,0 Q450,12 480,0 Q510,12 540,0 Q570,12 600,0 Q630,12 660,0 Q690,12 720,0 Q750,12 780,0 Q810,12 840,0 Q870,12 900,0 Q930,12 960,0 Q990,12 1020,0 Q1050,12 1080,0 Q1110,12 1140,0 Q1170,12 1200,0 L1200,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6">
        <div className="flex items-center justify-between gap-2 sm:gap-4 h-16 sm:h-20">
          {/* Logo circular com selo lúdico + nome da marca com fonte Fredoka arredondada */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 sm:gap-3 text-left shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF85B3] rounded-2xl py-1 group mr-auto sm:mr-2"
          >
            {/* Selo circular lúdico estilo adesivo infantil Candy Colors */}
            <div
              className="relative w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br from-[#FF85B3] via-[#FFB36B] to-[#FFE066] p-0.5 shadow-[0_3px_10px_rgba(255,133,179,0.3)] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
              aria-hidden="true"
            >
              <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center relative overflow-hidden">
                <span className="font-['Fredoka'] font-bold text-xl sm:text-2xl text-[#FF85B3] leading-none drop-shadow-2xs">
                  T
                </span>
                <span className="text-[7px] sm:text-[8px] font-extrabold tracking-wider text-[#FFB36B] uppercase font-['Fredoka'] -mt-0.5">
                  STUDIO
                </span>
                {/* Estrelinha e coraçãozinho no selo */}
                <span className="absolute top-1 right-1 text-[8px] text-[#FFE066]">✨</span>
              </div>
            </div>

            {/* Nome da Marca com tipografia Fredoka gordinha e acolhedora */}
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-['Fredoka'] font-bold text-xl sm:text-2xl text-[#FF85B3] tracking-tight leading-none group-hover:text-[#F06A9E] transition-colors">
                  Thalita
                </span>
                <span className="text-xs text-[#FFE066] hidden sm:inline" aria-hidden="true">
                  ✨
                </span>
                <span className="text-[11px] text-[#8CE9D4] hidden sm:inline" aria-hidden="true">
                  💖
                </span>
              </div>
              <span className="font-['Fredoka'] text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#FFB36B] uppercase whitespace-nowrap mt-0.5">
                STUDIO CRIATIVO • PEDAGÓGICOS
              </span>
            </div>
          </button>

          {/* Barra de busca central arredondada Candy Colors */}
          {!isAdminRoute && (
            <div className="hidden lg:flex flex-1 max-w-sm mx-2">
              <div className="relative w-full">
                <Search
                  className="w-4 h-4 text-[#FFB36B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="O que você procura? (alfabetização, rotina, TEA, pareamento...)"
                  aria-label="Buscar recursos pedagógicos"
                  className="w-full h-10 pl-10 pr-9 text-xs sm:text-sm bg-[#FFF9F5] border border-[#FFB36B]/30 rounded-full text-[#3E2F26] placeholder:text-[#7A685D]/70 focus:bg-white focus:outline-none focus:border-[#FF85B3] focus:ring-2 focus:ring-[#FF85B3]/20 transition-all font-['Nunito']"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Limpar busca"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A685D] hover:text-[#FF85B3]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Botões do canto superior direito */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Botão Pinterest */}
            <a
              href={PINTEREST_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Acesse nosso perfil no Pinterest"
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[#FF85B3]/35 bg-[#FFF9F5] text-[#7A685D] text-xs font-['Fredoka'] font-semibold hover:text-[#FF85B3] hover:border-[#FF85B3] hover:bg-white transition-all shadow-2xs whitespace-nowrap"
            >
              <span aria-hidden="true">📌</span>
              <span>Pinterest</span>
            </a>

            {/* Botão Instagram */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Siga @big.artes.digitais no Instagram"
              className="hidden lg:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[#80D4FF]/35 bg-[#FFF9F5] text-[#7A685D] text-xs font-['Fredoka'] font-semibold hover:text-[#80D4FF] hover:border-[#80D4FF] hover:bg-white transition-all shadow-2xs whitespace-nowrap"
            >
              <span aria-hidden="true">📸</span>
              <span>@big.artes.digitais</span>
            </a>

            {/* Botão Orçamento WhatsApp (Verde Oficial WhatsApp #25D366) */}
            <a
              href={WHATSAPP_QUOTE_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Fazer orçamento pelo WhatsApp"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-['Fredoka'] font-bold transition-all shadow-[0_2px_8px_rgba(37,211,102,0.3)] hover:scale-102 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
              <span className="hidden xs:inline sm:inline">Orçamento WhatsApp</span>
              <span className="inline xs:hidden sm:hidden">WhatsApp</span>
            </a>

            {/* Botão do Carrinho */}
            {!isAdminRoute && (
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
                className="relative inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#FF85B3] text-white text-xs font-['Fredoka'] font-bold hover:bg-[#F06A9E] transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF85B3]"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Carrinho</span>
                <span className="inline-flex items-center justify-center min-w-[18px] h-4.5 px-1 rounded-full bg-white text-[#FF85B3] text-[10px] font-extrabold tabular-nums">
                  {cartCount}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Barra de busca mobile */}
        {!isAdminRoute && (
          <div className="pb-3 lg:hidden">
            <div className="relative w-full">
              <Search
                className="w-4 h-4 text-[#FFB36B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="O que você procura? (alfabetização, rotina, TEA, pareamento...)"
                aria-label="Buscar recursos pedagógicos"
                className="w-full h-10 pl-10 pr-9 text-xs sm:text-sm bg-[#FFF9F5] border border-[#FFB36B]/30 rounded-full text-[#3E2F26] placeholder:text-[#7A685D]/70 focus:bg-white focus:outline-none focus:border-[#FF85B3] focus:ring-2 focus:ring-[#FF85B3]/20 font-['Nunito']"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A685D] hover:text-[#FF85B3]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Links sociais compactos no mobile com estrelinhas */}
            <div className="flex items-center justify-center gap-3 pt-2 md:hidden text-[11px] font-['Fredoka'] font-semibold text-[#7A685D]">
              <a
                href={PINTEREST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FF85B3] transition-colors"
              >
                📌 Pinterest
              </a>
              <span className="text-[#FF85B3]/40">·</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#80D4FF] transition-colors"
              >
                📸 @big.artes.digitais
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
