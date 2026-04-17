import AnimatedCounter from '../common/AnimatedCounter'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function NetWorthCard({ balance, monthlyChange }) {
  const isPositive = balance >= 0
  const changePositive = monthlyChange >= 0

  return (
    <div className="card card--accent-green" style={{ position: 'relative' }}>
      <div style={{ marginBottom: 8 }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Net Balance
        </span>
      </div>
      <div style={{ marginBottom: 12 }}>
        <AnimatedCounter
          value={balance}
          prefix="₹"
          className=""
          duration={1200}
        />
        <style>{`
          .card--accent-green .text-mono {
            font-size: 2rem;
            font-weight: 700;
            color: ${isPositive ? 'var(--accent-primary)' : 'var(--accent-danger)'};
          }
        `}</style>
      </div>
      <div className="flex" style={{ alignItems: 'center', gap: 6 }}>
        {changePositive ? (
          <TrendingUp size={14} style={{ color: 'var(--accent-primary)' }} />
        ) : (
          <TrendingDown size={14} style={{ color: 'var(--accent-danger)' }} />
        )}
        <span style={{
          fontSize: '0.8rem',
          color: changePositive ? 'var(--accent-primary)' : 'var(--accent-danger)',
          fontWeight: 600,
        }}>
          ₹{new Intl.NumberFormat('en-IN').format(Math.abs(monthlyChange))}
        </span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>this month</span>
      </div>
    </div>
  )
}
