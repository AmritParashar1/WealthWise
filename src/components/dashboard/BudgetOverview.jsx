import { CATEGORIES } from '../../lib/financeUtils'
import { getBudgetStatusColor } from '../../lib/financeUtils'

export default function BudgetOverview({ budgetStatus }) {
  if (budgetStatus.length === 0) {
    return (
      <div className="card">
        <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Budget Overview</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No budgets set for this month</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Budget Overview</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {budgetStatus.slice(0, 6).map((b) => (
          <div key={b.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{b.icon}</span>
                <span style={{ color: 'var(--text-secondary)' }}>{b.name}</span>
              </span>
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: getBudgetStatusColor(b.status) }}>
                {b.percentage}%
              </span>
            </div>
            <div className="progress-bar progress-bar--sm">
              <div
                className="progress-bar__fill"
                style={{
                  width: `${Math.min(b.percentage, 100)}%`,
                  background: getBudgetStatusColor(b.status),
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
