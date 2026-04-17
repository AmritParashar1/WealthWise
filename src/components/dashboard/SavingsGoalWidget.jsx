import ProgressRing from '../common/ProgressRing'
import { calcPercentage, formatCurrency } from '../../lib/financeUtils'

export default function SavingsGoalWidget({ goals }) {
  const activeGoals = goals.filter(g => !g.completed).slice(0, 3)

  if (activeGoals.length === 0) {
    return (
      <div className="card">
        <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Savings Goals</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No active goals</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Savings Goals</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {activeGoals.map(goal => {
          const pct = calcPercentage(goal.current_amount, goal.target_amount)
          return (
            <div key={goal.id} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <ProgressRing progress={pct} size={48} strokeWidth={4} color={goal.color}>
                <span style={{ fontSize: '1rem' }}>{goal.icon}</span>
              </ProgressRing>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 2 }}>{goal.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {formatCurrency(goal.current_amount, true)} / {formatCurrency(goal.target_amount, true)}
                </div>
              </div>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                fontFamily: 'var(--font-mono)',
                color: goal.color
              }}>
                {pct}%
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
