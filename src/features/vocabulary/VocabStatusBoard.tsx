import { useState } from 'react'
import { CheckCircle2, Library, Volume2 } from 'lucide-react'
import { toast } from 'sonner'
import type { UserVocabularyEntry, VocabStatus } from '@/types'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/shared/GlassCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { vocabStatusLabels, vocabStatusStyles } from '@/utils/vocabStatus'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { useMarkMastered } from '@/hooks/useVocabulary'
import { cn } from '@/lib/utils'

interface VocabStatusBoardProps {
  words: UserVocabularyEntry[]
}

const FILTERS: { value: VocabStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'learning', label: 'Learning' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'mastered', label: 'Mastered' },
]

function BoardCard({ entry }: { entry: UserVocabularyEntry }) {
  const { speak } = useSpeechSynthesis()
  const markMastered = useMarkMastered()

  const handleMarkMastered = async () => {
    await markMastered.mutateAsync(entry.id)
    toast.success(`"${entry.vocabulary.word}" marked as mastered`)
  }

  return (
    <GlassCard className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <h3 className="font-semibold text-foreground">{entry.vocabulary.word}</h3>
          <Button
            variant="ghost"
            size="icon"
            className="size-6"
            onClick={() => void speak(entry.vocabulary.word)}
            aria-label={`Hear "${entry.vocabulary.word}"`}
          >
            <Volume2 className="size-3.5" />
          </Button>
        </div>
        <Badge variant="outline" className={cn('shrink-0 text-[11px]', vocabStatusStyles[entry.status])}>
          {vocabStatusLabels[entry.status]}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        {entry.vocabulary.meaning} · {entry.vocabulary.hindi_meaning}
      </p>
      {entry.vocabulary.example && (
        <p className="mt-2 rounded-lg bg-muted/40 px-3 py-2 text-sm italic text-muted-foreground">
          "{entry.vocabulary.example}"
        </p>
      )}
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>Reviewed {entry.times_reviewed}x</span>
        {entry.status !== 'mastered' && (
          <Button
            variant="ghost"
            size="icon"
            className="size-7 text-success-text hover:text-success-text"
            disabled={markMastered.isPending}
            onClick={() => void handleMarkMastered()}
            aria-label={`Mark "${entry.vocabulary.word}" as mastered`}
          >
            <CheckCircle2 className="size-3.5" />
          </Button>
        )}
      </div>
    </GlassCard>
  )
}

export function VocabStatusBoard({ words }: VocabStatusBoardProps) {
  const [filter, setFilter] = useState<VocabStatus | 'all'>('all')
  const filtered = filter === 'all' ? words : words.filter((w) => w.status === filter)

  return (
    <div>
      <Tabs value={filter} onValueChange={(v) => setFilter(v as VocabStatus | 'all')}>
        <TabsList className="flex-wrap">
          {FILTERS.map((f) => (
            <TabsTrigger key={f.value} value={f.value}>
              {f.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Library}
          title="No words here yet"
          description="Add a word manually, or practice with the AI coach to build your vocabulary automatically."
          className="mt-4"
        />
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((entry) => (
            <BoardCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  )
}
