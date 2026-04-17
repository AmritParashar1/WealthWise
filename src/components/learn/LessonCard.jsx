import { CheckCircle } from 'lucide-react'

export default function LessonCard({ lesson, index, completed, onSelect }) {
  return (
    <div
      className={`card card--interactive lesson-card ${completed ? 'completed' : ''}`}
      onClick={() => onSelect(lesson)}
      style={{ cursor: 'pointer' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div className="lesson-number">
          {completed ? <CheckCircle size={16} /> : index + 1}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <span className={`badge ${lesson.difficulty === 'Beginner' ? 'badge--green' : lesson.difficulty === 'Intermediate' ? 'badge--amber' : 'badge--red'}`}>
            {lesson.difficulty}
          </span>
          <span className="badge badge--blue">{lesson.duration}</span>
        </div>
      </div>
      <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{lesson.icon}</div>
      <h4 style={{ marginBottom: 4, fontSize: '1rem' }}>{lesson.title}</h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{lesson.subtitle}</p>
    </div>
  )
}
