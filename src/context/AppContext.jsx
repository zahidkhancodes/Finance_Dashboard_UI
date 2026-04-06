import { createContext, useContext, useState, useEffect } from 'react';
import { mockTransactions } from '../data/mockData';

const AppContext = createContext(null);

const LS_TRANSACTIONS = 'fd_transactions';
const LS_DARK         = 'fd_dark';

export function AppProvider({ children }) {

  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(LS_TRANSACTIONS);
      return saved ? JSON.parse(saved) : mockTransactions;
    } catch {
      return mockTransactions;
    }
  });

  useEffect(() => {
    localStorage.setItem(LS_TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions((prev) => [
      { ...tx, id: Date.now() },
      ...prev,
    ]);
  };


  const [role, setRole] = useState('viewer'); // 'viewer' | 'admin'


  const [filters, setFilters] = useState({ search: '', type: 'all', category: 'all' });
  const updateFilter = (key, value) => setFilters((f) => ({ ...f, [key]: value }));


  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(LS_DARK) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    localStorage.setItem(LS_DARK, darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);


  const [activePage, setActivePage] = useState('dashboard');

  return (
    <AppContext.Provider
      value={{
        transactions,
        addTransaction,
        role,
        setRole,
        filters,
        updateFilter,
        darkMode,
        setDarkMode,
        activePage,
        setActivePage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
