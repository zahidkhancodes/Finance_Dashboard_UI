
export const mockTransactions = [

  { id: 1,  date: '2025-01-02', description: 'Monthly Salary',         category: 'Salary',        type: 'income',  amount: 5200 },
  { id: 2,  date: '2025-01-05', description: 'Grocery Store',          category: 'Food',          type: 'expense', amount: 148.50 },
  { id: 3,  date: '2025-01-09', description: 'Uber Rides',             category: 'Transport',     type: 'expense', amount: 42.00 },
  { id: 4,  date: '2025-01-12', description: 'Netflix Subscription',   category: 'Entertainment', type: 'expense', amount: 15.99 },
  { id: 5,  date: '2025-01-15', description: 'Doctor Consultation',    category: 'Health',        type: 'expense', amount: 80.00 },
  { id: 6,  date: '2025-01-18', description: 'Amazon Shopping',        category: 'Shopping',      type: 'expense', amount: 210.00 },
  { id: 7,  date: '2025-01-25', description: 'Freelance Project A',    category: 'Freelance',     type: 'income',  amount: 800.00 },


  { id: 8,  date: '2025-02-01', description: 'Monthly Salary',         category: 'Salary',        type: 'income',  amount: 5200 },
  { id: 9,  date: '2025-02-04', description: 'Restaurant Dinner',      category: 'Food',          type: 'expense', amount: 65.00 },
  { id: 10, date: '2025-02-07', description: 'Metro Pass',             category: 'Transport',     type: 'expense', amount: 55.00 },
  { id: 11, date: '2025-02-11', description: 'Gym Membership',         category: 'Health',        type: 'expense', amount: 49.99 },
  { id: 12, date: '2025-02-14', description: "Valentine's Shopping",   category: 'Shopping',      type: 'expense', amount: 130.00 },
  { id: 13, date: '2025-02-20', description: 'Spotify Premium',        category: 'Entertainment', type: 'expense', amount: 9.99 },
  { id: 14, date: '2025-02-22', description: 'Freelance Project B',    category: 'Freelance',     type: 'income',  amount: 1200.00 },


  { id: 15, date: '2025-03-01', description: 'Monthly Salary',         category: 'Salary',        type: 'income',  amount: 5200 },
  { id: 16, date: '2025-03-05', description: 'Supermarket Run',        category: 'Food',          type: 'expense', amount: 175.00 },
  { id: 17, date: '2025-03-08', description: 'Fuel & Parking',         category: 'Transport',     type: 'expense', amount: 88.00 },
  { id: 18, date: '2025-03-13', description: 'Online Course',          category: 'Entertainment', type: 'expense', amount: 29.99 },
  { id: 19, date: '2025-03-18', description: 'Pharmacy',               category: 'Health',        type: 'expense', amount: 38.50 },
  { id: 20, date: '2025-03-25', description: 'Clothing Haul',          category: 'Shopping',      type: 'expense', amount: 245.00 },


  { id: 21, date: '2025-04-01', description: 'Monthly Salary',         category: 'Salary',        type: 'income',  amount: 5200 },
  { id: 22, date: '2025-04-03', description: 'Café & Lunches',         category: 'Food',          type: 'expense', amount: 92.00 },
  { id: 23, date: '2025-04-07', description: 'Train Tickets',          category: 'Transport',     type: 'expense', amount: 63.00 },
  { id: 24, date: '2025-04-12', description: 'Freelance Project C',    category: 'Freelance',     type: 'income',  amount: 950.00 },
  { id: 25, date: '2025-04-17', description: 'Concert Tickets',        category: 'Entertainment', type: 'expense', amount: 120.00 },
  { id: 26, date: '2025-04-20', description: 'Sports Equipment',       category: 'Shopping',      type: 'expense', amount: 180.00 },
  { id: 27, date: '2025-04-22', description: 'Dental Checkup',         category: 'Health',        type: 'expense', amount: 95.00 },
];

export const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Health', 'Salary', 'Freelance'];

export const CATEGORY_COLORS = {
  Food:          '#f59e0b',
  Transport:     '#3b82f6',
  Shopping:      '#8b5cf6',
  Entertainment: '#ec4899',
  Health:        '#10b981',
  Salary:        '#06b6d4',
  Freelance:     '#f97316',
};

export const CATEGORY_BG = {
  Food:          'bg-amber-100  text-amber-700  dark:bg-amber-900/40  dark:text-amber-300',
  Transport:     'bg-blue-100   text-blue-700   dark:bg-blue-900/40   dark:text-blue-300',
  Shopping:      'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  Entertainment: 'bg-pink-100   text-pink-700   dark:bg-pink-900/40   dark:text-pink-300',
  Health:        'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Salary:        'bg-cyan-100   text-cyan-700   dark:bg-cyan-900/40   dark:text-cyan-300',
  Freelance:     'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
};
