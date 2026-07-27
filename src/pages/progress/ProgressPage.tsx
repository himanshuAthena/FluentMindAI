import { Award, Flame, Mic, Sparkles, TrendingUp } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatCard } from '@/components/shared/StatCard'
import { GlassCard } from '@/components/shared/GlassCard'
import { StreakHeatmap } from '@/components/shared/StreakHeatmap'
import { TrendAreaChart } from '@/components/shared/charts/TrendAreaChart'
import {
  useAllTimeTotals,
  useCurrentStreak,
  useDailyChartData,
  useHeatmapData,
  useVocabularyGrowth,
} from '@/hooks/useProgress'
import { formatMinutes } from '@/utils/date'

export default function ProgressPage() {
  const streak = useCurrentStreak()
  const totals = useAllTimeTotals()
  const heatmap = useHeatmapData(182)
  const daily = useDailyChartData(30)
  const vocabGrowth = useVocabularyGrowth(30)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Progress"
        description="Speaking minutes, vocabulary growth, streaks, and confidence over time."
        icon={<TrendingUp className="size-5" />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Flame}
          label="Current streak"
          value={`${streak} day${streak === 1 ? '' : 's'}`}
          accentClassName="bg-status-warning/10 text-status-warning"
        />
        <StatCard
          icon={Mic}
          label="Total speaking time"
          value={formatMinutes(totals?.speakingMinutes ?? 0)}
          accentClassName="bg-[#1baf7a]/10 text-[#1baf7a]"
        />
        <StatCard icon={TrendingUp} label="Total sessions" value={totals?.sessionsCompleted ?? 0} />
        <StatCard
          icon={Sparkles}
          label="Best confidence"
          value={totals?.bestConfidence ?? 0}
          accentClassName="bg-status-good/10 text-success-text"
        />
      </div>

      <GlassCard className="p-5">
        <div className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-foreground">
          <Award className="size-4 text-primary" /> Speaking streak
        </div>
        <StreakHeatmap data={heatmap} />
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-foreground">Speaking time (30 days)</p>
          <TrendAreaChart
            className="mt-2 aspect-auto h-48"
            data={daily as unknown as Record<string, string | number>[]}
            xKey="label"
            series={[{ key: 'speakingMinutes', label: 'Minutes', color: 'var(--chart-1)' }]}
          />
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-foreground">Confidence trend (30 days)</p>
          <TrendAreaChart
            className="mt-2 aspect-auto h-48"
            data={daily as unknown as Record<string, string | number>[]}
            xKey="label"
            series={[{ key: 'confidenceScore', label: 'Confidence', color: 'var(--chart-7)' }]}
          />
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-foreground">Mistakes made (30 days)</p>
          <TrendAreaChart
            className="mt-2 aspect-auto h-48"
            data={daily as unknown as Record<string, string | number>[]}
            xKey="label"
            series={[{ key: 'mistakesMade', label: 'Mistakes', color: 'var(--chart-8)' }]}
          />
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-foreground">Vocabulary growth (30 days)</p>
          <TrendAreaChart
            className="mt-2 aspect-auto h-48"
            data={vocabGrowth as unknown as Record<string, string | number>[]}
            xKey="label"
            series={[{ key: 'total', label: 'Words', color: 'var(--chart-3)' }]}
          />
        </GlassCard>
      </div>
    </div>
  )
}
