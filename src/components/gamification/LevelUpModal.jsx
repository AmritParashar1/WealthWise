import Modal from '../common/Modal'
import LevelBadge from './LevelBadge'
import { getLevelTier } from '../../lib/gamification'

export default function LevelUpModal({ isOpen, onClose, newLevel }) {
  const tier = getLevelTier(newLevel)

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="level-up-modal">
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>🎉</div>
        <div className="level-badge-large" style={{ background: tier.gradient }}>
          {newLevel}
        </div>
        <h2>Level Up!</h2>
        <div className="level-title">{tier.title}</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>
          You've reached Level {newLevel}! Keep up the amazing financial discipline!
        </p>
        <button className="btn btn--primary btn--lg" onClick={onClose}>
          🚀 Keep Going!
        </button>
      </div>
    </Modal>
  )
}
