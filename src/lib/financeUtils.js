// ─── Category Definitions ────────────────────────────────────────────────────
export const CATEGORIES = {
  food: { name: 'Food & Dining', icon: '🍔', color: '#ff6b6b' },
  rent: { name: 'Rent & Housing', icon: '🏠', color: '#7c5cfc' },
  transport: { name: 'Transport', icon: '🚗', color: '#3b82f6' },
  shopping: { name: 'Shopping', icon: '🛍️', color: '#f59e0b' },
  entertainment: { name: 'Entertainment', icon: '🎬', color: '#ec4899' },
  health: { name: 'Health', icon: '💊', color: '#10b981' },
  education: { name: 'Education', icon: '📚', color: '#06b6d4' },
  utilities: { name: 'Utilities', icon: '💡', color: '#f97316' },
  subscriptions: { name: 'Subscriptions', icon: '📱', color: '#8b5cf6' },
  other: { name: 'Other', icon: '✨', color: '#6b7280' },
  salary: { name: 'Salary', icon: '💰', color: '#00d4aa' },
  freelance: { name: 'Freelance', icon: '💻', color: '#34d399' },
  investment: { name: 'Investment Return', icon: '📈', color: '#22d3ee' },
  gift: { name: 'Gift / Bonus', icon: '🎁', color: '#a78bfa' },
}

export const EXPENSE_CATEGORIES = ['food', 'rent', 'transport', 'shopping', 'entertainment', 'health', 'education', 'utilities', 'subscriptions', 'other']
export const INCOME_CATEGORIES = ['salary', 'freelance', 'investment', 'gift']

// ─── Currency Formatting ─────────────────────────────────────────────────────
export function formatCurrency(amount, compact = false) {
  if (compact && Math.abs(amount) >= 100000) {
    return '₹' + (amount / 100000).toFixed(1) + 'L'
  }
  if (compact && Math.abs(amount) >= 1000) {
    return '₹' + (amount / 1000).toFixed(1) + 'K'
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatNumber(num) {
  return new Intl.NumberFormat('en-IN').format(num)
}

// ─── Date Helpers ────────────────────────────────────────────────────────────
export function getMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export function getMonthName(monthKey) {
  const [year, month] = monthKey.split('-')
  return new Date(year, month - 1).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
}

export function formatDate(dateStr) {
  const date = new Date(dateStr)
  const now = new Date()
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`

  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export function getDaysInMonth(monthKey) {
  const [year, month] = monthKey.split('-')
  return new Date(year, month, 0).getDate()
}

export function getLastNMonths(n) {
  const months = []
  const now = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    months.push(getMonthKey(date))
  }
  return months
}

// ─── Percentage Helpers ──────────────────────────────────────────────────────
export function calcPercentage(value, total) {
  if (!total) return 0
  return Math.min(Math.round((value / total) * 100), 100)
}

export function getBudgetStatus(spent, limit) {
  const pct = calcPercentage(spent, limit)
  if (pct >= 100) return 'over'
  if (pct >= 80) return 'warning'
  if (pct >= 50) return 'moderate'
  return 'good'
}

export function getBudgetStatusColor(status) {
  switch (status) {
    case 'over': return 'var(--accent-danger)'
    case 'warning': return 'var(--accent-warning)'
    case 'moderate': return 'var(--accent-info)'
    default: return 'var(--accent-primary)'
  }
}

// ─── Misc ────────────────────────────────────────────────────────────────────
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}
