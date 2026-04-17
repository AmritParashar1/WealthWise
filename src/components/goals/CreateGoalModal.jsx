import { useState } from 'react'
import Modal from '../common/Modal'

const ICONS = ['🎯', '🛡️', '💻', '✈️', '🏠', '🚗', '📚', '💍', '🎓', '💰', '🎮', '👗', '🏋️', '📱', '🎸']
const COLORS = ['#00d4aa', '#7c5cfc', '#3b82f6', '#f59e0b', '#ec4899', '#10b981', '#06b6d4', '#f97316', '#8b5cf6', '#ef4444']

export default function CreateGoalModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('')
  const [target, setTarget] = useState('')
  const [icon, setIcon] = useState('🎯')
  const [color, setColor] = useState('#00d4aa')
  const [deadline, setDeadline] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name || !target) return
    onAdd({
      name,
      target_amount: parseFloat(target),
      icon,
      color,
      deadline: deadline || null,
    })
    setName('')
    setTarget('')
    setIcon('🎯')
    setColor('#00d4aa')
    setDeadline('')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Savings Goal">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Goal Name</label>
          <input className="input" type="text" placeholder="e.g., Emergency Fund" value={name} onChange={e => setName(e.target.value)} required autoFocus />
        </div>

        <div className="input-group">
          <label>Target Amount (₹)</label>
          <input className="input" type="number" placeholder="e.g., 50000" value={target} onChange={e => setTarget(e.target.value)} min="100" required style={{ fontFamily: 'var(--font-mono)' }} />
        </div>

        <div className="input-group">
          <label>Icon</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {ICONS.map(ic => (
              <button
                key={ic}
                type="button"
                onClick={() => setIcon(ic)}
                style={{
                  width: 36, height: 36, borderRadius: 'var(--radius-sm)',
                  background: icon === ic ? 'var(--accent-primary-dim)' : 'var(--bg-tertiary)',
                  border: icon === ic ? '1px solid var(--accent-primary)' : '1px solid transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem', cursor: 'pointer',
                }}
              >
                {ic}
              </button>
            ))}
          </div>
        </div>

        <div className="input-group">
          <label>Color</label>
          <div style={{ display: 'flex', gap: 6 }}>
            {COLORS.map(c => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                style={{
                  width: 28, height: 28, borderRadius: 'var(--radius-full)',
                  background: c, border: color === c ? '2px solid white' : '2px solid transparent',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>

        <div className="input-group">
          <label>Deadline (optional)</label>
          <input className="input" type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
        </div>

        <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: 8 }}>
          🎯 Create Goal
        </button>
      </form>
    </Modal>
  )
}
