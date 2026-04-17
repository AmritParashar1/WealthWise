import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import TopBar from '../components/layout/TopBar'
import LessonCard from '../components/learn/LessonCard'
import QuizCard from '../components/learn/QuizCard'
import { LESSONS } from '../lib/gamification'
import { ArrowLeft, BookOpen, Trophy } from 'lucide-react'

export default function LearnPage() {
  const { quizScores, submitQuiz, unlockAchievement, awardXP } = useFinance()
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [showQuiz, setShowQuiz] = useState(false)

  const completedQuizIds = quizScores.map(q => q.quiz_id)
  const completedCount = new Set(completedQuizIds).size

  function handleSelectLesson(lesson) {
    setSelectedLesson(lesson)
    setShowQuiz(false)
  }

  function handleStartQuiz() {
    setShowQuiz(true)
  }

  function handleQuizComplete(score, total) {
    const xp = submitQuiz(selectedLesson.id, score, total)
    // Check if all lessons completed
    const newCompleted = new Set([...completedQuizIds, selectedLesson.id])
    if (newCompleted.size >= LESSONS.length) {
      unlockAchievement('literacy_all')
    }
    return xp
  }

  function handleBack() {
    setSelectedLesson(null)
    setShowQuiz(false)
  }

  // Quiz view
  if (showQuiz && selectedLesson) {
    return (
      <>
        <TopBar title="Quiz Time!" subtitle={selectedLesson.title} />
        <div className="page-content" style={{ maxWidth: 600 }}>
          <QuizCard
            quiz={selectedLesson.quiz}
            lessonTitle={selectedLesson.title}
            onComplete={handleQuizComplete}
            onBack={handleBack}
          />
        </div>
      </>
    )
  }

  // Lesson detail view
  if (selectedLesson) {
    return (
      <>
        <TopBar title={selectedLesson.title} subtitle={selectedLesson.subtitle} />
        <div className="page-content" style={{ maxWidth: 700 }}>
          <button className="btn btn--ghost" onClick={handleBack} style={{ marginBottom: 16 }}>
            <ArrowLeft size={16} /> Back to lessons
          </button>
          <div className="card animate-fade-in-up">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <span style={{ fontSize: '2rem' }}>{selectedLesson.icon}</span>
              <div>
                <h2 style={{ fontSize: '1.25rem' }}>{selectedLesson.title}</h2>
                <span className="badge badge--blue" style={{ marginTop: 4 }}>{selectedLesson.duration}</span>
              </div>
            </div>
            <div style={{
              fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.8,
              whiteSpace: 'pre-line',
            }}>
              {selectedLesson.content.split('**').map((part, i) =>
                i % 2 === 1
                  ? <strong key={i} style={{ color: 'var(--text-primary)' }}>{part}</strong>
                  : <span key={i}>{part}</span>
              )}
            </div>

            <button
              className="btn btn--primary btn--full btn--lg"
              onClick={handleStartQuiz}
              style={{ marginTop: 24 }}
            >
              <BookOpen size={18} /> Take Quiz (+{selectedLesson.quiz.length * 15} XP)
            </button>
          </div>
        </div>
      </>
    )
  }

  // Lessons list view
  return (
    <>
      <TopBar title="Financial Literacy" subtitle="Learn, quiz, and earn XP" />
      <div className="page-content">
        {/* Progress */}
        <div className="card" style={{ marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 'var(--radius-lg)',
            background: 'var(--accent-info-dim)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Trophy size={24} style={{ color: 'var(--accent-info)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
              {completedCount} / {LESSONS.length} lessons completed
            </div>
            <div className="progress-bar">
              <div className="progress-bar__fill" style={{
                width: `${(completedCount / LESSONS.length) * 100}%`,
                background: 'var(--accent-info)',
              }} />
            </div>
          </div>
        </div>

        <div className="grid-2 stagger-children">
          {LESSONS.map((lesson, i) => (
            <div key={lesson.id} className="animate-fade-in-up">
              <LessonCard
                lesson={lesson}
                index={i}
                completed={completedQuizIds.includes(lesson.id)}
                onSelect={handleSelectLesson}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
