import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from 'recharts'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <div className="label">Day {label}</div>
      <div className="value">₹{new Intl.NumberFormat('en-IN').format(payload[0].value)}</div>
    </div>
  )
}

export default function SpendingTrend({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="card">
        <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Spending Trend</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No data yet</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Daily Spending</h4>
      <div style={{ width: '100%', height: 180 }}>
        <ResponsiveContainer>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-danger)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--accent-danger)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} tickFormatter={v => v >= 1000 ? `${v/1000}K` : v} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="amount" stroke="var(--accent-danger)" fill="url(#spendGrad)" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: 'var(--accent-danger)' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
