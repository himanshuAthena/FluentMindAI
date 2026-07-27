import { GlassCard } from '@/components/shared/GlassCard'
import { TrendAreaChart } from '@/components/shared/charts/TrendAreaChart'
import { useDailyChartData, useWeeklyTotals } from '@/hooks/useProgress'
import { formatMinutes } from '@/utils/date'

export function WeeklyProgressChartCard() {
  const data = useDailyChartData(7)
  const totals = useWeeklyTotals()

  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">Weekly speaking time</p>
          <p className="text-xs text-muted-foreground">
            {formatMinutes(totals?.speakingMinutes ?? 0)} total this week
          </p>
        </div>
      </div>
      <TrendAreaChart
        className="mt-2 aspect-auto h-48"
        data={data as unknown as Record<string, string | number>[]}
        xKey="label"
        series={[{ key: 'speakingMinutes', label: 'Minutes', color: 'var(--chart-1)' }]}
      />
    </GlassCard>
  )
}
