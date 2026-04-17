import { useMemo, useState, useEffect } from 'react'
import { useFinance } from '../../context/FinanceContext'
import { useAuth } from '../../context/AuthContext'
import { generateInsights, calcHealthScore, getHealthLabel, INSIGHT_TYPE } from '../../lib/insights'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, TrendingUp, TrendingDown, AlertTriangle, Zap } from 'lucide-react'

const TYPE_CONFIG = {
  [INSIGHT_TYPE.POSITIVE]: { color: 'var(--accent-primary)',   bg: 'var(--accent-primary-dim)',   Icon: TrendingDown },
  [INSIGHT_TYPE.WARNING]:  { color: 'var(--accent-warning)',   bg: 'var(--accent-warning-dim)',   Icon: AlertTriangle },
  [INSIGHT_TYPE.DANGER]:   { color: 'var(--accent-danger)',    bg: 'var(--accent-danger-dim)',    Icon: Zap },
  [INSIGHT_TYPE.INFO]:     { color: 'var(--accent-info)',      bg: 'var(--accent-info-dim)',      Icon: TrendingUp },
  [INSIGHT_TYPE.TIP]:      { color: 'var(--accent-secondary)', bg: 'var(--accent-secondary-dim)', Icon: Brain },
}

function TypewriterText({ text, delay = 0 }) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  useEffect(() => {
    if (!started) return
    setDisplayed('')
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
      }
    }, 18)
    return () => clearInterval(interval)
  }, [text, started])

  return <span>{displayed}<span className="typewriter-cursor" /></span>
}

function InsightRow({ insight, index, animate }) {
  const cfg = TYPE_CONFIG[insight.type] || TYPE_CONFIG[INSIGHT_TYPE.INFO]
  return (
    <div
      className="insight-row"
      style={{
        display: 'flex',
        gap: 14,
        padding: '14px 0',
        borderBottom: '1px solid var(--border)',
        animation: animate ? `fadeInUp 0.4s ease-out ${index * 80}ms both` : 'none',
      }}
    >
      {/* Icon */}
      <div style={{
        width: 38, height: 38, borderRadius: 'var(--radius-sm)',
        background: cfg.bg, display: 'flex', alignItems: 'center',
        justifyContent: 'center', flexShrink: 0, fontSize: '1.1rem',
      }}>
        {insight.icon}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
            {insight.title}
          </span>
          <span style={{
            fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px',
            borderRadius: 'var(--radius-full)', background: cfg.bg, color: cfg.color,
            whiteSpace: 'nowrap',
          }}>
            {insight.metric}
          </span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {animate && index === 0
            ? <TypewriterText text={insight.body} delay={200} />
            : insight.body
          }
        </p>
      </div>
    </div>
  )
}

export default function InsightsPanel({ maxDisplay = 3 }) {
  const { transactions, budgets, goals } = useFinance()
  const { profile } = useAuth()
  const [animate, setAnimate] = useState(false)

  const insights = useMemo(() =>
    generateInsights({ transactions, budgets, goals, profile }),
    [transactions, budgets, goals, profile]
  )

  const healthScore = useMemo(() =>
    calcHealthScore({ transactions, budgets, goals, profile }),
    [transactions, budgets, goals, profile]
  )

  const healthLabel = getHealthLabel(healthScore)
  const visible = insights.slice(0, maxDisplay)

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-md)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, #7c5cfc, #00d4aa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Brain size={16} color="white" />
          </div>
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: 0 }}>AI Insights</h4>
          </div>
        </div>

        {/* Health Score Badge */}
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)',
            color: healthLabel.color, lineHeight: 1,
          }}>
            {healthScore}
          </div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {healthLabel.label}
          </div>
        </div>
      </div>

      {/* Health bar */}
      <div style={{ marginBottom: 'var(--space-md)' }}>
        <div className="progress-bar progress-bar--sm">
          <div
            className="progress-bar__fill"
            style={{
              width: `${healthScore}%`,
              background: `linear-gradient(90deg, ${healthLabel.color}88, ${healthLabel.color})`,
              transition: 'width 1s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Financial Health Score</span>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{healthScore}/100</span>
        </div>
      </div>

      {/* Insight list */}
      {visible.length === 0 ? (
        <div style={{ padding: 'var(--space-lg)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Add some transactions to receive personalized insights 💡
        </div>
      ) : (
        <div style={{ flex: 1 }}>
          {visible.map((ins, i) => (
            <InsightRow key={ins.id} insight={ins} index={i} animate={animate} />
          ))}
        </div>
      )}

      {/* Footer CTA */}
      {insights.length > maxDisplay && (
        <Link
          to="/insights"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            marginTop: 'var(--space-md)', padding: '10px',
            borderRadius: 'var(--radius-md)', background: 'var(--accent-secondary-dim)',
            color: 'var(--accent-secondary)', fontSize: '0.85rem', fontWeight: 600,
            textDecoration: 'none', transition: 'all var(--transition-fast)',
          }}
        >
          View all {insights.length} insights <ArrowRight size={14} />
        </Link>
      )}
      {insights.length <= maxDisplay && insights.length > 0 && (
        <Link
          to="/insights"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            marginTop: 'var(--space-md)', padding: '10px',
            borderRadius: 'var(--radius-md)', background: 'var(--bg-tertiary)',
            color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600,
            textDecoration: 'none', transition: 'all var(--transition-fast)',
          }}
        >
          Full Analysis <ArrowRight size={14} />
        </Link>
      )}
    </div>
  )
}
