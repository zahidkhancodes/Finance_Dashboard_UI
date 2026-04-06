import { useState } from 'react';
import { X, PlusCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

const INITIAL = {
  date: new Date().toISOString().split('T')[0],
  description: '',
  category: 'Food',
  type: 'expense',
  amount: '',
};

export default function AddTransactionModal({ onClose }) {
  const { addTransaction } = useApp();
  const [form, setForm] = useState(INITIAL);
  const [error, setError] = useState('');

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description.trim()) return setError('Description is required.');
    const amt = parseFloat(form.amount);
    if (!amt || amt <= 0) return setError('Enter a valid positive amount.');
    addTransaction({ ...form, amount: amt });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 modal-enter">

        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
              <PlusCircle className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Add Transaction</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>


        <form onSubmit={handleSubmit} className="p-5 space-y-4">

          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Type</label>
            <div className="flex gap-2">
              {['income', 'expense'].map((t) => (
                <button
                  type="button"
                  key={t}
                  id={`modal-type-${t}`}
                  onClick={() => set('type', t)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all
                    ${form.type === t
                      ? t === 'income'
                        ? 'bg-emerald-500 text-white shadow shadow-emerald-500/30'
                        : 'bg-rose-500 text-white shadow shadow-rose-500/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>


          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              Description
            </label>
            <input
              id="modal-description"
              type="text"
              placeholder="e.g. Grocery Store"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700
                rounded-xl text-slate-900 dark:text-white placeholder-slate-400
                focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all"
            />
          </div>


          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Amount ($)</label>
              <input
                id="modal-amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => set('amount', e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700
                  rounded-xl text-slate-900 dark:text-white placeholder-slate-400
                  focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Date</label>
              <input
                id="modal-date"
                type="date"
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700
                  rounded-xl text-slate-700 dark:text-slate-200
                  focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all"
              />
            </div>
          </div>


          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Category</label>
            <select
              id="modal-category"
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700
                rounded-xl text-slate-700 dark:text-slate-200
                focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>


          {error && (
            <p className="text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}


          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300
                hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            >
              Cancel
            </button>
            <button
              id="modal-submit"
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-linear-to-r from-violet-600 to-indigo-600
                text-white shadow shadow-violet-500/30 hover:shadow-md hover:shadow-violet-500/40
                hover:-translate-y-0.5 transition-all"
            >
              Add Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
