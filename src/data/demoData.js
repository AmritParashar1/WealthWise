import { generateId, getMonthKey } from '../lib/financeUtils.js'

// ─── Helper: generate date string ────────────────────────────────────────────
function d(daysAgo) {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  return date.toISOString().split('T')[0]
}

// ─── Demo Profile ────────────────────────────────────────────────────────────
export const DEMO_PROFILE = {
  id: 'demo-user-001',
  username: 'Alex',
  email: 'alex@wealthwise.app',
  xp: 1850,
  level: 5,
  streak: 7,
  longest_streak: 14,
  last_active_date: d(0),
  monthly_income: 60000,
  currency: 'INR',
}

// ─── Demo Transactions (last 3 months) ───────────────────────────────────────
export const DEMO_TRANSACTIONS = [
  // Today and recent
  { id: generateId(), type: 'expense', amount: 450, category: 'food', description: 'Swiggy order', date: d(0) },
  { id: generateId(), type: 'expense', amount: 200, category: 'transport', description: 'Metro card recharge', date: d(0) },
  { id: generateId(), type: 'expense', amount: 1499, category: 'subscriptions', description: 'Netflix subscription', date: d(1) },
  { id: generateId(), type: 'expense', amount: 850, category: 'food', description: 'Groceries - BigBasket', date: d(1) },
  { id: generateId(), type: 'expense', amount: 350, category: 'food', description: 'Coffee & snacks', date: d(2) },
  { id: generateId(), type: 'expense', amount: 2500, category: 'shopping', description: 'Amazon - Headphones', date: d(2) },
  { id: generateId(), type: 'expense', amount: 600, category: 'entertainment', description: 'Movie tickets', date: d(3) },
  { id: generateId(), type: 'expense', amount: 1200, category: 'health', description: 'Pharmacy - medicines', date: d(3) },
  { id: generateId(), type: 'income', amount: 60000, category: 'salary', description: 'Monthly salary', date: d(5) },
  { id: generateId(), type: 'expense', amount: 15000, category: 'rent', description: 'Monthly rent', date: d(5) },
  { id: generateId(), type: 'expense', amount: 3500, category: 'utilities', description: 'Electricity + WiFi', date: d(5) },
  { id: generateId(), type: 'expense', amount: 550, category: 'food', description: 'Zomato dinner', date: d(6) },
  { id: generateId(), type: 'expense', amount: 180, category: 'transport', description: 'Uber ride', date: d(7) },
  { id: generateId(), type: 'expense', amount: 2000, category: 'education', description: 'Udemy course', date: d(8) },
  { id: generateId(), type: 'expense', amount: 1800, category: 'shopping', description: 'Myntra - clothes', date: d(9) },
  { id: generateId(), type: 'expense', amount: 400, category: 'food', description: 'Lunch with friends', date: d(10) },
  { id: generateId(), type: 'expense', amount: 750, category: 'entertainment', description: 'Gaming subscription', date: d(12) },
  { id: generateId(), type: 'income', amount: 8000, category: 'freelance', description: 'Freelance project', date: d(14) },
  { id: generateId(), type: 'expense', amount: 300, category: 'food', description: 'Street food', date: d(15) },
  { id: generateId(), type: 'expense', amount: 5000, category: 'health', description: 'Gym membership', date: d(16) },

  // Last month
  { id: generateId(), type: 'income', amount: 60000, category: 'salary', description: 'Monthly salary', date: d(35) },
  { id: generateId(), type: 'expense', amount: 15000, category: 'rent', description: 'Monthly rent', date: d(35) },
  { id: generateId(), type: 'expense', amount: 3200, category: 'utilities', description: 'Electricity + WiFi', date: d(35) },
  { id: generateId(), type: 'expense', amount: 6500, category: 'food', description: 'Monthly groceries', date: d(36) },
  { id: generateId(), type: 'expense', amount: 2800, category: 'food', description: 'Dining out (total)', date: d(38) },
  { id: generateId(), type: 'expense', amount: 1500, category: 'transport', description: 'Petrol', date: d(39) },
  { id: generateId(), type: 'expense', amount: 3500, category: 'shopping', description: 'Electronics', date: d(40) },
  { id: generateId(), type: 'expense', amount: 1200, category: 'entertainment', description: 'Concert tickets', date: d(42) },
  { id: generateId(), type: 'expense', amount: 499, category: 'subscriptions', description: 'Spotify premium', date: d(43) },
  { id: generateId(), type: 'expense', amount: 800, category: 'health', description: 'Doctor visit', date: d(45) },
  { id: generateId(), type: 'income', amount: 5000, category: 'gift', description: 'Birthday gift money', date: d(48) },
  { id: generateId(), type: 'expense', amount: 4000, category: 'shopping', description: 'Birthday shopping', date: d(48) },
  { id: generateId(), type: 'expense', amount: 350, category: 'food', description: 'Cafe visit', date: d(50) },
  { id: generateId(), type: 'expense', amount: 1000, category: 'education', description: 'Books', date: d(52) },

  // Two months ago
  { id: generateId(), type: 'income', amount: 60000, category: 'salary', description: 'Monthly salary', date: d(65) },
  { id: generateId(), type: 'expense', amount: 15000, category: 'rent', description: 'Monthly rent', date: d(65) },
  { id: generateId(), type: 'expense', amount: 3000, category: 'utilities', description: 'Electricity + WiFi', date: d(65) },
  { id: generateId(), type: 'expense', amount: 7000, category: 'food', description: 'Groceries + dining', date: d(67) },
  { id: generateId(), type: 'expense', amount: 2000, category: 'transport', description: 'Transport total', date: d(69) },
  { id: generateId(), type: 'expense', amount: 2500, category: 'shopping', description: 'Shoes', date: d(70) },
  { id: generateId(), type: 'expense', amount: 1000, category: 'entertainment', description: 'OTT subscriptions', date: d(72) },
  { id: generateId(), type: 'expense', amount: 500, category: 'health', description: 'Vitamins', date: d(74) },
  { id: generateId(), type: 'income', amount: 12000, category: 'freelance', description: 'Web design project', date: d(75) },
  { id: generateId(), type: 'expense', amount: 1500, category: 'education', description: 'Online course', date: d(78) },

  // Three months ago
  { id: generateId(), type: 'income', amount: 55000, category: 'salary', description: 'Monthly salary', date: d(95) },
  { id: generateId(), type: 'expense', amount: 15000, category: 'rent', description: 'Monthly rent', date: d(95) },
  { id: generateId(), type: 'expense', amount: 3100, category: 'utilities', description: 'Bills', date: d(95) },
  { id: generateId(), type: 'expense', amount: 5500, category: 'food', description: 'Groceries + food', date: d(97) },
  { id: generateId(), type: 'expense', amount: 1800, category: 'transport', description: 'Travel', date: d(99) },
  { id: generateId(), type: 'expense', amount: 3000, category: 'shopping', description: 'Misc shopping', date: d(100) },
  { id: generateId(), type: 'expense', amount: 800, category: 'entertainment', description: 'Movies', date: d(102) },
]

