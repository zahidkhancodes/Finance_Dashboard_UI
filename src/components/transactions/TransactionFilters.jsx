import { Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

export default function TransactionFilters({ sortField, sortDir, onSort }) {
  const { filters, updateFilter } = useApp();

  return (
    <div className="flex flex-wrap gap-3 items-end">

      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          id="search-transactions"
          type="text"
          placeholder="Search transactions…"
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-slate-800
            border border-slate-200 dark:border-slate-700 rounded-xl
            text-slate-900 dark:text-white placeholder-slate-400
            focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500
            transition-all"
        />
      </div>


      <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
        {['all', 'income', 'expense'].map((t) => (
          <button
            key={t}
            id={`filter-type-${t}`}
            onClick={() => updateFilter('type', t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all
              ${filters.type === t
                ? t === 'income' ? 'bg-emerald-500 text-white shadow'
                  : t === 'expense' ? 'bg-rose-500 text-white shadow'
                  : 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
          >
            {t}
          </button>
        ))}
      </div>


      <div className="relative">
        <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        <select
          id="filter-category"
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="pl-8 pr-8 py-2.5 text-sm bg-white dark:bg-slate-800
            border border-slate-200 dark:border-slate-700 rounded-xl
            text-slate-700 dark:text-slate-200
            focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500
            transition-all appearance-none cursor-pointer"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>


      <div className="flex gap-1">
        {[['date', 'Date'], ['amount', 'Amount']].map(([field, label]) => (
          <button
            key={field}
            id={`sort-${field}`}
            onClick={() => onSort(field)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all
              ${sortField === field
                ? 'bg-violet-600 text-white shadow shadow-violet-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
          >
            {label}
            {sortField === field && (
              <span>{sortDir === 'asc' ? '↑' : '↓'}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
