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
import type { CategoryFilter, FilterOption } from '../types.ts';

interface CategoryFilterBarProps {
  selectedCategory: FilterOption;
  onSelectCategory: (category: FilterOption) => void;
  totalCount: number;
  categoryCounts: Record<string, number>;
}

interface CategoryColorConfig {
  label: CategoryFilter;
  icon: React.ComponentType<{ className?: string }>;
  colorHex: string;
  bgPastel: string;
  borderColor: string;
  activeBg: string;
}

const CATEGORY_ITEMS: CategoryColorConfig[] = [
  {
    label: 'TODOS',
    icon: Layers,
    colorHex: '#FF85B3',
    bgPastel: '#FFF0F6',
    borderColor: '#FF85B3',
    activeBg: 'bg-[#FF85B3]',
  },
  {
    label: 'ALFABETIZAÇÃO',
    icon: BookOpen,
    colorHex: '#FFB36B',
    bgPastel: '#FFF6EE',
    borderColor: '#FFB36B',
    activeBg: 'bg-[#FFB36B]',
  },
  {
    label: 'AUTISMO / TEA',
    icon: Puzzle,
    colorHex: '#80D4FF',
    bgPastel: '#F0FAFF',
    borderColor: '#80D4FF',
    activeBg: 'bg-[#80D4FF]',
  },
  {
    label: 'ROTINA VISUAL',
    icon: Calendar,
    colorHex: '#E5BF20',
    bgPastel: '#FFFDEB',
    borderColor: '#FFE066',
    activeBg: 'bg-[#E5BF20]',
  },
  {
    label: 'COORDENAÇÃO MOTORA',
    icon: Hand,
    colorHex: '#48CDB0',
    bgPastel: '#F0FCF9',
    borderColor: '#8CE9D4',
    activeBg: 'bg-[#48CDB0]',
  },
  {
    label: 'PAREAMENTO',
    icon: Copy,
    colorHex: '#B285FF',
    bgPastel: '#F8F3FF',
    borderColor: '#C299FF',
    activeBg: 'bg-[#B285FF]',
  },
  {
    label: 'CORES E FORMAS',
    icon: CircleDot,
    colorHex: '#FF85B3',
    bgPastel: '#FFF0F6',
    borderColor: '#FF85B3',
    activeBg: 'bg-[#FF85B3]',
  },
  {
    label: 'VIDA DIÁRIA (AVDs)',
    icon: Home,
    colorHex: '#48CDB0',
    bgPastel: '#F0FCF9',
    borderColor: '#8CE9D4',
    activeBg: 'bg-[#48CDB0]',
  },
  {
    label: 'INGLÊS LÚDICO',
    icon: Globe,
    colorHex: '#80D4FF',
    bgPastel: '#F0FAFF',
    borderColor: '#80D4FF',
    activeBg: 'bg-[#80D4FF]',
  },
  {
    label: 'MATERIAIS EM PDF',
    icon: FileDown,
    colorHex: '#FFB36B',
    bgPastel: '#FFF6EE',
    borderColor: '#FFB36B',
    activeBg: 'bg-[#FFB36B]',
  },
];

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  totalCount,
}: CategoryFilterBarProps) {
  return (
    <nav
      aria-label="Carrossel de Categorias Pedagógicas Candy Colors"
      className="w-full bg-[#FFFFFF] border-b border-[#FFB36B]/20 py-4 sm:py-5 shadow-[0_2px_10px_rgba(255,133,179,0.04)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-base" aria-hidden="true">
              🎨
            </span>
            <h2 className="font-['Fredoka'] text-sm sm:text-base font-bold text-[#3E2F26] tracking-wide">
              Categorias Pedagógicas
            </h2>
            <span className="font-['Caveat'] text-base sm:text-lg text-[#FF85B3] font-bold hidden sm:inline">
              · escolha a habilidade desejada!
            </span>
          </div>

          <span className="font-['Fredoka'] text-xs font-semibold text-[#7A685D] tabular-nums">
            {totalCount} recursos disponíveis
          </span>
        </div>

        {/* Linha horizontal com botões circulares coloridos Candy Colors */}
        <div className="flex items-start gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-2 px-1">
          {CATEGORY_ITEMS.map((item) => {
            const isActive =
              selectedCategory === item.label ||
              (item.label === 'TODOS' && selectedCategory === 'Todos os Produtos');
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectCategory(item.label)}
                aria-pressed={isActive}
                className="group flex flex-col items-center shrink-0 cursor-pointer focus-visible:outline-none"
              >
                {/* Círculo delicado Candy Colors - SEM NENHUM NÚMERO */}
                <div
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-200 border-2.5 ${
                    isActive
                      ? `${item.activeBg} text-white shadow-[0_6px_16px_rgba(255,133,179,0.35)] scale-108 ring-4 ring-[#FF85B3]/25`
                      : 'text-[#3E2F26] group-hover:scale-105 shadow-2xs'
                  }`}
                  style={{
                    backgroundColor: isActive ? undefined : item.bgPastel,
                    borderColor: item.borderColor,
                    color: isActive ? '#FFFFFF' : item.colorHex,
                  }}
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />
                </div>

                {/* Nome abaixo com largura ajustada para NUNCA cortar nenhuma letra */}
                <span
                  className={`mt-2 font-['Fredoka'] text-[10px] sm:text-[11px] font-bold text-center leading-[1.2] max-w-[84px] sm:max-w-[96px] break-words whitespace-normal transition-colors ${
                    isActive
                      ? 'text-[#FF85B3] font-extrabold scale-102'
                      : 'text-[#3E2F26] group-hover:text-[#FF85B3]'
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
