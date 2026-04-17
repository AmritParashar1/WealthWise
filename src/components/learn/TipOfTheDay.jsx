import { FINANCIAL_TIPS } from '../../lib/gamification'
import { Lightbulb } from 'lucide-react'

export default function TipOfTheDay() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000)
  const tip = FINANCIAL_TIPS[dayOfYear % FINANCIAL_TIPS.length]

  return (
    <div className="card" style={{ background: 'var(--accent-primary-dim)', borderColor: 'rgba(0,212,170,0.15)' }}>
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 'var(--radius-sm)',
          background: 'var(--accent-primary)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <Lightbulb size={16} style={{ color: 'var(--text-inverse)' }} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Tip of the Day
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{tip}</p>
        </div>
      </div>
    </div>
  )
}
