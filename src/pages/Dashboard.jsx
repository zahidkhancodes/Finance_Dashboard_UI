import { useApp } from '../context/AppContext';
import { getSummaryTotals, formatCurrency, groupByMonth } from '../utils/helpers';
import SummaryCard        from '../components/dashboard/SummaryCard';
import BalanceTrendChart  from '../components/dashboard/BalanceTrendChart';
import SpendingPieChart   from '../components/dashboard/SpendingPieChart';
import { Wallet, TrendingUp, TrendingDown, Target } from 'lucide-react';

export default function Dashboard() {
  const { transactions } = useApp();
  const { income, expenses, balance, savingsRate } = getSummaryTotals(transactions);


  const monthly = groupByMonth(transactions);
  const lastTwo = monthly.slice(-2);
  const expTrend = lastTwo.length === 2 && lastTwo[0].expenses > 0
    ? +(((lastTwo[1].expenses - lastTwo[0].expenses) / lastTwo[0].expenses) * 100).toFixed(1)
    : null;

  const savingsBar = (
    <div>
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span>Savings</span>
        <span className="font-semibold text-cyan-600 dark:text-cyan-400">{savingsRate}%</span>
      </div>
      <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-700"
          style={{ width: `${Math.min(savingsRate, 100)}%` }}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard title="Total Balance" value={formatCurrency(balance)}     icon={Wallet}      color="violet"  delay={0} />
        <SummaryCard title="Total Income"  value={formatCurrency(income)}      icon={TrendingUp}  color="emerald" delay={1} />
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(expenses)}
          icon={TrendingDown}
          color="rose"
          trend={expTrend}
          delay={2}
        />
        <SummaryCard
          title="Savings Rate"
          value={`${savingsRate}%`}
          icon={Target}
          color="cyan"
          extra={savingsBar}
          delay={3}
        />
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <BalanceTrendChart />
        </div>
        <div className="lg:col-span-1">
          <SpendingPieChart />
        </div>
      </div>
    </div>
  );
}
