import { useMemo, useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import { useAuth } from '../context/AuthContext'
import { generateInsights, calcHealthScore, getHealthLabel, INSIGHT_TYPE } from '../lib/insights'
import { getLastNMonths, CATEGORIES, EXPENSE_CATEGORIES, formatCurrency } from '../lib/financeUtils'
import TopBar from '../components/layout/TopBar'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts'
import { Brain, TrendingUp, TrendingDown, AlertTriangle, Zap, ChevronDown, ChevronUp, Shield } from 'lucide-react'

const TYPE_CONFIG = {
  [INSIGHT_TYPE.POSITIVE]: { color: '#00d4aa', bg: 'rgba(0,212,170,0.12)', label: 'Positive',  Icon: TrendingDown  },
  [INSIGHT_TYPE.WARNING]:  { color: '#ffb020', bg: 'rgba(255,176,32,0.12)', label: 'Warning',   Icon: AlertTriangle },
  [INSIGHT_TYPE.DANGER]:   { color: '#ff4757', bg: 'rgba(255,71,87,0.12)',  label: 'Action',    Icon: Zap           },
  [INSIGHT_TYPE.INFO]:     { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', label: 'Info',      Icon: TrendingUp    },
  [INSIGHT_TYPE.TIP]:      { color: '#7c5cfc', bg: 'rgba(124,92,252,0.12)', label: 'Tip',       Icon: Brain         },
}

const FILTER_OPTIONS = ['all', INSIGHT_TYPE.DANGER, INSIGHT_TYPE.WARNING, INSIGHT_TYPE.POSITIVE, INSIGHT_TYPE.INFO, INSIGHT_TYPE.TIP]
const FILTER_LABELS  = { all: 'All', positive: '✅ Positive', warning: '⚠️ Warnings', danger: '🚨 Action', info: 'ℹ️ Info', tip: '💡 Tips' }

function HealthGauge({ score, label, color }) {
  const deg = (score / 100) * 180
  return (
    <div style={{ position: 'relative', width: 200, height: 110, margin: '0 auto' }}>
      {/* Track */}
      <svg width="200" height="110" viewBox="0 0 200 110">
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#ff4757" />
            <stop offset="30%"  stopColor="#ffb020" />
            <stop offset="60%"  stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#00d4aa" />
          </linearGradient>
        </defs>
        {/* Background arc */}
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" strokeLinecap="round"
        />
        {/* Colored arc */}
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none" stroke="url(#gaugeGrad)" strokeWidth="14" strokeLinecap="round"
          strokeDasharray={`${(score / 100) * 283} 283`}
          style={{ transition: 'stroke-dasharray 1.2s cubic-bezier(0.22,1,0.36,1)' }}
        />
        {/* Needle */}
        <g transform={`translate(100, 100) rotate(${deg - 90})`}>
          <line x1="0" y1="0" x2="0" y2="-72" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="5" fill={color} />
        </g>
      </svg>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color, lineHeight: 1 }}>{score}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>{label}</div>
      </div>
    </div>
  )
}

function HealthDimension({ name, value, color, icon }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ fontSize: '1.1rem', width: 24, flexShrink: 0 }}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{name}</span>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color }}>{value}/100</span>
        </div>
        <div className="progress-bar progress-bar--sm">
          <div className="progress-bar__fill" style={{ width: `${value}%`, background: color }} />
        </div>
      </div>
    </div>
  )
}

function InsightCard({ insight, index }) {
  const [expanded, setExpanded] = useState(false)
  const cfg = TYPE_CONFIG[insight.type] || TYPE_CONFIG[INSIGHT_TYPE.INFO]
  const { Icon } = cfg

  return (
    <div
      className="card card--interactive"
      style={{
        borderLeft: `3px solid ${cfg.color}`,
        animation: `fadeInUp 0.4s ease-out ${index * 60}ms both`,
        cursor: 'pointer',
      }}
      onClick={() => setExpanded(e => !e)}
    >
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {/* Icon */}
        <div style={{
          width: 44, height: 44, borderRadius: 'var(--radius-md)',
          background: cfg.bg, display: 'flex', alignItems: 'center',
          justifyContent: 'center', flexShrink: 0, fontSize: '1.3rem',
        }}>
          {insight.icon}
        </div>

        {/* Main */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>{insight.title}</h4>
            <span style={{
              fontSize: '0.7rem', fontWeight: 700, padding: '2px 10px',
              borderRadius: 'var(--radius-full)', background: cfg.bg, color: cfg.color,
            }}>
              {cfg.label}
            </span>
          </div>

          {/* Metric callout */}
          <div style={{ display: 'flex', gap: 'var(--space-lg)', marginTop: 10 }}>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: cfg.color }}>
                {insight.metric}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {insight.metricLabel}
              </div>
            </div>
          </div>

          {/* Body — collapsible */}
          {expanded && (
            <p style={{
              fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65,
              marginTop: 12, animation: 'fadeIn 0.2s ease-out',
            }}>
              {insight.body}
            </p>
          )}
        </div>

        {/* Expand toggle */}
        <button
          style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: 4 }}
          onClick={e => { e.stopPropagation(); setExpanded(x => !x) }}
        >
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>
    </div>
  )
}

