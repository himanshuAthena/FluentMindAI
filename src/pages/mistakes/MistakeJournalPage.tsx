import { CalendarClock, ListChecks, NotebookPen } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatCard } from '@/components/shared/StatCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { MistakeCard } from '@/features/mistakes/MistakeCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAllMistakes, useMistakeStats, useWeeklyMistakes } from '@/hooks/useMistakes'
import type { MistakeType } from '@/types'

const TYPES: { value: MistakeType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'grammar', label: 'Grammar' },
  { value: 'vocabulary', label: 'Vocabulary' },
  { value: 'pronunciation', label: 'Pronunciation' },
  { value: 'expression', label: 'Expression' },
  { value: 'other', label: 'Other' },
]

export default function MistakeJournalPage() {
  const { mistakes: all } = useAllMistakes()
  const { mistakes: weekly } = useWeeklyMistakes()
  const { data: stats } = useMistakeStats()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Mistake Journal"
        description="Every mistake is saved automatically so you always know what to review."
        icon={<NotebookPen className="size-5" />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={ListChecks} label="Total mistakes" value={stats?.total ?? 0} />
        <StatCard
          icon={NotebookPen}
          label="Unresolved"
          value={stats?.unresolved ?? 0}
          accentClassName="bg-status-warning/10 text-status-warning"
        />
        <StatCard
          icon={CalendarClock}
          label="This week"
          value={weekly.length}
          accentClassName="bg-primary/10 text-primary"
        />
      </div>

      {weekly.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">This week's review</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {weekly.slice(0, 6).map((m) => (
              <MistakeCard key={m.id} mistake={m} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="mb-3 text-sm font-semibold text-foreground">All mistakes</h2>
        <Tabs defaultValue="all">
          <TabsList className="flex-wrap">
            {TYPES.map((t) => (
              <TabsTrigger key={t.value} value={t.value}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {TYPES.map((t) => {
            const filtered = t.value === 'all' ? all : all.filter((m) => m.mistake_type === t.value)
            return (
              <TabsContent key={t.value} value={t.value} className="mt-4">
                {filtered.length === 0 ? (
                  <EmptyState
                    icon={NotebookPen}
                    title="Nothing here yet"
                    description="Mistakes from Coach, Think in English, and Roleplay sessions will show up here automatically."
                  />
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((m) => (
                      <MistakeCard key={m.id} mistake={m} />
                    ))}
                  </div>
                )}
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </div>
  )
}
