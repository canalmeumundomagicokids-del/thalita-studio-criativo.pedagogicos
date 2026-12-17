import { Brain, MessageCircle, Puzzle, Search, ShoppingBag, Star, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../utils/pricing.ts';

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
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_16px_rgba(15,23,42,0.05)]">
      <div className="h-1.5 w-full bg-gradient-to-r from-sky-400 via-emerald-400 via-50% via-amber-300 to-violet-400" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 h-14 sm:h-16">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 text-left min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg"
          >
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-sky-100 via-amber-50 to-violet-100 border border-sky-200/80 shrink-0 relative"
              aria-hidden="true"
            >
              <Puzzle className="w-5 h-5 text-sky-600 -translate-x-1" />
              <Brain className="w-4 h-4 text-[#C84335] translate-x-1.5 translate-y-1.5 absolute" />
              <Star className="w-2.5 h-2.5 text-amber-500 fill-amber-400 -translate-y-2.5 translate-x-2 absolute" />
            </span>
            <span className="font-extrabold text-sm sm:text-base lg:text-lg tracking-tight text-slate-900 truncate whitespace-nowrap">
              Thalita Criativa • Recursos Pedagógicos
            </span>
          </button>

          {!isAdminRoute && (
            <div className="hidden md:flex flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="O que você está buscando? Ex: rotina visual, alfabetização, emoções..."
                  aria-label="Buscar recursos pedagógicos"
                  className="w-full h-10 pl-10 pr-9 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Limpar busca"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
              title="Atendimento via WhatsApp"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 hover:bg-emerald-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <MessageCircle className="w-5 h-5" />
            </a>

            {!isAdminRoute && (
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
                className="relative inline-flex items-center gap-2 h-10 px-3.5 rounded-xl bg-[#C84335] text-white text-sm font-bold hover:bg-[#B4382B] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84335] focus-visible:ring-offset-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Carrinho</span>
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-white/20 text-xs font-bold tabular-nums">
                  {cartCount}
                </span>
              </button>
            )}
          </div>
        </div>

        {!isAdminRoute && (
          <div className="pb-2.5 md:hidden">
            <div className="relative w-full">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="O que você está buscando? Ex: rotina visual, alfabetização, emoções..."
                aria-label="Buscar recursos pedagógicos"
                className="w-full h-10 pl-9 pr-9 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
