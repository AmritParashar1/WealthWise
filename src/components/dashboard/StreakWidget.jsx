import { Flame } from 'lucide-react'

export default function StreakWidget({ streak, longestStreak }) {
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{
        width: 48, height: 48, borderRadius: 'var(--radius-md)',
        background: 'var(--accent-warning-dim)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.5rem', flexShrink: 0,
      }}>
        <span className="animate-fire">🔥</span>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--accent-warning)', lineHeight: 1 }}>
          {streak}
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
          day streak
        </div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Best</div>
        <div style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{longestStreak}</div>
      </div>
    </div>
  )
}
