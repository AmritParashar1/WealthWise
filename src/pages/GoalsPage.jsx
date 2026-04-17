import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import TopBar from '../components/layout/TopBar'
import GoalCard from '../components/goals/GoalCard'
import CreateGoalModal from '../components/goals/CreateGoalModal'
import Modal from '../components/common/Modal'
import EmptyState from '../components/common/EmptyState'
import AnimatedCounter from '../components/common/AnimatedCounter'
import { formatCurrency } from '../lib/financeUtils'
import { Plus } from 'lucide-react'

export default function GoalsPage() {
  const { goals, addGoal, contributeToGoal } = useFinance()
  const [showCreate, setShowCreate] = useState(false)
  const [showContribute, setShowContribute] = useState(null)
  const [contributeAmount, setContributeAmount] = useState('')

  const activeGoals = goals.filter(g => !g.completed)
  const completedGoals = goals.filter(g => g.completed)
  const totalSaved = goals.reduce((s, g) => s + g.current_amount, 0)

  function handleContribute(e) {
    e.preventDefault()
    if (!contributeAmount || !showContribute) return
    contributeToGoal(showContribute, parseFloat(contributeAmount))
    setContributeAmount('')
    setShowContribute(null)
  }

  return (
    <>
      <TopBar title="Savings Goals" subtitle="Track and achieve your financial goals" />
      <div className="page-content">
        {/* Summary */}
        <div className="grid-3" style={{ marginBottom: 'var(--space-lg)' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>Total Saved</div>
            <AnimatedCounter value={totalSaved} prefix="₹" />
            <style>{`.grid-3 > div:nth-child(1) .text-mono { font-size: 1.5rem; font-weight: 700; color: var(--accent-primary); }`}</style>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>Active Goals</div>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--accent-secondary)' }}>{activeGoals.length}</span>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>Completed</div>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--accent-warning)' }}>{completedGoals.length}</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
          <h3>Active Goals</h3>
          <button className="btn btn--primary" onClick={() => setShowCreate(true)}>
            <Plus size={16} /> New Goal
          </button>
        </div>

        {activeGoals.length === 0 ? (
          <EmptyState
            icon="🎯"
            title="No active goals"
            message="Set a savings goal and start working toward it!"
            action="Create Goal"
            onAction={() => setShowCreate(true)}
          />
        ) : (
          <div className="grid-2 stagger-children">
            {activeGoals.map(goal => (
              <div key={goal.id} className="animate-fade-in-up">
                <GoalCard goal={goal} onContribute={(id) => setShowContribute(id)} />
              </div>
            ))}
          </div>
        )}

        {completedGoals.length > 0 && (
          <>
            <h3 style={{ margin: 'var(--space-xl) 0 var(--space-md)' }}>✅ Completed Goals</h3>
            <div className="grid-2">
              {completedGoals.map(goal => (
                <GoalCard key={goal.id} goal={goal} />
              ))}
            </div>
          </>
        )}
      </div>

      <CreateGoalModal isOpen={showCreate} onClose={() => setShowCreate(false)} onAdd={addGoal} />

      <Modal isOpen={!!showContribute} onClose={() => setShowContribute(null)} title="Add Funds to Goal">
        <form className="auth-form" onSubmit={handleContribute}>
          <div className="input-group">
            <label>Amount (₹)</label>
            <input className="input" type="number" placeholder="Enter amount" value={contributeAmount} onChange={e => setContributeAmount(e.target.value)} min="1" required autoFocus style={{ fontFamily: 'var(--font-mono)' }} />
          </div>
          <button type="submit" className="btn btn--primary btn--full">💰 Add Funds</button>
        </form>
      </Modal>
    </>
  )
}
