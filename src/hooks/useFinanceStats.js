import { useMemo } from 'react'
import { useFinance } from '../context/FinanceContext'
import { getMonthKey, getLastNMonths, EXPENSE_CATEGORIES, CATEGORIES } from '../lib/financeUtils'

export function useFinanceStats() {
  const {
    transactions, budgets, goals,
    getCategorySpent, getTotalExpenses, getTotalIncome, getBalance
  } = useFinance()

  const currentMonth = getMonthKey()

  // Monthly totals
  const monthlyIncome = useMemo(() => getTotalIncome(currentMonth), [getTotalIncome, currentMonth])
  const monthlyExpenses = useMemo(() => getTotalExpenses(currentMonth), [getTotalExpenses, currentMonth])
  const monthlyBalance = useMemo(() => monthlyIncome - monthlyExpenses, [monthlyIncome, monthlyExpenses])
  const savingsRate = useMemo(() => monthlyIncome > 0 ? Math.round(((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100) : 0, [monthlyIncome, monthlyExpenses])

  // Net worth (total balance across all time)
  const netWorth = useMemo(() => getBalance(), [getBalance])

  // Spending by category for current month
  const categoryBreakdown = useMemo(() => {
    return EXPENSE_CATEGORIES.map(cat => ({
      category: cat,
      ...CATEGORIES[cat],
      spent: getCategorySpent(cat, currentMonth),
    })).filter(c => c.spent > 0).sort((a, b) => b.spent - a.spent)
  }, [getCategorySpent, currentMonth])

  // Budget utilization
  const budgetStatus = useMemo(() => {
    const currentBudgets = budgets.filter(b => b.month === currentMonth)
    return currentBudgets.map(b => {
      const spent = getCategorySpent(b.category, currentMonth)
      const pct = b.limit_amount > 0 ? Math.round((spent / b.limit_amount) * 100) : 0
      return {
        ...b,
        ...CATEGORIES[b.category],
        spent,
        percentage: Math.min(pct, 150),
        status: pct >= 100 ? 'over' : pct >= 80 ? 'warning' : pct >= 50 ? 'moderate' : 'good',
      }
    }).sort((a, b) => b.percentage - a.percentage)
  }, [budgets, getCategorySpent, currentMonth])

  // Last 6 months income vs expense
  const monthlyTrend = useMemo(() => {
    const months = getLastNMonths(6)
    return months.map(month => {
      const income = getTotalIncome(month)
      const expense = getTotalExpenses(month)
      const [, m] = month.split('-')
      const label = new Date(2026, parseInt(m) - 1).toLocaleDateString('en-IN', { month: 'short' })
      return { month, label, income, expense, savings: income - expense }
    })
  }, [getTotalIncome, getTotalExpenses])

  // Daily spending for current month
  const dailySpending = useMemo(() => {
    const monthExpenses = transactions.filter(t => t.type === 'expense' && t.date && t.date.startsWith(currentMonth))
    const dayMap = {}
    monthExpenses.forEach(t => {
      const day = parseInt(t.date.split('-')[2])
      dayMap[day] = (dayMap[day] || 0) + t.amount
    })
    const days = []
    const today = new Date().getDate()
    for (let i = 1; i <= today; i++) {
      days.push({ day: i, amount: dayMap[i] || 0 })
    }
    return days
  }, [transactions, currentMonth])

  // Recent transactions (last 10)
  const recentTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10)
  }, [transactions])

  // Goals summary
  const goalsSummary = useMemo(() => {
    const active = goals.filter(g => !g.completed)
    const completed = goals.filter(g => g.completed)
    const totalSaved = goals.reduce((s, g) => s + g.current_amount, 0)
    const totalTarget = goals.filter(g => !g.completed).reduce((s, g) => s + g.target_amount, 0)
    return { active, completed, totalSaved, totalTarget, count: goals.length }
  }, [goals])

  return {
    monthlyIncome, monthlyExpenses, monthlyBalance, savingsRate, netWorth,
    categoryBreakdown, budgetStatus, monthlyTrend, dailySpending,
    recentTransactions, goalsSummary,
  }
}
