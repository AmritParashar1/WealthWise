import { useAuth } from '../context/AuthContext'
import { useFinance } from '../context/FinanceContext'
import TopBar from '../components/layout/TopBar'
import XPBar from '../components/gamification/XPBar'
import LevelBadge from '../components/gamification/LevelBadge'
import AchievementGrid from '../components/gamification/AchievementGrid'
import { getLevelTier, ACHIEVEMENTS } from '../lib/gamification'
import { formatNumber } from '../lib/financeUtils'

export default function AchievementsPage() {
  const { profile } = useAuth()
  const { achievements, transactions, goals, quizScores } = useFinance()

  const level = profile?.level || 1
  const xp = profile?.xp || 0
  const tier = getLevelTier(level)
  const unlockedCount = achievements.length
  const totalAchievements = ACHIEVEMENTS.length

  const stats = [
    { label: 'Transactions Logged', value: transactions.length, icon: '📝' },
    { label: 'Goals Created', value: goals.length, icon: '🎯' },
    { label: 'Goals Completed', value: goals.filter(g => g.completed).length, icon: '✅' },
    { label: 'Quizzes Taken', value: quizScores.length, icon: '🧠' },
    { label: 'Total XP', value: formatNumber(xp), icon: '⚡' },
    { label: 'Current Streak', value: `${profile?.streak || 0} days`, icon: '🔥' },
  ]

  return (
    <>
      <TopBar title="Achievements" subtitle="Track your progress and milestones" />
      <div className="page-content">
        {/* Hero Section */}
        <div className="card animate-fade-in-up" style={{ textAlign: 'center', padding: 'var(--space-2xl)', marginBottom: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, marginBottom: 20 }}>
            <LevelBadge level={level} size="lg" />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                Level {level}
              </div>
              <div style={{ fontSize: '1.1rem', color: tier.color, fontWeight: 600 }}>
                {tier.title}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {unlockedCount} / {totalAchievements} achievements unlocked
              </div>
            </div>
          </div>
          <div style={{ maxWidth: 400, margin: '0 auto' }}>
            <XPBar xp={xp} level={level} />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid-3 stagger-children" style={{ marginBottom: 'var(--space-xl)' }}>
          {stats.map((stat, i) => (
            <div className="card animate-fade-in-up" key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{stat.icon}</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <h3 style={{ marginBottom: 'var(--space-md)' }}>
          🏆 All Achievements ({unlockedCount}/{totalAchievements})
        </h3>
        <AchievementGrid unlockedKeys={achievements} />
      </div>
    </>
  )
}
