import ProgressRing from '../common/ProgressRing'
import { calcPercentage, formatCurrency } from '../../lib/financeUtils'
import { Plus } from 'lucide-react'

export default function GoalCard({ goal, onContribute }) {
  const pct = calcPercentage(goal.current_amount, goal.target_amount)
  const remaining = goal.target_amount - goal.current_amount
  const deadline = goal.deadline ? new Date(goal.deadline) : null
  const daysLeft = deadline ? Math.max(0, Math.ceil((deadline - new Date()) / 86400000)) : null

  return (
    <div className={`card card--interactive goal-card ${goal.completed ? 'card--accent-green' : ''}`}>
      <div className="goal-header">
        <div className="goal-icon" style={{ background: goal.color + '20' }}>
          {goal.icon}
        </div>
        <div style={{ flex: 1 }}>
          <h4 style={{ fontSize: '1rem', marginBottom: 2 }}>{goal.name}</h4>
          {daysLeft !== null && !goal.completed && (
            <span className="goal-deadline">
              {daysLeft === 0 ? 'Due today' : `${daysLeft} days left`}
            </span>
          )}
          {goal.completed && (
            <span className="badge badge--green">✅ Completed</span>
          )}
        </div>
        <ProgressRing progress={pct} size={64} strokeWidth={5} color={goal.color}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{pct}%</span>
        </ProgressRing>
      </div>

      <div className="goal-amounts">
        <span className="current">{formatCurrency(goal.current_amount)}</span>
        <span className="target">of {formatCurrency(goal.target_amount)}</span>
      </div>

      <div className="progress-bar">
        <div className="progress-bar__fill" style={{ width: `${pct}%`, background: goal.color }} />
      </div>

      {!goal.completed && onContribute && (
        <button
          className="btn btn--secondary btn--sm btn--full"
          onClick={() => onContribute(goal.id)}
          style={{ marginTop: 8 }}
        >
          <Plus size={14} /> Add Funds
        </button>
      )}
    </div>
  )
}
