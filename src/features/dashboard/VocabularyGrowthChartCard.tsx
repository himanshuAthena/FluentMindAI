import { GlassCard } from '@/components/shared/GlassCard'
import { TrendAreaChart } from '@/components/shared/charts/TrendAreaChart'
import { useVocabularyGrowth } from '@/hooks/useProgress'
import { useVocabularyStats } from '@/hooks/useVocabulary'

export function VocabularyGrowthChartCard() {
  const data = useVocabularyGrowth(30)
  const stats = useVocabularyStats()

  return (
    <GlassCard className="p-5">
      <div>
        <p className="text-sm font-semibold text-foreground">Vocabulary growth</p>
        <p className="text-xs text-muted-foreground">{stats.total} words total · last 30 days</p>
      </div>
      <TrendAreaChart
        className="mt-2 aspect-auto h-48"
        data={data as unknown as Record<string, string | number>[]}
        xKey="label"
        series={[{ key: 'total', label: 'Words', color: 'var(--chart-3)' }]}
      />
    </GlassCard>
  )
}
