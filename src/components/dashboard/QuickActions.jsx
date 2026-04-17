import { useNavigate } from 'react-router-dom'
import { Plus, Target, BookOpen } from 'lucide-react'

export default function QuickActions({ onAddTransaction }) {
  const navigate = useNavigate()

  const actions = [
    { icon: Plus, label: 'Add Expense', color: 'var(--accent-primary)', onClick: onAddTransaction },
    { icon: Target, label: 'Set Goal', color: 'var(--accent-secondary)', onClick: () => navigate('/goals') },
    { icon: BookOpen, label: 'Take Quiz', color: 'var(--accent-info)', onClick: () => navigate('/learn') },
  ]

  return (
    <div className="card">
      <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>Quick Actions</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {actions.map(({ icon: Icon, label, color, onClick }, i) => (
          <button
            key={i}
            className="btn btn--secondary btn--full"
            onClick={onClick}
            style={{ justifyContent: 'flex-start', gap: 10, padding: '10px 14px' }}
          >
            <span style={{
              width: 28, height: 28, borderRadius: 'var(--radius-sm)',
              background: color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={14} style={{ color }} />
            </span>
            <span style={{ fontSize: '0.85rem' }}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
