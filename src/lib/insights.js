import { getMonthKey, getLastNMonths, CATEGORIES, EXPENSE_CATEGORIES, formatCurrency } from './financeUtils.js'

// ─── Insight Types ────────────────────────────────────────────────────────────
export const INSIGHT_TYPE = {
  POSITIVE: 'positive',
  WARNING:  'warning',
  DANGER:   'danger',
  INFO:     'info',
  TIP:      'tip',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function pct(a, b) {
  if (!b) return 0
  return Math.round(((a - b) / b) * 100)
}

function spent(transactions, category, month) {
  return transactions
    .filter(t => t.type === 'expense' && t.category === category && t.date?.startsWith(month))
    .reduce((s, t) => s + t.amount, 0)
}

function totalExpenses(transactions, month) {
  return transactions
    .filter(t => t.type === 'expense' && t.date?.startsWith(month))
    .reduce((s, t) => s + t.amount, 0)
}

function totalIncome(transactions, month) {
  return transactions
    .filter(t => t.type === 'income' && t.date?.startsWith(month))
    .reduce((s, t) => s + t.amount, 0)
}

function daysElapsed() {
  return new Date().getDate()
}

function daysInMonth() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
}

// ─── Main Insights Generator ──────────────────────────────────────────────────
/**
 * Generates an array of AI insight objects from the user's financial data.
 * Each insight: { id, type, icon, title, body, metric, metricLabel, priority, category }
 */
