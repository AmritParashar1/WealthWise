import { formatCurrency, getBudgetStatusColor } from '../../lib/financeUtils'

export default function CategoryBudgetCard({ budget }) {
  const { icon, name, spent, limit_amount, percentage, status } = budget
  const remaining = Math.max(limit_amount - spent, 0)
  const statusColor = getBudgetStatusColor(status)

  return (
    <div className="card card--interactive">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 'var(--radius-md)',
          background: statusColor + '20',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.1rem', flexShrink: 0,
        }}>
          {icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{name}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {status === 'over' ? '⚠️ Over budget!' : `₹${new Intl.NumberFormat('en-IN').format(remaining)} remaining`}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '0.9rem', color: statusColor }}>
            {percentage}%
          </div>
        </div>
      </div>

      <div className="progress-bar">
        <div
          className="progress-bar__fill"
          style={{
            width: `${Math.min(percentage, 100)}%`,
            background: statusColor,
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
        <span style={{ color: 'var(--text-muted)' }}>Spent: {formatCurrency(spent)}</span>
        <span style={{ color: 'var(--text-muted)' }}>Limit: {formatCurrency(limit_amount)}</span>
      </div>
    </div>
  )
}
