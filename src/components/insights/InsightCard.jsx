export default function InsightCard({ title, value, subtitle, icon: Icon, color = 'violet', accent }) {
  const colorMap = {
    violet:  { gradient: 'from-violet-500 to-indigo-600',   bg: 'bg-violet-50 dark:bg-violet-900/20',   text: 'text-violet-700 dark:text-violet-300'   },
    amber:   { gradient: 'from-amber-400 to-orange-500',    bg: 'bg-amber-50 dark:bg-amber-900/20',     text: 'text-amber-700 dark:text-amber-300'     },
    emerald: { gradient: 'from-emerald-400 to-teal-600',    bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-300'  },
    rose:    { gradient: 'from-rose-400 to-pink-600',       bg: 'bg-rose-50 dark:bg-rose-900/20',       text: 'text-rose-700 dark:text-rose-300'       },
  };
  const c = colorMap[color] || colorMap.violet;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm
      hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${c.gradient} flex items-center justify-center shadow-lg shrink-0`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">{title}</p>
          <p className={`text-xl font-bold ${c.text} truncate`}>{value}</p>
          {subtitle && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{subtitle}</p>}
        </div>
      </div>
      {accent && (
        <div className={`mt-4 px-3 py-2 rounded-xl text-xs font-medium ${c.bg} ${c.text}`}>
          {accent}
        </div>
      )}
    </div>
  );
}
