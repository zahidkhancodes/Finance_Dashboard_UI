import { useApp } from './context/AppContext';
import Layout      from './components/layout/Layout';
import Dashboard   from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights    from './pages/Insights';

function AppContent() {
  const { activePage } = useApp();

  return (
    <Layout>
      {activePage === 'dashboard'    && <Dashboard />}
      {activePage === 'transactions' && <Transactions />}
      {activePage === 'insights'     && <Insights />}
    </Layout>
  );
}

export default function App() {
  return <AppContent />;
}
