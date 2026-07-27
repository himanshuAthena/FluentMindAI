import { Award } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatCard } from '@/components/shared/StatCard'
import { AchievementCard } from '@/features/achievements/AchievementCard'
import { useAchievements } from '@/hooks/useAchievements'
import type { AchievementCategory } from '@/types'

const CATEGORY_LABELS: Record<AchievementCategory, string> = {
  speaking: 'Speaking',
  vocabulary: 'Vocabulary',
  consistency: 'Consistency',
  milestone: 'Milestones',
}

const CATEGORY_ORDER: AchievementCategory[] = ['milestone', 'consistency', 'speaking', 'vocabulary']

export default function AchievementsPage() {
  const achievements = useAchievements()
  const unlockedCount = achievements.filter((a) => a.unlockedAt !== null).length

  return (
    <div className="space-y-6">
      <PageHeader
        title="Achievements"
        description="Small wins that add up to fluency."
        icon={<Award className="size-5" />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatCard
          icon={Award}
          label="Unlocked"
          value={`${unlockedCount} / ${achievements.length}`}
        />
        <StatCard
          icon={Award}
          label="Completion"
          value={`${achievements.length ? Math.round((unlockedCount / achievements.length) * 100) : 0}%`}
          accentClassName="bg-status-good/10 text-success-text"
        />
      </div>

      {CATEGORY_ORDER.map((category) => {
        const items = achievements.filter((a) => a.category === category)
        if (items.length === 0) return null
        return (
          <div key={category}>
            <h2 className="mb-3 text-sm font-semibold text-foreground">
              {CATEGORY_LABELS[category]}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((a) => (
                <AchievementCard key={a.key} achievement={a} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
