import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  getSummaryTotals,
  groupByCategory,
  groupByMonth,
  formatCurrency,
} from '../utils/helpers';
import InsightCard          from '../components/insights/InsightCard';
import MonthlyComparisonChart from '../components/insights/MonthlyComparisonChart';
import { ShoppingBag, Star, TrendingUp, AlertCircle } from 'lucide-react';

export default function Insights() {
  const { transactions } = useApp();

  const { income, expenses } = getSummaryTotals(transactions);


  const categoryData = useMemo(() => groupByCategory(transactions), [transactions]);
  const topCat = categoryData.sort((a, b) => b.value - a.value)[0];

  const monthly = useMemo(() => groupByMonth(transactions), [transactions]);
  const bestMonth = monthly.reduce(
    (best, m) => (m.balance > (best?.balance ?? -Infinity) ? m : best),
    null,
  );


  const lastTwo = monthly.slice(-2);
  const moomDiff = lastTwo.length === 2 && lastTwo[0].expenses > 0
    ? +(((lastTwo[1].expenses - lastTwo[0].expenses) / lastTwo[0].expenses) * 100).toFixed(1)
    : null;

  const obsColor   = moomDiff === null ? 'violet' : moomDiff > 0 ? 'rose' : 'emerald';
  const obsIcon    = moomDiff === null ? TrendingUp : moomDiff > 0 ? AlertCircle : Star;
  const obsAccent  = moomDiff !== null
    ? moomDiff > 0
      ? `⚠️ You spent ${Math.abs(moomDiff)}% more this month vs last month. Consider reviewing your ${topCat?.name ?? 'top'} spending.`
      : `🎉 Great job! You spent ${Math.abs(moomDiff)}% less this month compared to last month.`
    : 'Not enough monthly data for comparison yet.';

  return (
    <div className="space-y-6">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <InsightCard
          title="Highest Spending Category"
          value={topCat ? topCat.name : '—'}
          subtitle={topCat ? `${formatCurrency(topCat.value)} total spent` : 'No expense data'}
          icon={ShoppingBag}
          color="amber"
          accent={topCat ? `This accounts for ${((topCat.value / expenses) * 100).toFixed(1)}% of your total expenses.` : undefined}
        />
        <InsightCard
          title="Best Saving Month"
          value={bestMonth ? bestMonth.month : '—'}
          subtitle={bestMonth ? `Saved ${formatCurrency(bestMonth.balance)}` : 'No data yet'}
          icon={Star}
          color="emerald"
          accent={bestMonth ? `Income: ${formatCurrency(bestMonth.income)} · Expenses: ${formatCurrency(bestMonth.expenses)}` : undefined}
        />
        <InsightCard
          title="Month vs Last Month"
          value={moomDiff !== null ? `${moomDiff > 0 ? '+' : ''}${moomDiff}%` : 'N/A'}
          subtitle="In spending change"
          icon={obsIcon}
          color={obsColor}
          accent={obsAccent}
        />
      </div>


      <MonthlyComparisonChart />


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {monthly.map((m) => {
          const saving = m.income - m.expenses;
          const rate = m.income > 0 ? ((saving / m.income) * 100).toFixed(1) : 0;
          const safeRate = Math.min(Math.max(rate, 0), 100);
          return (
            <div
              key={m.month}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{m.month}</p>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full
                  ${saving >= 0
                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'}`}
                >
                  {saving >= 0 ? `+${formatCurrency(saving)}` : formatCurrency(saving)} saved
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-slate-400 mb-0.5">Income</p>
                  <p className="font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(m.income)}</p>
                </div>
                <div>
                  <p className="text-slate-400 mb-0.5">Expenses</p>
                  <p className="font-bold text-rose-600 dark:text-rose-400">{formatCurrency(m.expenses)}</p>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Savings rate</span>
                  <span className="font-semibold">{rate}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${saving >= 0 ? 'bg-linear-to-r from-emerald-400 to-teal-500' : 'bg-linear-to-r from-rose-400 to-pink-500'}`}
                    style={{ width: `${safeRate}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
