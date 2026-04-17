import { useState } from 'react'
import { RISK_QUESTIONS, getRiskProfile } from '../../lib/gamification'
import { ArrowRight, ArrowLeft } from 'lucide-react'

export default function RiskProfileQuiz({ onComplete }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])

  const question = RISK_QUESTIONS[step]

  function handleSelect(score) {
    const updated = [...answers]
    updated[step] = score
    setAnswers(updated)
  }

  function handleNext() {
    if (step < RISK_QUESTIONS.length - 1) {
      setStep(s => s + 1)
    } else {
      const totalScore = answers.reduce((s, a) => s + a, 0)
      const profile = getRiskProfile(totalScore)
      onComplete(profile)
    }
  }

  function handleBack() {
    if (step > 0) setStep(s => s - 1)
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span className="badge badge--purple">Risk Assessment</span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {step + 1} / {RISK_QUESTIONS.length}
        </span>
      </div>

      {/* Progress */}
      <div className="progress-bar progress-bar--sm" style={{ marginBottom: 24 }}>
        <div className="progress-bar__fill" style={{
          width: `${((step + 1) / RISK_QUESTIONS.length) * 100}%`,
          background: 'var(--accent-secondary)',
        }} />
      </div>

      <div className="risk-step">
        <h3>{question.q}</h3>
        <div className="risk-options">
          {question.options.map((opt, i) => (
            <button
              key={i}
              className={`risk-option ${answers[step] === opt.score ? 'selected' : ''}`}
              onClick={() => handleSelect(opt.score)}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        {step > 0 && (
          <button className="btn btn--secondary" onClick={handleBack}>
            <ArrowLeft size={16} /> Back
          </button>
        )}
        <button
          className="btn btn--primary"
          onClick={handleNext}
          disabled={answers[step] === undefined}
          style={{ marginLeft: 'auto', opacity: answers[step] === undefined ? 0.5 : 1 }}
        >
          {step < RISK_QUESTIONS.length - 1 ? (
            <><span>Next</span><ArrowRight size={16} /></>
          ) : (
            '✨ See My Profile'
          )}
        </button>
      </div>
    </div>
  )
}
