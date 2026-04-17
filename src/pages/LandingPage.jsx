import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ArrowRight, Wallet, Target, BookOpen, TrendingUp } from 'lucide-react'

const features = [
  { icon: Wallet, title: 'Smart Budgeting', desc: 'Set category budgets, track every rupee, and get real-time alerts when you approach limits.', color: 'var(--accent-primary)' },
  { icon: Target, title: 'Savings Goals', desc: 'Set goals for anything — emergency fund, vacation, gadgets — and track progress visually.', color: 'var(--accent-secondary)' },
  { icon: BookOpen, title: 'Financial Literacy', desc: 'Bite-sized lessons and quizzes on budgeting, investing, credit scores, and more.', color: 'var(--accent-info)' },
  { icon: TrendingUp, title: 'Investment Guidance', desc: 'Discover your risk profile, get portfolio suggestions, and plan your SIPs.', color: 'var(--accent-warning)' },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const { loginAsDemo } = useAuth()

  function handleDemo() {
    loginAsDemo()
    navigate('/dashboard')
  }

  return (
    <div className="landing">
      {/* Hero */}
      <section className="landing-hero">
        <div className="animate-fade-in-up" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge badge--green" style={{ marginBottom: 24, fontSize: '0.8rem' }}>
            🎮 Gamified Personal Finance
          </div>
          <h1>
            Level Up Your <br />
            <span className="text-gradient">Finances</span>
          </h1>
          <p className="subtitle">
            Track budgets, crush savings goals, and master financial literacy — all while earning XP, 
            leveling up, and unlocking achievements. Finance made fun.
          </p>
          <div className="landing-cta" style={{ justifyContent: 'center' }}>
            <button className="btn btn--primary btn--lg" onClick={() => navigate('/auth')}>
              Get Started <ArrowRight size={18} />
            </button>
            <button className="btn btn--secondary btn--lg" onClick={handleDemo}>
              🚀 Try Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="landing-stats animate-fade-in">
        <div className="stat-item">
          <div className="stat-number">20+</div>
          <div className="stat-label">Achievements to Unlock</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">8</div>
          <div className="stat-label">Financial Lessons</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">10+</div>
          <div className="stat-label">Budget Categories</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">∞</div>
          <div className="stat-label">Savings Goals</div>
        </div>
      </div>

      {/* Features */}
      <section className="landing-features">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
          <h2>Everything you need to <span className="text-gradient">master your money</span></h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>
            Four powerful pillars, one app, and a gamification engine that keeps you coming back.
          </p>
        </div>
        <div className="grid-2 stagger-children">
          {features.map(({ icon: Icon, title, desc, color }, i) => (
            <div className="card feature-card card--interactive animate-fade-in-up" key={i}>
              <div className="feature-icon" style={{ background: color + '15' }}>
                <Icon size={28} style={{ color }} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Bottom */}
      <section style={{ textAlign: 'center', padding: 'var(--space-3xl) var(--space-xl)' }}>
        <h2 style={{ marginBottom: 16 }}>Ready to start your financial journey?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>
          Join now and start earning XP for every smart financial move.
        </p>
        <button className="btn btn--primary btn--lg" onClick={handleDemo}>
          🎮 Play Demo Now
        </button>
      </section>
    </div>
  )
}
