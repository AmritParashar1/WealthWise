export default function AchievementCard({ achievement, unlocked }) {
  return (
    <div className={`card achievement-card ${unlocked ? '' : 'locked'}`}>
      <div className="achievement-icon">
        {achievement.icon}
      </div>
      <div className="achievement-name">{achievement.name}</div>
      <div className="achievement-desc">{achievement.desc}</div>
      {unlocked && achievement.xp > 0 && (
        <span className="badge badge--green" style={{ marginTop: 4 }}>+{achievement.xp} XP</span>
      )}
    </div>
  )
}
