import { useState, useMemo } from 'react'
import { formatCurrency } from '../../lib/financeUtils'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <div className="label">Year {label}</div>
      <div className="value">₹{new Intl.NumberFormat('en-IN').format(Math.round(payload[0].value))}</div>
    </div>
  )
}

export default function SIPCalculator() {
  const [monthly, setMonthly] = useState(5000)
  const [years, setYears] = useState(10)
  const [rate, setRate] = useState(12)

  const result = useMemo(() => {
    const monthlyRate = rate / 100 / 12
    const months = years * 12
    const invested = monthly * months
    const corpus = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)
    const returns = corpus - invested

    // Generate chart data
    const chartData = []
    for (let y = 0; y <= years; y++) {
      const m = y * 12
      const inv = monthly * m
      const val = m === 0 ? 0 : monthly * ((Math.pow(1 + monthlyRate, m) - 1) / monthlyRate) * (1 + monthlyRate)
      chartData.push({ year: y, invested: Math.round(inv), value: Math.round(val) })
    }

    return { invested, corpus: Math.round(corpus), returns: Math.round(returns), chartData }
  }, [monthly, years, rate])

  return (
    <div className="card">
      <h4 style={{ marginBottom: 20, fontSize: '0.95rem' }}>📊 SIP Calculator</h4>

      {/* Sliders */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Monthly Investment</label>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
              {formatCurrency(monthly)}
            </span>
          </div>
          <input type="range" min="500" max="100000" step="500" value={monthly} onChange={e => setMonthly(+e.target.value)}
            style={{ width: '100%', accentColor: 'var(--accent-primary)' }} />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Time Period</label>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
              {years} years
            </span>
          </div>
          <input type="range" min="1" max="30" step="1" value={years} onChange={e => setYears(+e.target.value)}
            style={{ width: '100%', accentColor: 'var(--accent-primary)' }} />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Expected Return</label>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
              {rate}% p.a.
            </span>
          </div>
          <input type="range" min="4" max="20" step="0.5" value={rate} onChange={e => setRate(+e.target.value)}
            style={{ width: '100%', accentColor: 'var(--accent-primary)' }} />
        </div>
      </div>

      {/* Result */}
      <div className="sip-result">
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
          Estimated Corpus
        </div>
        <div className="corpus">{formatCurrency(result.corpus, true)}</div>
        <div className="invested">Invested: {formatCurrency(result.invested)}</div>
        <div className="returns">Returns: +{formatCurrency(result.returns)} ({Math.round((result.returns / result.invested) * 100)}%)</div>
      </div>

      {/* Chart */}
      <div style={{ width: '100%', height: 160, marginTop: 20 }}>
        <ResponsiveContainer>
          <AreaChart data={result.chartData}>
            <defs>
              <linearGradient id="sipGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} tickFormatter={v => v >= 100000 ? `${(v/100000).toFixed(0)}L` : v >= 1000 ? `${(v/1000).toFixed(0)}K` : v} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" stroke="var(--accent-primary)" fill="url(#sipGrad)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
