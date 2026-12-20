import {
  BookOpen,
  Calendar,
  CircleDot,
  Copy,
  FileDown,
  Globe,
  Hand,
  Home,
  Layers,
  Puzzle,
} from 'lucide-react';
import { CATEGORY_FILTERS } from '../types.ts';
import type { CategoryFilter, FilterOption } from '../types.ts';

interface CategoryFilterBarProps {
  selectedCategory: FilterOption;
  onSelectCategory: (category: FilterOption) => void;
  totalCount: number;
  categoryCounts: Record<string, number>;
}

interface CategoryConfig {
  label: CategoryFilter;
  subtext: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORY_CONFIGS: CategoryConfig[] = [
  { label: 'TODOS', subtext: 'Todos', icon: Layers },
  { label: 'ALFABETIZAÇÃO', subtext: 'Letras e Sons', icon: BookOpen },
  { label: 'AUTISMO / TEA', subtext: 'Inclusão e Apoio', icon: Puzzle },
  { label: 'ROTINA VISUAL', subtext: 'Previsibilidade', icon: Calendar },
  { label: 'COORDENAÇÃO MOTORA', subtext: 'Grafomotor', icon: Hand },
  { label: 'PAREAMENTO', subtext: 'Sombras e Pares', icon: Copy },
  { label: 'CORES E FORMAS', subtext: 'Classificação', icon: CircleDot },
  { label: 'VIDA DIÁRIA (AVDs)', subtext: 'Autonomia', icon: Home },
  { label: 'INGLÊS LÚDICO', subtext: 'Bilíngue Kids', icon: Globe },
  { label: 'MATERIAIS EM PDF', subtext: 'Download Rápido', icon: FileDown },
];

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  totalCount,
  categoryCounts,
}: CategoryFilterBarProps) {
  return (
    <nav
      aria-label="Carrossel de Categorias Pedagógicas"
      className="w-full bg-[#FFFFFF] border-b border-[#EADFD3] py-4 sm:py-6 shadow-[0_1px_4px_rgba(62,47,38,0.02)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C57B57]" aria-hidden="true" />
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#3E2F26]">
              Categorias Pedagógicas
            </h2>
          </div>
          <span className="text-[11px] sm:text-xs font-semibold text-[#7A685D] tabular-nums">
            {totalCount} recursos no catálogo
          </span>
        </div>

        {/* Linha horizontal com botões circulares delicados */}
        <div className="flex items-start gap-4 sm:gap-6 overflow-x-auto no-scrollbar py-2 px-1">
          {CATEGORY_CONFIGS.map((item) => {
            const isActive =
              selectedCategory === item.label ||
              (item.label === 'TODOS' && selectedCategory === 'Todos os Produtos');
            const Icon = item.icon;
            const count =
              item.label === 'TODOS' ? totalCount : categoryCounts[item.label] ?? 0;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectCategory(item.label)}
                aria-pressed={isActive}
                className="group flex flex-col items-center shrink-0 cursor-pointer focus-visible:outline-none text-left"
              >
                {/* Círculo delicado com borda terracota/dourada */}
                <div
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-200 border-2 ${
                    isActive
                      ? 'border-[#C57B57] bg-gradient-to-br from-[#C57B57] to-[#AC623F] text-white shadow-[0_4px_12px_rgba(197,123,87,0.35)] scale-105 ring-4 ring-[#C57B57]/15'
                      : 'border-[#EADFD3] bg-[#FBF8F3] text-[#7A685D] group-hover:border-[#B88E4A] group-hover:text-[#C57B57] group-hover:bg-white group-hover:scale-102 shadow-2xs'
                  }`}
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.8]" />
                  {count > 0 && !isActive && (
                    <span className="absolute -top-1 -right-1 min-w-[17px] h-4.5 px-1 rounded-full bg-white border border-[#EADFD3] text-[9px] font-extrabold text-[#7A685D] tabular-nums flex items-center justify-center shadow-2xs">
                      {count}
                    </span>
                  )}
                </div>

                {/* Nome em caixa alta abaixo */}
                <span
                  className={`mt-2 text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase text-center max-w-[80px] sm:max-w-[90px] leading-tight transition-colors line-clamp-2 ${
                    isActive
                      ? 'text-[#C57B57]'
                      : 'text-[#3E2F26] group-hover:text-[#C57B57]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
