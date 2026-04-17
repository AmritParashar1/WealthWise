import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import { useFinanceStats } from '../hooks/useFinanceStats'
import TopBar from '../components/layout/TopBar'
import CategoryBudgetCard from '../components/budget/CategoryBudgetCard'
import AddTransactionModal from '../components/budget/AddTransactionModal'
import TransactionList from '../components/budget/TransactionList'
import SpendingTrend from '../components/budget/SpendingTrend'
import AnimatedCounter from '../components/common/AnimatedCounter'
import { formatCurrency, getMonthKey, EXPENSE_CATEGORIES, CATEGORIES } from '../lib/financeUtils'
import Modal from '../components/common/Modal'

export default function BudgetPage() {
  const { addTransaction, deleteTransaction, setBudget, transactions, budgets } = useFinance()
  const { budgetStatus, monthlyExpenses, monthlyIncome, dailySpending } = useFinanceStats()
  const [showAddTx, setShowAddTx] = useState(false)
  const [showSetBudget, setShowSetBudget] = useState(false)
  const [budgetCategory, setBudgetCategory] = useState('food')
  const [budgetLimit, setBudgetLimit] = useState('')

  function handleSetBudget(e) {
    e.preventDefault()
    if (!budgetLimit) return
    setBudget(budgetCategory, parseFloat(budgetLimit))
    setBudgetLimit('')
    setShowSetBudget(false)
  }

  const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <>
      <TopBar title="Budget Tracker" subtitle="Track your spending and stay on target" onQuickAdd={() => setShowAddTx(true)} />
      <div className="page-content">
        {/* Summary Row */}
        <div className="grid-3" style={{ marginBottom: 'var(--space-lg)' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>This Month's Income</div>
            <AnimatedCounter value={monthlyIncome} prefix="₹" />
            <style>{`.grid-3 > div:nth-child(1) .text-mono { font-size: 1.5rem; font-weight: 700; color: var(--accent-primary); }`}</style>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>This Month's Expenses</div>
            <AnimatedCounter value={monthlyExpenses} prefix="₹" />
            <style>{`.grid-3 > div:nth-child(2) .text-mono { font-size: 1.5rem; font-weight: 700; color: var(--accent-danger); }`}</style>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>Remaining</div>
            <AnimatedCounter value={Math.max(monthlyIncome - monthlyExpenses, 0)} prefix="₹" />
            <style>{`.grid-3 > div:nth-child(3) .text-mono { font-size: 1.5rem; font-weight: 700; color: var(--accent-info); }`}</style>
          </div>
        </div>

        {/* Button row */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 'var(--space-lg)' }}>
          <button className="btn btn--primary" onClick={() => setShowAddTx(true)}>💸 Add Transaction</button>
          <button className="btn btn--secondary" onClick={() => setShowSetBudget(true)}>📋 Set Budget</button>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Left: Budget Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Category Budgets</h3>
            {budgetStatus.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: 32 }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: 12 }}>No budgets set yet</p>
                <button className="btn btn--primary btn--sm" onClick={() => setShowSetBudget(true)}>Set Your First Budget</button>
              </div>
            ) : (
              <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {budgetStatus.map(b => (
                  <div key={b.id} className="animate-fade-in-up">
                    <CategoryBudgetCard budget={b} />
                  </div>
                ))}
              </div>
            )}

            <SpendingTrend data={dailySpending} />
          </div>

          {/* Right: Transaction List */}
          <div>
            <TransactionList transactions={sorted} onDelete={deleteTransaction} />
          </div>
        </div>
      </div>

      <AddTransactionModal isOpen={showAddTx} onClose={() => setShowAddTx(false)} onAdd={addTransaction} />

      {/* Set Budget Modal */}
      <Modal isOpen={showSetBudget} onClose={() => setShowSetBudget(false)} title="Set Monthly Budget">
        <form className="auth-form" onSubmit={handleSetBudget}>
          <div className="input-group">
            <label>Category</label>
            <select className="select" value={budgetCategory} onChange={e => setBudgetCategory(e.target.value)}>
              {EXPENSE_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{CATEGORIES[cat].icon} {CATEGORIES[cat].name}</option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <label>Monthly Limit (₹)</label>
            <input className="input" type="number" placeholder="e.g., 8000" value={budgetLimit} onChange={e => setBudgetLimit(e.target.value)} min="100" required style={{ fontFamily: 'var(--font-mono)' }} />
          </div>
          <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: 8 }}>📋 Set Budget</button>
        </form>
      </Modal>
    </>
  )
}
