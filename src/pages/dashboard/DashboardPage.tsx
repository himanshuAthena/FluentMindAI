import { LayoutDashboard, Library, Mic, Sparkles } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatCard } from '@/components/shared/StatCard'
import { StatCardSkeleton } from '@/components/shared/Skeletons'
import { DailyGoalCard } from '@/features/dashboard/DailyGoalCard'
import { TodaysChallengeCard } from '@/features/dashboard/TodaysChallengeCard'
import { ContinueLearningGrid } from '@/features/dashboard/ContinueLearningGrid'
import { RecentMistakesCard } from '@/features/dashboard/RecentMistakesCard'
import { WeeklyProgressChartCard } from '@/features/dashboard/WeeklyProgressChartCard'
import { VocabularyGrowthChartCard } from '@/features/dashboard/VocabularyGrowthChartCard'
import { useCurrentStreak, useTodayProgress, useWeeklyTotals } from '@/hooks/useProgress'
import { useVocabularyStats } from '@/hooks/useVocabulary'
import { useAuthStore } from '@/store/useAuthStore'
import { formatMinutes } from '@/utils/date'

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user)
  const streak = useCurrentStreak()
  const today = useTodayProgress()
  const weekly = useWeeklyTotals()
  const vocabStats = useVocabularyStats()

  const statsReady = today !== undefined && weekly !== undefined

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back${user ? `, ${user.name}` : ''}`}
        description="Here's your speaking snapshot for today."
        icon={<LayoutDashboard className="size-5" />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsReady ? (
          <>
            <StatCard
              icon={Sparkles}
              label="Current streak"
              value={`${streak} day${streak === 1 ? '' : 's'}`}
              accentClassName="bg-status-warning/10 text-status-warning"
            />
            <StatCard
              icon={Mic}
              label="Confidence today"
              value={today.confidenceScore > 0 ? today.confidenceScore : '—'}
              accentClassName="bg-status-good/10 text-success-text"
            />
            <StatCard
              icon={Library}
              label="Vocabulary learned"
              value={vocabStats.total}
              hint={`${vocabStats.dueToday} due for review`}
            />
            <StatCard
              icon={Mic}
              label="Speaking time"
              value={formatMinutes(weekly.speakingMinutes)}
              hint="this week"
              accentClassName="bg-[#1baf7a]/10 text-[#1baf7a]"
            />
          </>
        ) : (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WeeklyProgressChartCard />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <DailyGoalCard />
          <TodaysChallengeCard />
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold text-foreground">Continue learning</h2>
        <ContinueLearningGrid />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RecentMistakesCard />
        <VocabularyGrowthChartCard />
      </div>
    </div>
  )
}
