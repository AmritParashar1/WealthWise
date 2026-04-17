import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Wallet, Target, BookOpen, TrendingUp, Trophy, LogOut, Brain } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { xpProgress, getLevelTier } from '../../lib/gamification'

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/budget', icon: Wallet, label: 'Budget' },
  { to: '/goals', icon: Target, label: 'Goals' },
  { to: '/insights', icon: Brain, label: 'AI Insights', badge: true },
  { to: '/learn', icon: BookOpen, label: 'Learn' },
  { to: '/invest', icon: TrendingUp, label: 'Invest' },
  { to: '/achievements', icon: Trophy, label: 'Achievements' },
]

export default function Sidebar() {
  const { profile, signOut } = useAuth()
  const level = profile?.level || 1
  const xp = profile?.xp || 0
  const { progress, required, percentage } = xpProgress(xp)
  const tier = getLevelTier(level)

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">W</div>
        <span className="logo-text">
          Wealth<span className="text-gradient">Wise</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-item ${isActive ? 'nav-item--active' : ''}`}
          >
            <Icon size={20} className="nav-icon" />
            <span>{label}</span>
            {badge && (
              <span style={{
                marginLeft: 'auto', fontSize: '0.6rem', fontWeight: 700,
                padding: '2px 6px', borderRadius: 'var(--radius-full)',
                background: 'linear-gradient(135deg, #7c5cfc, #00d4aa)',
                color: 'white', letterSpacing: '0.03em',
              }}>AI</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        {/* Level Card */}
        <div className="sidebar-level">
          <div className="level-info">
            <span className="level-title">Lv.{level} {tier.title}</span>
            <span className="level-xp">{progress}/{required} XP</span>
          </div>
          <div className="progress-bar progress-bar--sm">
            <div
              className="progress-bar__fill"
              style={{ width: `${percentage}%`, background: tier.gradient }}
            />
          </div>
        </div>

        {/* Profile */}
        <div className="sidebar-profile">
          <div className="profile-avatar">
            {(profile?.username || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <div className="profile-name">{profile?.username || 'User'}</div>
            <div className="profile-email">{profile?.email || ''}</div>
          </div>
          <button
            className="btn--icon"
            onClick={signOut}
            data-tooltip="Sign out"
            style={{ color: 'var(--text-muted)', marginLeft: 'auto' }}
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}
