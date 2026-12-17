import { FILTER_OPTIONS } from '../types.ts';
import type { FilterOption } from '../types.ts';

interface CategoryFilterBarProps {
  selectedCategory: FilterOption;
  onSelectCategory: (category: FilterOption) => void;
  totalCount: number;
  categoryCounts: Record<string, number>;
}

const FILTER_ICON: Record<FilterOption, string> = {
  'Todos os Produtos': '🛍️',
  'Alfabetização': '📚',
  'Cognição': '🧠',
  'Linguagem': '🗣️',
  'Coordenação motora': '✋',
  'Sócio emocional': '💖',
  'Ciências': '🌱',
  'Rotinas para Autistas': '🧩',
};

const FILTER_ACTIVE_STYLE: Record<FilterOption, string> = {
  'Todos os Produtos': 'bg-slate-900 text-white border-slate-900 shadow-sm',
  'Alfabetização': 'bg-amber-600 text-white border-amber-600 shadow-sm',
  'Cognição': 'bg-emerald-600 text-white border-emerald-600 shadow-sm',
  'Linguagem': 'bg-sky-600 text-white border-sky-600 shadow-sm',
  'Coordenação motora': 'bg-teal-600 text-white border-teal-600 shadow-sm',
  'Sócio emocional': 'bg-[#C84335] text-white border-[#C84335] shadow-sm',
  'Ciências': 'bg-green-700 text-white border-green-700 shadow-sm',
  'Rotinas para Autistas': 'bg-sky-700 text-white border-sky-700 shadow-sm',
};

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  totalCount,
  categoryCounts,
}: CategoryFilterBarProps) {
  return (
    <section aria-label="Categorias de habilidades" className="bg-white border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="text-sm font-bold text-slate-800">
            Escolha pela categoria de habilidade
          </h2>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {totalCount} {totalCount === 1 ? 'recurso disponível' : 'recursos disponíveis'}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible">
          {FILTER_OPTIONS.map((option) => {
            const isActive = selectedCategory === option;
            const count =
              option === 'Todos os Produtos'
                ? totalCount
                : categoryCounts[option] ?? 0;

            return (
              <button
                key={option}
                type="button"
                onClick={() => onSelectCategory(option)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? FILTER_ACTIVE_STYLE[option]
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-200 hover:text-slate-900'
                }`}
              >
                <span aria-hidden="true" className="text-base leading-none">
                  {FILTER_ICON[option]}
                </span>
                <span>{option}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? 'text-white/85' : 'text-slate-400'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
