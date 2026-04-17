import AchievementCard from './AchievementCard'
import { ACHIEVEMENTS } from '../../lib/gamification'

export default function AchievementGrid({ unlockedKeys }) {
  return (
    <div className="grid-4 stagger-children">
      {ACHIEVEMENTS.map(a => (
        <AchievementCard
          key={a.key}
          achievement={a}
          unlocked={unlockedKeys.includes(a.key)}
        />
      ))}
    </div>
  )
}
