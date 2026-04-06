import { useApp } from '../../context/AppContext';
import { Sun, Moon, Shield, Eye, Menu } from 'lucide-react';

const PAGE_TITLES = {
  dashboard:    'Dashboard',
  transactions: 'Transactions',
  insights:     'Insights',
};

export default function Header({ sidebarCollapsed, setSidebarCollapsed }) {
  const { darkMode, setDarkMode, role, setRole, activePage } = useApp();

  return (
    <header className="sticky top-0 z-10 h-16 flex items-center gap-4 px-4 lg:px-6
      bg-white/80 dark:bg-slate-900/80 backdrop-blur-md
      border-b border-slate-200 dark:border-slate-800">


      <button
        className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
      >
        <Menu className="w-5 h-5" />
      </button>


      <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight flex-1">
        {PAGE_TITLES[activePage]}
      </h1>


      <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
        <button
          id="role-viewer"
          onClick={() => setRole('viewer')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150
            ${role === 'viewer'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Viewer</span>
        </button>
        <button
          id="role-admin"
          onClick={() => setRole('admin')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150
            ${role === 'admin'
              ? 'bg-violet-600 text-white shadow-sm shadow-violet-500/30'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Admin</span>
        </button>
      </div>


      <button
        id="dark-mode-toggle"
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400
          hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-white
          transition-all duration-150"
        title={darkMode ? 'Light Mode' : 'Dark Mode'}
      >
        {darkMode
          ? <Sun  className="w-4 h-4 text-amber-400" />
          : <Moon className="w-4 h-4" />
        }
      </button>
    </header>
  );
}