function SpendingTrendRadar({ transactions }) {
  const months = getLastNMonths(2)
  const current = months[1]
  const last    = months[0]

  const data = EXPENSE_CATEGORIES.slice(0, 7).map(cat => {
    const currAmt = transactions.filter(t => t.type === 'expense' && t.category === cat && t.date?.startsWith(current)).reduce((s, t) => s + t.amount, 0)
    const lastAmt = transactions.filter(t => t.type === 'expense' && t.category === cat && t.date?.startsWith(last)).reduce((s, t) => s + t.amount, 0)
    return {
      subject: CATEGORIES[cat].name.split(' ')[0],
      current: Math.round(currAmt / 100),
      last: Math.round(lastAmt / 100),
    }
  }).filter(d => d.current > 0 || d.last > 0)

  return (
    <div className="card">
      <h4 style={{ marginBottom: 'var(--space-md)', fontSize: '0.95rem' }}>Month-over-Month Radar</h4>
      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
          <Radar name="This Month"  dataKey="current" stroke="#00d4aa" fill="#00d4aa" fillOpacity={0.18} strokeWidth={2} />
          <Radar name="Last Month"  dataKey="last"    stroke="#7c5cfc" fill="#7c5cfc" fillOpacity={0.12} strokeWidth={2} strokeDasharray="4 2" />
        </RadarChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', gap: 'var(--space-xl)', justifyContent: 'center', marginTop: 8 }}>
        {[['#00d4aa', 'This Month'], ['#7c5cfc', 'Last Month']].map(([c, l]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />{l}
          </div>
        ))}
      </div>
    </div>
  )
}

