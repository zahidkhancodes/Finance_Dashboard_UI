export default function SummaryCard({
  title,
  value,
  icon: Icon,
  trend,
  color = 'violet',
  extra,
  delay = 0,
}) {
  const colorMap = {
    violet:  { bg: 'from-violet-500 to-indigo-600',  text: 'text-violet-600 dark:text-violet-400',  soft: 'bg-violet-50 dark:bg-violet-900/20'  },
    emerald: { bg: 'from-emerald-400 to-teal-600',   text: 'text-emerald-600 dark:text-emerald-400', soft: 'bg-emerald-50 dark:bg-emerald-900/20' },
    rose:    { bg: 'from-rose-400 to-pink-600',      text: 'text-rose-600 dark:text-rose-400',       soft: 'bg-rose-50 dark:bg-rose-900/20'       },
    cyan:    { bg: 'from-cyan-400 to-blue-600',      text: 'text-cyan-600 dark:text-cyan-400',       soft: 'bg-cyan-50 dark:bg-cyan-900/20'       },
  };
  const c = colorMap[color] || colorMap.violet;

  return (
    <div
      className={`relative rounded-2xl p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800
        shadow-sm shadow-slate-100 dark:shadow-slate-950 hover:shadow-md hover:-translate-y-0.5
        transition-all duration-200 fade-in-up`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl bg-linear-to-br ${c.bg} flex items-center justify-center shadow-lg`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trend !== undefined && (() => {
          const isPositive = trend >= 0;
          return (
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              isPositive
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'
            }`}>
              {isPositive ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          );
        })()}
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 font-medium">{title}</p>
      <p className={`text-2xl font-bold ${c.text} tracking-tight`}>{value}</p>

      {extra && <div className="mt-3">{extra}</div>}
    </div>
  );
}
