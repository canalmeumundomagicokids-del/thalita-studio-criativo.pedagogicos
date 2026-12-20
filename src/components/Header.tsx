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
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#EADFD3] shadow-[0_2px_14px_rgba(62,47,38,0.04)]">
      {/* Barra sutil de topo em tons de terracota e dourado */}
      <div className="h-1 w-full bg-gradient-to-r from-[#C57B57] via-[#B88E4A] to-[#C57B57]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 h-16 sm:h-20">
          {/* Logo circular com selo + nome da marca */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-3 text-left min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C57B57] rounded-xl py-1 group"
          >
            {/* Selo circular da marca com monograma elegante */}
            <div
              className="relative w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-gradient-to-br from-[#FBF8F3] via-white to-[#F6EDE4] border-2 border-[#B88E4A]/80 shadow-[0_2px_8px_rgba(184,142,74,0.15)] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
              aria-hidden="true"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-dashed border-[#C57B57]/50 flex flex-col items-center justify-center">
                <span className="font-serif font-bold text-base sm:text-lg text-[#C57B57] leading-none">
                  T
                </span>
                <span className="text-[7px] sm:text-[8px] font-bold tracking-widest text-[#B88E4A] uppercase -mt-0.5">
                  STUDIO
                </span>
              </div>
            </div>

            {/* Nome da Marca com tipografia oficial serifada */}
            <div className="flex flex-col min-w-0">
              <span className="font-serif font-bold text-xl sm:text-2xl text-[#C57B57] tracking-tight leading-tight group-hover:text-[#AC623F] transition-colors">
                Thalita
              </span>
              <span className="text-[9px] sm:text-[11px] font-extrabold tracking-[0.16em] sm:tracking-[0.2em] text-[#7A685D] uppercase whitespace-nowrap">
                STUDIO CRIATIVO • PEDAGÓGICOS
              </span>
            </div>
          </button>

          {/* Barra de busca central arredondada */}
          {!isAdminRoute && (
            <div className="hidden lg:flex flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <Search
                  className="w-4 h-4 text-[#7A685D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="O que você procura? (alfabetização, rotina, TEA, pareamento...)"
                  aria-label="Buscar recursos pedagógicos"
                  className="w-full h-10 pl-10 pr-9 text-xs sm:text-sm bg-[#FBF8F3] border border-[#EADFD3] rounded-full text-[#3E2F26] placeholder:text-[#7A685D]/80 focus:bg-white focus:outline-none focus:border-[#C57B57] focus:ring-2 focus:ring-[#C57B57]/15 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Limpar busca"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A685D] hover:text-[#3E2F26]"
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
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[#EADFD3] bg-[#FBF8F3] text-[#7A685D] text-xs font-bold hover:text-[#C57B57] hover:border-[#C57B57]/50 hover:bg-white transition-all shadow-2xs whitespace-nowrap"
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
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[#EADFD3] bg-[#FBF8F3] text-[#7A685D] text-xs font-bold hover:text-[#C57B57] hover:border-[#C57B57]/50 hover:bg-white transition-all shadow-2xs whitespace-nowrap"
            >
              <span aria-hidden="true">📸</span>
              <span>@big.artes.digitais</span>
            </a>

            {/* Botão Orçamento WhatsApp (destacado em terracota claro) */}
            <a
              href={WHATSAPP_QUOTE_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Fazer orçamento pelo WhatsApp"
              className="inline-flex items-center gap-1.5 h-9 px-3 sm:px-3.5 rounded-full border border-[#C57B57]/40 bg-[#C57B57]/10 text-[#C57B57] text-xs font-bold hover:bg-[#C57B57] hover:text-white transition-all shadow-2xs whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">Orçamento WhatsApp</span>
              <span className="inline xs:hidden sm:hidden">WhatsApp</span>
            </a>

            {/* Botão do Carrinho */}
            {!isAdminRoute && (
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
                className="relative inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#C57B57] text-white text-xs font-bold hover:bg-[#AC623F] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C57B57]"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Carrinho</span>
                <span className="inline-flex items-center justify-center min-w-[18px] h-4.5 px-1 rounded-full bg-white text-[#C57B57] text-[10px] font-extrabold tabular-nums">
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
                className="w-4 h-4 text-[#7A685D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="O que você procura? (alfabetização, rotina, TEA, pareamento...)"
                aria-label="Buscar recursos pedagógicos"
                className="w-full h-10 pl-10 pr-9 text-xs sm:text-sm bg-[#FBF8F3] border border-[#EADFD3] rounded-full text-[#3E2F26] placeholder:text-[#7A685D]/80 focus:bg-white focus:outline-none focus:border-[#C57B57] focus:ring-2 focus:ring-[#C57B57]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A685D] hover:text-[#3E2F26]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Links sociais compactos no mobile */}
            <div className="flex items-center justify-center gap-2 pt-2 sm:hidden text-[11px] font-semibold text-[#7A685D]">
              <a
                href={PINTEREST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C57B57]"
              >
                📌 Pinterest
              </a>
              <span className="text-[#EADFD3]">·</span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C57B57]"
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
