
export function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}


export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}


export function getMonthLabel(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}


export function groupByCategory(transactions) {
  const groups = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      groups[t.category] = (groups[t.category] || 0) + t.amount;
    });
  return Object.entries(groups).map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }));
}


export function groupByMonth(transactions) {
  const months = {};
  transactions.forEach((t) => {
    const label = getMonthLabel(t.date);
    if (!months[label]) months[label] = { month: label, income: 0, expenses: 0 };
    if (t.type === 'income') months[label].income += t.amount;
    else months[label].expenses += t.amount;
  });
  return Object.values(months).map((m) => ({
    ...m,
    income: parseFloat(m.income.toFixed(2)),
    expenses: parseFloat(m.expenses.toFixed(2)),
    balance: parseFloat((m.income - m.expenses).toFixed(2)),
  }));
}


export function getBalanceTrend(transactions) {
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let running = 0;
  const points = [];
  sorted.forEach((t) => {
    running += t.type === 'income' ? t.amount : -t.amount;
    const label = formatDate(t.date);

    const last = points[points.length - 1];
    if (last && last.date === label) {
      last.balance = parseFloat(running.toFixed(2));
    } else {
      points.push({ date: label, balance: parseFloat(running.toFixed(2)) });
    }
  });
  return points;
}


export function getSummaryTotals(transactions) {
  const income   = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance  = income - expenses;
  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;
  return { income, expenses, balance, savingsRate };
}


export function sortByDate(a, b) {
  return new Date(a.date) - new Date(b.date);
}
