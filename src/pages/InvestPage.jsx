import { useFinance } from '../context/FinanceContext'
import TopBar from '../components/layout/TopBar'
import RiskProfileQuiz from '../components/invest/RiskProfileQuiz'
import PortfolioSuggestion from '../components/invest/PortfolioSuggestion'
import SIPCalculator from '../components/invest/SIPCalculator'
import { RISK_PROFILES } from '../lib/gamification'
import { RefreshCw } from 'lucide-react'

const INVEST_TIPS = [
  { icon: '📈', title: 'Start with Index Funds', desc: 'Nifty 50 index funds are the easiest way to start — low cost, great diversification, and historically 12% returns.' },
  { icon: '🔄', title: 'SIP > Lump Sum', desc: 'Systematic Investment Plans remove emotion from investing. Set it up once and let compounding do the work.' },
  { icon: '⏰', title: 'Time in Market > Timing the Market', desc: "Nobody can consistently time the market. Stay invested through ups and downs for the best long-term results." },
  { icon: '🎯', title: 'Goal-Based Investing', desc: 'Assign each investment to a specific goal. This helps you choose the right instrument and time horizon.' },
]

export default function InvestPage() {
  const { riskProfile, setUserRiskProfile } = useFinance()

  return (
    <>
      <TopBar title="Investment Guidance" subtitle="Discover your risk profile and plan your investments" />
      <div className="page-content">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            {!riskProfile ? (
              <div>
                <h3 style={{ marginBottom: 'var(--space-md)' }}>🎯 Discover Your Risk Profile</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--space-md)' }}>
                  Answer 7 simple questions to understand your risk tolerance and get personalized investment suggestions.
                </p>
                <RiskProfileQuiz onComplete={setUserRiskProfile} />
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                  <h3>Your Investment Profile</h3>
                  <button className="btn btn--ghost btn--sm" onClick={() => setUserRiskProfile(null)}>
                    <RefreshCw size={14} /> Retake Quiz
                  </button>
                </div>
                <PortfolioSuggestion profileKey={riskProfile} />
              </div>
            )}

            {/* Investment Tips */}
            <div>
              <h3 style={{ marginBottom: 'var(--space-md)' }}>💡 Investment Tips</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {INVEST_TIPS.map((tip, i) => (
                  <div className="card card--interactive" key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{tip.icon}</span>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', marginBottom: 4 }}>{tip.title}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{tip.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <SIPCalculator />
          </div>
        </div>
      </div>
    </>
  )
}
