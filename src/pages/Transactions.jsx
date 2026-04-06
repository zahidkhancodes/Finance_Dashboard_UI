import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import TransactionFilters   from '../components/transactions/TransactionFilters';
import TransactionTable     from '../components/transactions/TransactionTable';
import AddTransactionModal  from '../components/transactions/AddTransactionModal';
import { Plus } from 'lucide-react';

export default function Transactions() {
  const { transactions, filters, role } = useApp();
  const [showModal, setShowModal]   = useState(false);
  const [sortField, setSortField]   = useState('date');
  const [sortDir,   setSortDir]     = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortDir('desc'); }
  };

  const filtered = useMemo(() => {
    let list = [...transactions];


    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter((t) => t.description.toLowerCase().includes(q));
    }

    if (filters.type !== 'all') list = list.filter((t) => t.type === filters.type);

    if (filters.category !== 'all') list = list.filter((t) => t.category === filters.category);


    list.sort((a, b) => {
      let va = a[sortField], vb = b[sortField];
      if (sortField === 'date') { va = new Date(va); vb = new Date(vb); }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ?  1 : -1;
      return 0;
    });

    return list;
  }, [transactions, filters, sortField, sortDir]);

  return (
    <div className="space-y-5">

      <div className="flex flex-wrap items-center gap-4 justify-between">
        <TransactionFilters sortField={sortField} sortDir={sortDir} onSort={handleSort} />

        {role === 'admin' && (
          <button
            id="add-transaction-btn"
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold
              bg-linear-to-r from-violet-600 to-indigo-600 text-white
              shadow shadow-violet-500/30 hover:shadow-md hover:shadow-violet-500/40
              hover:-translate-y-0.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            Add Transaction
          </button>
        )}
      </div>


      <p className="text-xs text-slate-400">
        Showing <span className="font-semibold text-slate-600 dark:text-slate-300">{filtered.length}</span> of {transactions.length} transactions
      </p>


      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <TransactionTable transactions={filtered} />
      </div>


      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
