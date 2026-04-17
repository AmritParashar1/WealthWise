import { createContext, useContext, useState, useCallback } from 'react'
import { useAuth } from './AuthContext'
import { DEMO_TRANSACTIONS, DEMO_BUDGETS, DEMO_GOALS, DEMO_ACHIEVEMENTS, DEMO_QUIZ_SCORES, DEMO_RISK_PROFILE } from '../data/demoData'
import { generateId, getMonthKey } from '../lib/financeUtils'
import { calculateLevel, XP_AWARDS } from '../lib/gamification'

const FinanceContext = createContext(null)

export function FinanceProvider({ children }) {
  const { profile, updateProfile } = useAuth()

  const [transactions, setTransactions] = useState([])
  const [budgets, setBudgets] = useState([])
  const [goals, setGoals] = useState([])
  const [achievements, setAchievements] = useState([])
  const [quizScores, setQuizScores] = useState([])
  const [riskProfile, setRiskProfile] = useState(null)
  const [initialized, setInitialized] = useState(false)
  const [levelUpInfo, setLevelUpInfo] = useState(null)

  // ─── Initialize with demo data ───────────────────────────────────────────
  const initDemo = useCallback(() => {
    setTransactions([...DEMO_TRANSACTIONS])
    setBudgets([...DEMO_BUDGETS])
    setGoals([...DEMO_GOALS])
    setAchievements([...DEMO_ACHIEVEMENTS])
    setQuizScores([...DEMO_QUIZ_SCORES])
    setRiskProfile(DEMO_RISK_PROFILE)
    setInitialized(true)
  }, [])

  const initFresh = useCallback(() => {
    setTransactions([])
    setBudgets([])
    setGoals([])
    setAchievements([])
    setQuizScores([])
    setRiskProfile(null)
    setInitialized(true)
  }, [])

  // ─── XP Helper ────────────────────────────────────────────────────────────
  const awardXP = useCallback((amount) => {
    if (!profile) return
    const newXP = (profile.xp || 0) + amount
    const oldLevel = profile.level || 1
    const newLevel = calculateLevel(newXP)
    updateProfile({ xp: newXP, level: newLevel })
    if (newLevel > oldLevel) {
      setLevelUpInfo({ oldLevel, newLevel })
    }
  }, [profile, updateProfile])

  const dismissLevelUp = useCallback(() => {
    setLevelUpInfo(null)
  }, [])

  // ─── Achievement Helper ───────────────────────────────────────────────────
  const unlockAchievement = useCallback((key) => {
    setAchievements(prev => {
      if (prev.includes(key)) return prev
      return [...prev, key]
    })
  }, [])

  // ─── Transactions ─────────────────────────────────────────────────────────
  const addTransaction = useCallback((tx) => {
    const newTx = { ...tx, id: generateId(), date: tx.date || new Date().toISOString().split('T')[0] }
    setTransactions(prev => [newTx, ...prev])
    awardXP(XP_AWARDS.ADD_TRANSACTION)

    // Check first transaction achievement
    unlockAchievement('first_transaction')

    return newTx
  }, [awardXP, unlockAchievement])

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }, [])

  // ─── Budgets ──────────────────────────────────────────────────────────────
  const setBudget = useCallback((category, limitAmount, month = getMonthKey()) => {
    setBudgets(prev => {
      const existing = prev.findIndex(b => b.category === category && b.month === month)
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = { ...updated[existing], limit_amount: limitAmount }
        return updated
      }
      return [...prev, { id: generateId(), category, limit_amount: limitAmount, month }]
    })
    unlockAchievement('budget_set')
  }, [unlockAchievement])

  const deleteBudget = useCallback((id) => {
    setBudgets(prev => prev.filter(b => b.id !== id))
  }, [])

  // ─── Goals ────────────────────────────────────────────────────────────────
  const addGoal = useCallback((goal) => {
    const newGoal = { ...goal, id: generateId(), current_amount: 0, completed: false }
    setGoals(prev => [...prev, newGoal])
    awardXP(XP_AWARDS.CONTRIBUTE_GOAL)
    unlockAchievement('goal_created')
    return newGoal
  }, [awardXP, unlockAchievement])

  const contributeToGoal = useCallback((goalId, amount) => {
    setGoals(prev => prev.map(g => {
      if (g.id !== goalId) return g
      const newAmount = Math.min(g.current_amount + amount, g.target_amount)
      const pct = newAmount / g.target_amount

      // Check milestones
      if (pct >= 0.25) unlockAchievement('goal_25')
      if (pct >= 0.50) unlockAchievement('goal_50')

      if (newAmount >= g.target_amount) {
        unlockAchievement('goal_complete')
        awardXP(XP_AWARDS.COMPLETE_GOAL)
        return { ...g, current_amount: g.target_amount, completed: true }
      }

      return { ...g, current_amount: newAmount }
    }))
    awardXP(XP_AWARDS.CONTRIBUTE_GOAL)
  }, [awardXP, unlockAchievement])

  const deleteGoal = useCallback((id) => {
    setGoals(prev => prev.filter(g => g.id !== id))
  }, [])

  // ─── Quizzes ──────────────────────────────────────────────────────────────
  const submitQuiz = useCallback((quizId, score, total) => {
    const xpEarned = score * XP_AWARDS.QUIZ_CORRECT
    setQuizScores(prev => [...prev, { quiz_id: quizId, score, total }])
    awardXP(xpEarned)

    if (score === total) unlockAchievement('quiz_perfect')
    const totalQuizzes = quizScores.length + 1
    if (totalQuizzes >= 5) unlockAchievement('quiz_5')

    return xpEarned
  }, [awardXP, unlockAchievement, quizScores])

  // ─── Risk Profile ─────────────────────────────────────────────────────────
  const setUserRiskProfile = useCallback((profileKey) => {
    setRiskProfile(profileKey)
    awardXP(XP_AWARDS.RISK_PROFILE)
    unlockAchievement('invest_quiz')
  }, [awardXP, unlockAchievement])

  // ─── Computed values ──────────────────────────────────────────────────────
  const getMonthTransactions = useCallback((month = getMonthKey()) => {
    return transactions.filter(t => t.date && t.date.startsWith(month))
  }, [transactions])

  const getMonthExpenses = useCallback((month) => {
    return getMonthTransactions(month).filter(t => t.type === 'expense')
  }, [getMonthTransactions])

  const getMonthIncome = useCallback((month) => {
    return getMonthTransactions(month).filter(t => t.type === 'income')
  }, [getMonthTransactions])

  const getCategorySpent = useCallback((category, month = getMonthKey()) => {
    return getMonthExpenses(month)
      .filter(t => t.category === category)
      .reduce((sum, t) => sum + t.amount, 0)
  }, [getMonthExpenses])

  const getTotalExpenses = useCallback((month = getMonthKey()) => {
    return getMonthExpenses(month).reduce((sum, t) => sum + t.amount, 0)
  }, [getMonthExpenses])

  const getTotalIncome = useCallback((month = getMonthKey()) => {
    return getMonthIncome(month).reduce((sum, t) => sum + t.amount, 0)
  }, [getMonthIncome])

  const getBalance = useCallback(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    return income - expense
  }, [transactions])

  const getTotalSaved = useCallback(() => {
    return goals.reduce((sum, g) => sum + g.current_amount, 0)
  }, [goals])

  return (
    <FinanceContext.Provider value={{
      // State
      transactions, budgets, goals, achievements, quizScores, riskProfile,
      initialized, levelUpInfo,

      // Init
      initDemo, initFresh,

      // Actions
      addTransaction, deleteTransaction,
      setBudget, deleteBudget,
      addGoal, contributeToGoal, deleteGoal,
      submitQuiz,
      setUserRiskProfile,
      awardXP, unlockAchievement, dismissLevelUp,

      // Computed
      getMonthTransactions, getMonthExpenses, getMonthIncome,
      getCategorySpent, getTotalExpenses, getTotalIncome,
      getBalance, getTotalSaved,
    }}>
      {children}
    </FinanceContext.Provider>
  )
}

export function useFinance() {
  const context = useContext(FinanceContext)
  if (!context) throw new Error('useFinance must be used within FinanceProvider')
  return context
}