// ─── Demo Budgets ────────────────────────────────────────────────────────────
const currentMonth = getMonthKey()
export const DEMO_BUDGETS = [
  { id: generateId(), category: 'food', limit_amount: 8000, month: currentMonth },
  { id: generateId(), category: 'rent', limit_amount: 15000, month: currentMonth },
  { id: generateId(), category: 'transport', limit_amount: 3000, month: currentMonth },
  { id: generateId(), category: 'shopping', limit_amount: 5000, month: currentMonth },
  { id: generateId(), category: 'entertainment', limit_amount: 3000, month: currentMonth },
  { id: generateId(), category: 'health', limit_amount: 3000, month: currentMonth },
  { id: generateId(), category: 'utilities', limit_amount: 4000, month: currentMonth },
  { id: generateId(), category: 'subscriptions', limit_amount: 2000, month: currentMonth },
]

// ─── Demo Goals ──────────────────────────────────────────────────────────────
export const DEMO_GOALS = [
  {
    id: generateId(),
    name: 'Emergency Fund',
    target_amount: 180000,
    current_amount: 95000,
    icon: '🛡️',
    color: '#00d4aa',
    deadline: '2026-09-30',
    completed: false,
  },
  {
    id: generateId(),
    name: 'New Laptop',
    target_amount: 80000,
    current_amount: 32000,
    icon: '💻',
    color: '#7c5cfc',
    deadline: '2026-08-15',
    completed: false,
  },
  {
    id: generateId(),
    name: 'Goa Trip',
    target_amount: 25000,
    current_amount: 22500,
    icon: '✈️',
    color: '#3b82f6',
    deadline: '2026-06-01',
    completed: false,
  },
  {
    id: generateId(),
    name: 'Course Bundle',
    target_amount: 5000,
    current_amount: 5000,
    icon: '📚',
    color: '#f59e0b',
    deadline: '2026-03-01',
    completed: true,
  },
]

// ─── Demo Achievements ───────────────────────────────────────────────────────
export const DEMO_ACHIEVEMENTS = [
  'first_transaction',
  'budget_set',
  'under_budget_1',
  'goal_created',
  'goal_25',
  'goal_50',
  'streak_3',
  'streak_7',
  'saver_1k',
  'no_spend_day',
  'quiz_perfect',
]

// ─── Demo Quiz Scores ────────────────────────────────────────────────────────
export const DEMO_QUIZ_SCORES = [
  { quiz_id: 'budgeting-basics', score: 3, total: 3 },
  { quiz_id: 'emergency-fund', score: 2, total: 3 },
  { quiz_id: 'compounding', score: 3, total: 3 },
]

// ─── Demo Risk Profile ───────────────────────────────────────────────────────
export const DEMO_RISK_PROFILE = 'moderate'
