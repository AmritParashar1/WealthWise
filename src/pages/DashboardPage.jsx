import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useFinance } from '../context/FinanceContext'
import { useFinanceStats } from '../hooks/useFinanceStats'
import TopBar from '../components/layout/TopBar'
import NetWorthCard from '../components/dashboard/NetWorthCard'
import SpendingChart from '../components/dashboard/SpendingChart'
import IncomeVsExpense from '../components/dashboard/IncomeVsExpense'
import BudgetOverview from '../components/dashboard/BudgetOverview'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import SavingsGoalWidget from '../components/dashboard/SavingsGoalWidget'
import StreakWidget from '../components/dashboard/StreakWidget'
import QuickActions from '../components/dashboard/QuickActions'
import TipOfTheDay from '../components/learn/TipOfTheDay'
import AnimatedCounter from '../components/common/AnimatedCounter'
import AddTransactionModal from '../components/budget/AddTransactionModal'

export default function DashboardPage() {
  const { profile } = useAuth()
  const { addTransaction, goals } = useFinance()
  const { netWorth, monthlyBalance, monthlyIncome, monthlyExpenses, savingsRate, categoryBreakdown, budgetStatus, monthlyTrend, recentTransactions } = useFinanceStats()
  const [showAddTx, setShowAddTx] = useState(false)

  return (
    <>
      <TopBar title={`Welcome back, ${profile?.username || 'User'} 👋`} subtitle="Here's your financial overview" onQuickAdd={() => setShowAddTx(true)} />
      <div className="page-content">
        <div className="dashboard-grid stagger-children">
          {/* Row 1: Stats Cards */}
          <div className="animate-fade-in-up">
            <NetWorthCard balance={netWorth} monthlyChange={monthlyBalance} />
          </div>

          <div className="card animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Monthly Income</div>
            <AnimatedCounter value={monthlyIncome} prefix="₹" className="" />
            <style>{`.dashboard-grid > div:nth-child(2) .text-mono { font-size: 1.5rem; font-weight: 700; color: var(--accent-primary); }`}</style>
          </div>

          <div className="card animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Monthly Expenses</div>
            <AnimatedCounter value={monthlyExpenses} prefix="₹" className="" />
            <style>{`.dashboard-grid > div:nth-child(3) .text-mono { font-size: 1.5rem; font-weight: 700; color: var(--accent-danger); }`}</style>
          </div>

          <div className="card animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Savings Rate</div>
            <span className="text-mono" style={{ fontSize: '1.5rem', fontWeight: 700, color: savingsRate >= 20 ? 'var(--accent-primary)' : 'var(--accent-warning)' }}>
              {savingsRate}%
            </span>
          </div>

          {/* Row 2: Charts */}
          <div className="span-2 animate-fade-in-up">
            <IncomeVsExpense data={monthlyTrend} />
          </div>

          <div className="animate-fade-in-up">
            <SpendingChart categoryBreakdown={categoryBreakdown} totalExpenses={monthlyExpenses} />
          </div>

          <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            <StreakWidget streak={profile?.streak || 0} longestStreak={profile?.longest_streak || 0} />
            <TipOfTheDay />
          </div>

          {/* Row 3: Details */}
          <div className="span-2 animate-fade-in-up">
            <RecentTransactions transactions={recentTransactions} />
          </div>

          <div className="animate-fade-in-up">
            <BudgetOverview budgetStatus={budgetStatus} />
          </div>

          <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            <SavingsGoalWidget goals={goals} />
            <QuickActions onAddTransaction={() => setShowAddTx(true)} />
          </div>
        </div>
      </div>

      <AddTransactionModal
        isOpen={showAddTx}
        onClose={() => setShowAddTx(false)}
        onAdd={addTransaction}
      />
    </>
  )
}
