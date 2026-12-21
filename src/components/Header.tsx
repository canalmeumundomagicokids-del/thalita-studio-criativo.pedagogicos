import { MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#FFB36B]/25 shadow-[0_3px_12px_rgba(255,133,179,0.06)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        {/* Linha 1 no mobile: Logo + Nome compacto + Botões sociais + WhatsApp + Carrinho */}
        <div className="flex items-center justify-between gap-2 h-14 sm:h-18">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2 text-left shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF85B3] rounded-xl group min-w-0"
          >
            <div
              className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#FF85B3] via-[#FFB36B] to-[#FFE066] p-0.5 shadow-2xs flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center">
                <span className="font-['Fredoka'] font-bold text-base sm:text-xl text-[#FF85B3] leading-none">
                  T
                </span>
                <span className="text-[6px] sm:text-[7px] font-extrabold text-[#FFB36B] uppercase font-['Fredoka'] -mt-0.5">
                  ST
                </span>
              </div>
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-['Fredoka'] font-bold text-base sm:text-xl text-[#FF85B3] tracking-tight leading-none truncate">
                Thalita Studio Criativo
              </span>
              <span className="font-['Fredoka'] text-[9px] sm:text-[10px] font-semibold text-[#7A685D] uppercase tracking-wider truncate">
                Materiais Pedagógicos
              </span>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={PINTEREST_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Pinterest"
              className="hidden md:inline-flex items-center gap-1 h-8 px-2.5 rounded-full border border-[#FF85B3]/35 bg-[#FFF9F5] text-[#7A685D] text-xs font-['Fredoka'] font-semibold hover:text-[#FF85B3]"
            >
              <span>📌</span>
              <span>Pinterest</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
              className="hidden lg:inline-flex items-center gap-1 h-8 px-2.5 rounded-full border border-[#80D4FF]/35 bg-[#FFF9F5] text-[#7A685D] text-xs font-['Fredoka'] font-semibold hover:text-[#80D4FF]"
            >
              <span>📸</span>
              <span>@big.artes.digitais</span>
            </a>

            <a
              href={WHATSAPP_QUOTE_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Orçamento WhatsApp"
              className="inline-flex items-center gap-1 h-8 sm:h-9 px-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-['Fredoka'] font-bold shadow-2xs transition-transform hover:scale-102"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white text-[#25D366]" />
              <span className="hidden xs:inline">WhatsApp</span>
              <span className="inline xs:hidden">Zap</span>
            </a>

            {!isAdminRoute && (
              <button
                type="button"
                onClick={onOpenCart}
                aria-label="Carrinho"
                className="relative inline-flex items-center gap-1 h-8 sm:h-9 px-3 rounded-full bg-[#FF85B3] text-white text-xs font-['Fredoka'] font-bold hover:bg-[#F06A9E] transition-colors cursor-pointer shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Carrinho</span>
                <span className="inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-white text-[#FF85B3] text-[10px] font-extrabold tabular-nums">
                  {cartCount}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Linha 2 no mobile: Barra de busca compacta logo abaixo */}
        {!isAdminRoute && (
          <div className="pb-2.5 pt-0.5">
            <div className="relative w-full">
              <Search
                className="w-3.5 h-3.5 text-[#FFB36B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="O que você procura? (alfabetização, rotina, TEA, pareamento...)"
                aria-label="Buscar recursos pedagógicos"
                className="w-full h-9 pl-9 pr-8 text-xs bg-[#FFF9F5] border border-[#FFB36B]/30 rounded-full text-[#3E2F26] placeholder:text-[#7A685D]/70 focus:bg-white focus:outline-none focus:border-[#FF85B3] focus:ring-2 focus:ring-[#FF85B3]/20 font-['Nunito']"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A685D] hover:text-[#FF85B3]"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