export function generateInsights({ transactions, budgets, goals, profile }) {
  const insights = []
  const months   = getLastNMonths(3)
  const current  = months[2]
  const last     = months[1]
  const prev     = months[0]

  const currIncome   = totalIncome(transactions, current)
  const currExpenses = totalExpenses(transactions, current)
  const lastExpenses = totalExpenses(transactions, last)
  const prevExpenses = totalExpenses(transactions, prev)
  const savingsRate  = currIncome > 0 ? Math.round(((currIncome - currExpenses) / currIncome) * 100) : 0

  const day  = daysElapsed()
  const days = daysInMonth()

  // ── 1. Spending Pace ────────────────────────────────────────────────────────
  const expectedByNow = lastExpenses * (day / days)
  if (currExpenses > 0 && lastExpenses > 0) {
    const pace = Math.round((currExpenses / expectedByNow - 1) * 100)
    if (pace > 20) {
      insights.push({
        id: 'spending-pace',
        type: INSIGHT_TYPE.WARNING,
        icon: '⚡',
        title: 'Spending ahead of pace',
        body: `You've spent ${formatCurrency(currExpenses)} in ${day} days — ${Math.abs(pace)}% faster than last month's pace. At this rate you'll spend ${formatCurrency(Math.round(currExpenses / day * days))} by month-end.`,
        metric: `+${pace}%`,
        metricLabel: 'vs expected',
        priority: 9,
        category: null,
      })
    } else if (pace < -15) {
      insights.push({
        id: 'spending-pace',
        type: INSIGHT_TYPE.POSITIVE,
        icon: '🎯',
        title: 'Great spending pace!',
        body: `You've spent ${formatCurrency(currExpenses)} so far — ${Math.abs(pace)}% below your usual pace for this point in the month. Keep it up!`,
        metric: `${pace}%`,
        metricLabel: 'vs expected',
        priority: 6,
        category: null,
      })
    }
  }

  // ── 2. Category MoM comparisons ─────────────────────────────────────────────
  for (const cat of EXPENSE_CATEGORIES) {
    const currSpent = spent(transactions, cat, current)
    const lastSpent = spent(transactions, cat, last)
    if (!currSpent && !lastSpent) continue
    const change = pct(currSpent, lastSpent)
    const catInfo = CATEGORIES[cat]

    if (lastSpent > 0 && change >= 40 && currSpent > 500) {
      insights.push({
        id: `mom-spike-${cat}`,
        type: INSIGHT_TYPE.WARNING,
        icon: catInfo.icon,
        title: `${catInfo.name} spending spiked`,
        body: `You've spent ${formatCurrency(currSpent)} on ${catInfo.name} this month — ${change}% more than last month (${formatCurrency(lastSpent)}). Consider checking if this is a one-time expense.`,
        metric: `+${change}%`,
        metricLabel: 'vs last month',
        priority: 8,
        category: cat,
      })
    } else if (lastSpent > 0 && change <= -30 && lastSpent > 500) {
      insights.push({
        id: `mom-drop-${cat}`,
        type: INSIGHT_TYPE.POSITIVE,
        icon: catInfo.icon,
        title: `${catInfo.name} spending down`,
        body: `Your ${catInfo.name} spend dropped by ${Math.abs(change)}% compared to last month — saving you ${formatCurrency(lastSpent - currSpent)}. Nice discipline!`,
        metric: `${change}%`,
        metricLabel: 'vs last month',
        priority: 5,
        category: cat,
      })
    }
  }

  // ── 3. Budget breaches ──────────────────────────────────────────────────────
  const currentBudgets = budgets.filter(b => b.month === current)
  for (const budget of currentBudgets) {
    const currSpent = spent(transactions, budget.category, current)
    const over = currSpent - budget.limit_amount
    const pctUsed = budget.limit_amount > 0 ? Math.round((currSpent / budget.limit_amount) * 100) : 0
    const catInfo = CATEGORIES[budget.category]

    if (pctUsed >= 100) {
      insights.push({
        id: `budget-over-${budget.category}`,
        type: INSIGHT_TYPE.DANGER,
        icon: catInfo?.icon || '⚠️',
        title: `${catInfo?.name || budget.category} budget exceeded`,
        body: `You've exceeded your ${catInfo?.name} budget by ${formatCurrency(over)}. You set a limit of ${formatCurrency(budget.limit_amount)} but have spent ${formatCurrency(currSpent)}.`,
        metric: `+${formatCurrency(over)}`,
        metricLabel: 'over budget',
        priority: 10,
        category: budget.category,
      })
    } else if (pctUsed >= 80 && day < days * 0.8) {
      insights.push({
        id: `budget-warn-${budget.category}`,
        type: INSIGHT_TYPE.WARNING,
        icon: catInfo?.icon || '⚠️',
        title: `${catInfo?.name || budget.category} at ${pctUsed}% of budget`,
        body: `You're ${pctUsed}% through your ${catInfo?.name} budget with ${days - day} days left in the month. Only ${formatCurrency(budget.limit_amount - currSpent)} remaining.`,
        metric: `${pctUsed}%`,
        metricLabel: 'budget used',
        priority: 7,
        category: budget.category,
      })
    }
  }

  // ── 4. Savings rate analysis ────────────────────────────────────────────────
  if (currIncome > 0) {
    if (savingsRate >= 30) {
      insights.push({
        id: 'savings-excellent',
        type: INSIGHT_TYPE.POSITIVE,
        icon: '💰',
        title: 'Excellent savings rate!',
        body: `You're saving ${savingsRate}% of your income this month — well above the recommended 20%. You've already saved ${formatCurrency(currIncome - currExpenses)} this month.`,
        metric: `${savingsRate}%`,
        metricLabel: 'savings rate',
        priority: 6,
        category: null,
      })
    } else if (savingsRate < 10 && savingsRate >= 0) {
      insights.push({
        id: 'savings-low',
        type: INSIGHT_TYPE.WARNING,
        icon: '📉',
        title: 'Savings rate is low',
        body: `You're saving only ${savingsRate}% of your income. Financial experts recommend saving at least 20%. Try reducing discretionary spending by ${formatCurrency(Math.round(currIncome * 0.2 - (currIncome - currExpenses)))} to hit the 20% goal.`,
        metric: `${savingsRate}%`,
        metricLabel: 'savings rate',
        priority: 8,
        category: null,
      })
    } else if (savingsRate < 0) {
      insights.push({
        id: 'savings-negative',
        type: INSIGHT_TYPE.DANGER,
        icon: '🚨',
        title: 'Spending exceeds income!',
        body: `Your expenses exceed your income this month by ${formatCurrency(Math.abs(currIncome - currExpenses))}. This is unsustainable — review your largest expense categories immediately.`,
        metric: `${savingsRate}%`,
        metricLabel: 'savings rate',
        priority: 10,
        category: null,
      })
    }
  }

  // ── 5. Top spending category insight ────────────────────────────────────────
  const breakdown = EXPENSE_CATEGORIES
    .map(cat => ({ cat, amount: spent(transactions, cat, current), ...CATEGORIES[cat] }))
    .filter(c => c.amount > 0)
    .sort((a, b) => b.amount - a.amount)

  if (breakdown.length > 0) {
    const top = breakdown[0]
    const topPct = currExpenses > 0 ? Math.round((top.amount / currExpenses) * 100) : 0
    if (topPct > 40 && top.cat !== 'rent') {
      insights.push({
        id: 'top-category',
        type: INSIGHT_TYPE.INFO,
        icon: top.icon,
        title: `${top.name} is your biggest spend`,
        body: `${top.name} accounts for ${topPct}% of your total spending this month (${formatCurrency(top.amount)}). This is unusually high — look for ways to reduce it.`,
        metric: `${topPct}%`,
        metricLabel: 'of total spend',
        priority: 5,
        category: top.cat,
      })
    }
  }

  // ── 6. Streak-based tip ──────────────────────────────────────────────────────
  const streak = profile?.streak || 0
  if (streak >= 7) {
    insights.push({
      id: 'streak-bonus',
      type: INSIGHT_TYPE.POSITIVE,
      icon: '🔥',
      title: `${streak}-day streak! Keep going`,
      body: `You've been tracking your finances for ${streak} consecutive days. Consistent tracking is correlated with 30% better savings outcomes. You're building a great habit!`,
      metric: `${streak} days`,
      metricLabel: 'streak',
      priority: 4,
      category: null,
    })
  }

  // ── 7. Goal deadline urgency ─────────────────────────────────────────────────
  const now = new Date()
  for (const goal of goals.filter(g => !g.completed && g.deadline)) {
    const deadline = new Date(goal.deadline)
    const daysLeft = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24))
    const remaining = goal.target_amount - goal.current_amount
    const pctDone = Math.round((goal.current_amount / goal.target_amount) * 100)

    if (daysLeft > 0 && daysLeft <= 30 && pctDone < 90) {
      insights.push({
        id: `goal-urgent-${goal.id}`,
        type: INSIGHT_TYPE.WARNING,
        icon: goal.icon || '🎯',
        title: `"${goal.name}" deadline approaching`,
        body: `Only ${daysLeft} days left to reach your "${goal.name}" goal. You need ${formatCurrency(remaining)} more (${100 - pctDone}% remaining). Consider adding ${formatCurrency(Math.ceil(remaining / daysLeft))} per day.`,
        metric: `${daysLeft}d left`,
        metricLabel: 'to deadline',
        priority: 8,
        category: null,
      })
    } else if (daysLeft > 0 && pctDone >= 90) {
      insights.push({
        id: `goal-almost-${goal.id}`,
        type: INSIGHT_TYPE.POSITIVE,
        icon: goal.icon || '🎯',
        title: `"${goal.name}" almost complete!`,
        body: `You're ${pctDone}% of the way to your "${goal.name}" goal — just ${formatCurrency(remaining)} to go! You're within reach.`,
        metric: `${pctDone}%`,
        metricLabel: 'complete',
        priority: 6,
        category: null,
      })
    }
  }

  // ── 8. 3-month trend ────────────────────────────────────────────────────────
  if (prevExpenses > 0 && lastExpenses > 0 && currExpenses > 0) {
    if (lastExpenses > prevExpenses && currExpenses > lastExpenses) {
      insights.push({
        id: 'trend-up',
        type: INSIGHT_TYPE.WARNING,
        icon: '📈',
        title: 'Spending trending upward',
        body: `Your expenses have increased 3 months in a row: ${formatCurrency(prevExpenses)} → ${formatCurrency(lastExpenses)} → ${formatCurrency(currExpenses)} (so far). Time to review your habits.`,
        metric: `+${pct(currExpenses, prevExpenses)}%`,
        metricLabel: 'vs 2 months ago',
        priority: 7,
        category: null,
      })
    } else if (lastExpenses < prevExpenses && currExpenses < lastExpenses) {
      insights.push({
        id: 'trend-down',
        type: INSIGHT_TYPE.POSITIVE,
        icon: '📉',
        title: 'Spending trending downward!',
        body: `Your expenses have dropped 3 months in a row: ${formatCurrency(prevExpenses)} → ${formatCurrency(lastExpenses)} → ${formatCurrency(currExpenses)}. Excellent financial discipline!`,
        metric: `-${Math.abs(pct(currExpenses, prevExpenses))}%`,
        metricLabel: 'vs 2 months ago',
        priority: 6,
        category: null,
      })
    }
  }

  // ── 9. Subscription audit ───────────────────────────────────────────────────
  const subSpend = spent(transactions, 'subscriptions', current)
  const lastSubSpend = spent(transactions, 'subscriptions', last)
  if (subSpend > 0) {
    const subPct = currIncome > 0 ? Math.round((subSpend / currIncome) * 100) : 0
    if (subPct >= 5) {
      insights.push({
        id: 'subscriptions',
        type: INSIGHT_TYPE.TIP,
        icon: '📱',
        title: 'Review your subscriptions',
        body: `You're spending ${formatCurrency(subSpend)} on subscriptions this month (${subPct}% of income). Audit your subscriptions — unused ones add up to ${formatCurrency(subSpend * 12)} per year.`,
        metric: formatCurrency(subSpend * 12),
        metricLabel: 'per year',
        priority: 5,
        category: 'subscriptions',
      })
    }
  }

  // ── 10. No-spend days ───────────────────────────────────────────────────────
  const txDays = new Set(
    transactions
      .filter(t => t.type === 'expense' && t.date?.startsWith(current))
      .map(t => t.date)
  )
  const noSpendDays = day - txDays.size
  if (noSpendDays >= 3) {
    insights.push({
      id: 'no-spend-days',
      type: INSIGHT_TYPE.POSITIVE,
      icon: '🏆',
      title: `${noSpendDays} no-spend days this month`,
      body: `You had ${noSpendDays} days with zero spending this month. Every no-spend day is money saved. Challenge yourself to beat this record next month!`,
      metric: `${noSpendDays} days`,
      metricLabel: 'no spending',
      priority: 4,
      category: null,
    })
  }

  // ── Sort by priority desc, deduplicate, return top N ─────────────────────────
  return insights
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 12)
}

