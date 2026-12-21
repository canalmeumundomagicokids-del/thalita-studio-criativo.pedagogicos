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
      aria-label="Carrossel de Categorias Compacto Mobile"
      className="w-full bg-white border-b border-[#FFB36B]/20 py-2.5 sm:py-4 shadow-2xs"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xs" aria-hidden="true">
              🎨
            </span>
            <h2 className="font-['Fredoka'] text-xs sm:text-sm font-bold text-[#3E2F26]">
              Categorias Pedagógicas
            </h2>
          </div>
          <span className="font-['Fredoka'] text-[11px] font-semibold text-[#7A685D] tabular-nums">
            {totalCount} itens
          </span>
        </div>

        {/* Carrossel horizontal deslizável com círculos menores (48px no celular) */}
        <div className="flex items-start gap-2.5 sm:gap-4 overflow-x-auto no-scrollbar py-1 px-0.5">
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
                <div
                  className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-200 border-2 ${
                    isActive
                      ? `${item.activeBg} text-white shadow-xs scale-105 ring-2 ring-[#FF85B3]/30`
                      : 'text-[#3E2F26] group-hover:scale-102 shadow-2xs'
                  }`}
                  style={{
                    backgroundColor: isActive ? undefined : item.bgPastel,
                    borderColor: item.borderColor,
                    color: isActive ? '#FFFFFF' : item.colorHex,
                  }}
                >
                  <Icon className="w-5 h-5 sm:w-7 sm:h-7 stroke-[2]" />
                </div>

                <span
                  className={`mt-1.5 font-['Fredoka'] text-[9px] sm:text-[11px] font-bold text-center leading-[1.15] max-w-[70px] sm:max-w-[90px] break-words whitespace-normal transition-colors ${
                    isActive
                      ? 'text-[#FF85B3] font-extrabold'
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
