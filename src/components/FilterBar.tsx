import clsx from 'clsx';
import { Search } from 'lucide-react';
import { FilterType } from '@/types';

type FilterBarProps = {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  search: string;
  setSearch: (s: string) => void;
  categoryFilter: string;
  setCategoryFilter: (c: string) => void;
  categories: string[];
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const filterTabs: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  setFilter,
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  categories,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="mb-4 space-y-3">
      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-100 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-brand shadow-sm"
        />
      </div>

      {/* Filter tabs + clear */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex bg-white border border-slate-100 rounded-xl p-1 shadow-sm">
          {filterTabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                filter === tab.value
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              {tab.label}
              {tab.value === 'active' && activeCount > 0 && (
                <span className="ml-1.5 bg-indigo-100 text-brand text-xs px-1.5 py-0.5 rounded-full">
                  {activeCount}
                </span>
              )}
              {tab.value === 'completed' && completedCount > 0 && (
                <span className="ml-1.5 bg-indigo-100 text-brand text-xs px-1.5 py-0.5 rounded-full">
                  {completedCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-xs text-slate-400 hover:text-red-500 transition-colors"
          >
            Clear completed
          </button>
        )}
      </div>

      {/* Category filter */}
      {categories.length > 1 && (
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={clsx(
                'px-3 py-1 rounded-full text-xs font-medium border transition-all capitalize',
                categoryFilter === cat
                  ? 'bg-brand text-white border-brand'
                  : 'bg-white text-slate-500 border-slate-200 hover:border-brand hover:text-brand'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