// ─── Financial Health Score ───────────────────────────────────────────────────
export function calcHealthScore({ transactions, budgets, goals, profile }) {
  const months  = getLastNMonths(2)
  const current = months[1]

  const income   = totalIncome(transactions, current)
  const expenses = totalExpenses(transactions, current)
  const savings  = income > 0 ? (income - expenses) / income : 0

  let score = 0

  // Savings rate (max 30 pts)
  if (savings >= 0.30) score += 30
  else if (savings >= 0.20) score += 22
  else if (savings >= 0.10) score += 14
  else if (savings >= 0)    score += 7
  else score += 0

  // Budget adherence (max 25 pts)
  const currentBudgets = budgets.filter(b => b.month === current)
  if (currentBudgets.length > 0) {
    const overBudget = currentBudgets.filter(b => {
      const s = spent(transactions, b.category, current)
      return s > b.limit_amount
    }).length
    const adherence = 1 - overBudget / currentBudgets.length
    score += Math.round(adherence * 25)
  } else {
    score += 10 // partial credit for no budgets set
  }

  // Goals progress (max 20 pts)
  const activeGoals = goals.filter(g => !g.completed)
  if (activeGoals.length > 0) {
    const avgProg = activeGoals.reduce((s, g) => s + (g.current_amount / g.target_amount), 0) / activeGoals.length
    score += Math.round(avgProg * 20)
  } else {
    score += 5
  }

  // Streak (max 15 pts)
  const streak = profile?.streak || 0
  if (streak >= 30) score += 15
  else if (streak >= 14) score += 10
  else if (streak >= 7)  score += 7
  else if (streak >= 3)  score += 4
  else score += 0

  // Transaction volume — engagement (max 10 pts)
  const txCount = transactions.filter(t => t.date?.startsWith(current)).length
  if (txCount >= 15) score += 10
  else if (txCount >= 8) score += 6
  else if (txCount >= 3) score += 3

  return Math.min(Math.round(score), 100)
}

export function getHealthLabel(score) {
  if (score >= 80) return { label: 'Excellent', color: '#00d4aa' }
  if (score >= 65) return { label: 'Good',      color: '#3b82f6' }
  if (score >= 50) return { label: 'Fair',      color: '#ffb020' }
  if (score >= 35) return { label: 'Needs Work', color: '#f97316' }
  return               { label: 'Critical',    color: '#ff4757' }
}
