import { GlassCard } from '@/components/shared/GlassCard'
import { TrendAreaChart } from '@/components/shared/charts/TrendAreaChart'
import { useWeeklyProgress } from '@/hooks/useProgress'
import { toChartPoints } from '@/services/progressApi'
import { formatMinutes } from '@/utils/date'

export function WeeklyProgressChartCard() {
  const { data: weekly } = useWeeklyProgress()
  const chartData = toChartPoints(weekly?.days ?? [])

  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">Weekly speaking time</p>
          <p className="text-xs text-muted-foreground">
            {formatMinutes(weekly?.totals.total_minutes ?? 0)} total this week
          </p>
        </div>
      </div>
      <TrendAreaChart
        className="mt-2 aspect-auto h-48"
        data={chartData as unknown as Record<string, string | number>[]}
        xKey="label"
        series={[{ key: 'minutes', label: 'Minutes', color: 'var(--chart-1)' }]}
      />
    </GlassCard>
  )
}
