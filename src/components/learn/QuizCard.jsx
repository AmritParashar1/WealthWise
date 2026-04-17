import { useState } from 'react'
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react'

export default function QuizCard({ quiz, lessonTitle, onComplete, onBack }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = quiz[currentQ]

  function handleSelect(idx) {
    if (showResult) return
    setSelected(idx)
    setShowResult(true)
    if (idx === question.correct) {
      setScore(s => s + 1)
    }
  }

  function handleNext() {
    if (currentQ < quiz.length - 1) {
      setCurrentQ(c => c + 1)
      setSelected(null)
      setShowResult(false)
    } else {
      setFinished(true)
    }
  }

  if (finished) {
    const xpEarned = onComplete(score, quiz.length)
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
        <div style={{ fontSize: '3rem', marginBottom: 16 }}>
          {score === quiz.length ? '🏆' : score >= quiz.length / 2 ? '👏' : '💪'}
        </div>
        <h3 style={{ marginBottom: 8 }}>Quiz Complete!</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 8, fontSize: '0.95rem' }}>
          You scored <strong style={{ color: 'var(--accent-primary)' }}>{score}/{quiz.length}</strong>
        </p>
        <div className="badge badge--green" style={{ marginBottom: 24 }}>
          +{score * 15} XP earned
        </div>
        <br />
        <button className="btn btn--primary" onClick={onBack} style={{ marginTop: 16 }}>
          Back to Lessons
        </button>
      </div>
    )
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <span className="badge badge--purple">{lessonTitle}</span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {currentQ + 1} / {quiz.length}
        </span>
      </div>

      <h3 style={{ marginBottom: 20, fontSize: '1.05rem', lineHeight: 1.4 }}>
        {question.q}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {question.options.map((opt, idx) => {
          let cls = 'quiz-option'
          if (showResult) {
            if (idx === question.correct) cls += ' quiz-option--correct'
            else if (idx === selected && idx !== question.correct) cls += ' quiz-option--wrong'
          } else if (idx === selected) {
            cls += ' quiz-option--selected'
          }
          return (
            <button key={idx} className={cls} onClick={() => handleSelect(idx)}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {showResult && idx === question.correct && <CheckCircle size={16} style={{ color: 'var(--accent-primary)' }} />}
                {showResult && idx === selected && idx !== question.correct && <XCircle size={16} style={{ color: 'var(--accent-danger)' }} />}
                {opt}
              </span>
            </button>
          )
        })}
      </div>

      {showResult && (
        <button className="btn btn--primary btn--full" onClick={handleNext}>
          {currentQ < quiz.length - 1 ? (
            <><span>Next Question</span><ArrowRight size={16} /></>
          ) : (
            'See Results'
          )}
        </button>
      )}
    </div>
  )
}
