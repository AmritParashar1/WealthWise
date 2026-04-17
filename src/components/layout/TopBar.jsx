import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { Plus, Sun, Moon } from 'lucide-react'

export default function TopBar({ title, subtitle, onQuickAdd }) {
  const { profile } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const streak = profile?.streak || 0

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div>
          <h1 style={{ fontSize: '1.25rem', lineHeight: 1.3 }}>{title}</h1>
          {subtitle && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{subtitle}</p>}
        </div>
      </div>
      <div className="topbar-right">
        {streak > 0 && (
          <div className="streak-display">
            <span className="fire">🔥</span>
            <span>{streak} day streak</span>
          </div>
        )}

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          data-tooltip={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          style={{
            width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border)',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'all var(--transition-fast)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--accent-primary)'
            e.currentTarget.style.borderColor = 'var(--accent-primary)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'var(--text-secondary)'
            e.currentTarget.style.borderColor = 'var(--border)'
          }}
        >
          {theme === 'dark'
            ? <Sun size={16} strokeWidth={2} />
            : <Moon size={16} strokeWidth={2} />
          }
        </button>

        {onQuickAdd && (
          <button className="btn btn--primary btn--sm" onClick={onQuickAdd}>
            <Plus size={16} />
            Quick Add
          </button>
        )}
      </div>
    </div>
  )
}