function MonthlyTrendArea({ transactions }) {
  const months = getLastNMonths(6)
  const data = months.map(month => {
    const [, m] = month.split('-')
    const income  = transactions.filter(t => t.type === 'income'  && t.date?.startsWith(month)).reduce((s, t) => s + t.amount, 0)
    const expense = transactions.filter(t => t.type === 'expense' && t.date?.startsWith(month)).reduce((s, t) => s + t.amount, 0)
    return { label: new Date(2026, +m - 1).toLocaleDateString('en-IN', { month: 'short' }), income, expense, savings: income - expense }
  })

  return (
    <div className="card">
      <h4 style={{ marginBottom: 'var(--space-md)', fontSize: '0.95rem' }}>6-Month Cash Flow</h4>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="incGrad"  x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#00d4aa" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#00d4aa" stopOpacity={0}   />
            </linearGradient>
            <linearGradient id="expGrad"  x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#ff4757" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#ff4757" stopOpacity={0}    />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} tickFormatter={v => `₹${v/1000}K`} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 8, fontSize: '0.8rem' }}
            formatter={v => formatCurrency(v)}
          />
          <Area type="monotone" dataKey="income"  stroke="#00d4aa" fill="url(#incGrad)" strokeWidth={2} dot={false} name="Income"  />
          <Area type="monotone" dataKey="expense" stroke="#ff4757" fill="url(#expGrad)" strokeWidth={2} dot={false} name="Expenses" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default function InsightsPage() {
  const { transactions, budgets, goals } = useFinance()
  const { profile } = useAuth()
  const [activeFilter, setActiveFilter] = useState('all')

  const insights = useMemo(() =>
    generateInsights({ transactions, budgets, goals, profile }),
    [transactions, budgets, goals, profile]
  )

  const healthScore = useMemo(() =>
    calcHealthScore({ transactions, budgets, goals, profile }),
    [transactions, budgets, goals, profile]
  )

  const healthLabel = getHealthLabel(healthScore)

  const filtered = activeFilter === 'all'
    ? insights
    : insights.filter(i => i.type === activeFilter)

  // Dimension scores (simplified sub-scores)
  const months  = getLastNMonths(2)
  const current = months[1]
  const income  = transactions.filter(t => t.type === 'income'  && t.date?.startsWith(current)).reduce((s, t) => s + t.amount, 0)
  const expense = transactions.filter(t => t.type === 'expense' && t.date?.startsWith(current)).reduce((s, t) => s + t.amount, 0)
  const savings = income > 0 ? ((income - expense) / income) : 0
  const savingsDim = Math.min(Math.round(savings * 200), 100)
  const budgetBreach = budgets.filter(b => b.month === current && transactions.filter(t => t.type === 'expense' && t.category === b.category && t.date?.startsWith(current)).reduce((s, t) => s + t.amount, 0) > b.limit_amount).length
  const budgetDim = budgets.length > 0 ? Math.max(0, Math.round((1 - budgetBreach / budgets.length) * 100)) : 50
  const activeGoals = goals.filter(g => !g.completed)
  const goalDim = activeGoals.length > 0 ? Math.round(activeGoals.reduce((s, g) => s + g.current_amount / g.target_amount, 0) / activeGoals.length * 100) : 40
  const streakDim = Math.min((profile?.streak || 0) * 3, 100)
  const txDim = Math.min(transactions.filter(t => t.date?.startsWith(current)).length * 5, 100)

  const counts = {}
  for (const type of Object.values(INSIGHT_TYPE)) {
    counts[type] = insights.filter(i => i.type === type).length
  }

  return (
    <>
      <TopBar title="AI Spending Insights" subtitle="Your personal financial intelligence report" />
      <div className="page-content">

        {/* Top Section: Health Overview */}
        <div className="grid-2" style={{ marginBottom: 'var(--space-xl)', alignItems: 'start' }}>

          {/* Health Score Card */}
          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(124,92,252,0.08), rgba(0,212,170,0.06))' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-lg)' }}>
              <Shield size={18} color="var(--accent-secondary)" />
              <h4 style={{ fontSize: '0.95rem', margin: 0 }}>Financial Health Score</h4>
            </div>
            <HealthGauge score={healthScore} label={healthLabel.label} color={healthLabel.color} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 'var(--space-xl)' }}>
              <HealthDimension name="Savings Rate"     value={savingsDim} color="#00d4aa" icon="💰" />
              <HealthDimension name="Budget Adherence" value={budgetDim}  color="#3b82f6" icon="📊" />
              <HealthDimension name="Goals Progress"   value={goalDim}    color="#7c5cfc" icon="🎯" />
              <HealthDimension name="Streak"           value={streakDim}  color="#ffb020" icon="🔥" />
              <HealthDimension name="Engagement"       value={txDim}      color="#ec4899" icon="📝" />
            </div>
          </div>

          {/* Insights Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {/* Pill stats */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {Object.entries(TYPE_CONFIG).map(([type, cfg]) => (
                <div key={type} style={{
                  padding: '10px 18px', borderRadius: 'var(--radius-full)',
                  background: cfg.bg, color: cfg.color,
                  fontSize: '0.85rem', fontWeight: 600,
                  display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <span style={{ fontSize: '1.1rem' }}>
                    {type === INSIGHT_TYPE.POSITIVE ? '✅' :
                     type === INSIGHT_TYPE.WARNING  ? '⚠️' :
                     type === INSIGHT_TYPE.DANGER   ? '🚨' :
                     type === INSIGHT_TYPE.INFO     ? 'ℹ️' : '💡'}
                  </span>
                  {counts[type] || 0} {cfg.label}
                </div>
              ))}
            </div>

            <MonthlyTrendArea transactions={transactions} />
            <SpendingTrendRadar transactions={transactions} />
          </div>
        </div>

        {/* Filter bar */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 'var(--space-lg)', flexWrap: 'wrap', alignItems: 'center' }}>
          <Brain size={18} color="var(--accent-secondary)" />
          <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginRight: 4 }}>Filter:</span>
          {FILTER_OPTIONS.map(f => (
            <button
              key={f}
              className={`btn btn--sm ${activeFilter === f ? 'btn--primary' : 'btn--ghost'}`}
              style={activeFilter !== f ? { background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' } : {}}
              onClick={() => setActiveFilter(f)}
            >
              {FILTER_LABELS[f] || f}
            </button>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {filtered.length} insight{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Insight Cards Grid */}
        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>🔍</div>
            <h3 style={{ marginBottom: 'var(--space-sm)' }}>No insights in this category</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Try adding more transactions or switching filters.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            {filtered.map((insight, i) => (
              <InsightCard key={insight.id} insight={insight} index={i} />
            ))}
          </div>
        )}

        {/* Bottom tip */}
        <div className="card" style={{
          marginTop: 'var(--space-xl)', background: 'linear-gradient(135deg, rgba(124,92,252,0.08), rgba(0,212,170,0.05))',
          borderColor: 'rgba(124,92,252,0.2)', display: 'flex', gap: 14, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #7c5cfc, #00d4aa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Brain size={20} color="white" />
          </div>
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: 4 }}>About AI Insights</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              These insights are generated by analyzing your spending patterns, comparing month-over-month trends, budget adherence, and goal progress. The more transactions you log, the smarter and more personalized your insights become. Insights update in real-time as you add data.
            </p>
          </div>
        </div>

      </div>
    </>
  )
}
