import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { RISK_PROFILES } from '../../lib/gamification'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <div className="label">{payload[0].name}</div>
      <div className="value">{payload[0].value}%</div>
    </div>
  )
}

export default function PortfolioSuggestion({ profileKey }) {
  const profile = RISK_PROFILES[profileKey]
  if (!profile) return null

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 'var(--radius-md)',
          background: profile.color + '20',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.5rem',
        }}>
          {profileKey === 'conservative' ? '🛡️' : profileKey === 'moderate' ? '⚖️' : '🚀'}
        </div>
        <div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: 2 }}>
            <span style={{ color: profile.color }}>{profile.name}</span> Investor
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{profile.desc}</p>
        </div>
      </div>

      <h4 style={{ fontSize: '0.9rem', marginBottom: 16 }}>Recommended portfolio allocation</h4>

      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ width: 180, height: 180, flexShrink: 0 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={profile.allocation}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {profile.allocation.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {profile.allocation.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.85rem' }}>
              <div style={{ width: 10, height: 10, borderRadius: 'var(--radius-full)', background: item.color, flexShrink: 0 }} />
              <span style={{ flex: 1, color: 'var(--text-secondary)' }}>{item.name}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: item.color }}>{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
