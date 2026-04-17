import { xpProgress, getLevelTier } from '../../lib/gamification'

export default function XPBar({ xp, level }) {
  const { progress, required, percentage } = xpProgress(xp)
  const tier = getLevelTier(level)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
          Level {level} — <span style={{ color: tier.color }}>{tier.title}</span>
        </span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          {progress} / {required} XP
        </span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-bar__fill"
          style={{ width: `${percentage}%`, background: tier.gradient }}
        />
      </div>
    </div>
  )
}
