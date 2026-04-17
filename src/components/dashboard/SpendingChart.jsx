import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { CATEGORIES } from '../../lib/financeUtils'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div className="custom-tooltip">
      <div className="label">{name}</div>
      <div className="value">₹{new Intl.NumberFormat('en-IN').format(value)}</div>
    </div>
  )
}

export default function SpendingChart({ categoryBreakdown, totalExpenses }) {
  const data = categoryBreakdown.map(c => ({
    name: c.name,
    value: c.spent,
    color: c.color,
    icon: c.icon,
  }))

  if (data.length === 0) {
    return (
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240 }}>
        <p style={{ color: 'var(--text-muted)' }}>No expenses this month</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Spending Breakdown</h4>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ width: 160, height: 160, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {data.slice(0, 5).map((item, i) => {
            const pct = totalExpenses > 0 ? Math.round((item.value / totalExpenses) * 100) : 0
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem' }}>
                <span>{item.icon}</span>
                <span style={{ flex: 1, color: 'var(--text-secondary)' }}>{item.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: '0.75rem' }}>{pct}%</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
