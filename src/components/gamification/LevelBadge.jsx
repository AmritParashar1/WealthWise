import { getLevelTier } from '../../lib/gamification'

export default function LevelBadge({ level, size = 'md' }) {
  const tier = getLevelTier(level)
  const sizes = {
    sm: { w: 40, h: 40, font: '1rem' },
    md: { w: 64, h: 64, font: '1.5rem' },
    lg: { w: 100, h: 100, font: '2.5rem' },
  }
  const s = sizes[size] || sizes.md

  return (
    <div style={{
      width: s.w, height: s.h,
      borderRadius: '50%',
      background: tier.gradient,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-heading)', fontWeight: 700,
      fontSize: s.font, color: 'white',
      boxShadow: `0 0 20px ${tier.color}40`,
      flexShrink: 0,
    }}>
      {level}
    </div>
  )
}
