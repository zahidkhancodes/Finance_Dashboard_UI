import { formatCurrency, formatDate } from '../../utils/helpers';
import { CATEGORY_BG } from '../../data/mockData';
import { ArrowUpRight, ArrowDownLeft, InboxIcon } from 'lucide-react';

export default function TransactionTable({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <InboxIcon className="w-12 h-12 mb-3 opacity-30" />
        <p className="text-sm font-medium">No transactions found</p>
        <p className="text-xs mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-800/60">
            {['Date', 'Description', 'Category', 'Type', 'Amount'].map((h) => (
              <th
                key={h}
                className="px-4 py-3 text-left text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {transactions.map((tx, i) => (
            <tr
              key={tx.id}
              className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              style={{ animationDelay: `${i * 20}ms` }}
            >
              <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400 whitespace-nowrap text-xs">
                {formatDate(tx.date)}
              </td>
              <td className="px-4 py-3.5">
                <span className="font-medium text-slate-800 dark:text-slate-200">{tx.description}</span>
              </td>
              <td className="px-4 py-3.5">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${CATEGORY_BG[tx.category] || 'bg-slate-100 text-slate-600'}`}>
                  {tx.category}
                </span>
              </td>
              <td className="px-4 py-3.5">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold
                  ${tx.type === 'income'
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'}`}
                >
                  {tx.type === 'income'
                    ? <ArrowUpRight className="w-3 h-3" />
                    : <ArrowDownLeft className="w-3 h-3" />
                  }
                  {tx.type === 'income' ? 'Income' : 'Expense'}
                </span>
              </td>
              <td className={`px-4 py-3.5 font-bold text-right tabular-nums
                ${tx.type === 'income'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'}`}
              >
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
