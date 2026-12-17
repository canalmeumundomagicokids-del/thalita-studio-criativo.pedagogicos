import { FILTER_OPTIONS } from '../types.ts';
import type { FilterOption } from '../types.ts';

interface CategoryFilterBarProps {
  selectedCategory: FilterOption;
  onSelectCategory: (category: FilterOption) => void;
  totalCount: number;
  categoryCounts: Record<string, number>;
}

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  totalCount,
  categoryCounts,
}: CategoryFilterBarProps) {
  return (
    <section aria-label="Categorias de habilidades" className="bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-4 mb-2.5">
          <h2 className="text-sm font-semibold text-slate-700">
            Filtrar por categoria de habilidade
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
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
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-sky-50 hover:border-sky-200 hover:text-sky-900'
                }`}
              >
                <span>{option}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? 'text-sky-100' : 'text-slate-400'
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
