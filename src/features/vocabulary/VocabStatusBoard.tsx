import { useState } from 'react'
import { Library, RefreshCw, Trash2, Volume2 } from 'lucide-react'
import { toast } from 'sonner'
import type { VocabStatus, VocabularyWord } from '@/types'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/shared/GlassCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { vocabStatusLabels, vocabStatusStyles } from '@/utils/vocabStatus'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { useOllamaChat } from '@/hooks/useOllamaChat'
import { useOllamaStatus } from '@/hooks/useOllamaStatus'
import { buildSentenceGenerationPrompt } from '@/utils/promptTemplates'
import * as vocabularyService from '@/services/vocabulary'
import { cn } from '@/lib/utils'

interface VocabStatusBoardProps {
  words: VocabularyWord[]
}

const FILTERS: { value: VocabStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'learning', label: 'Learning' },
  { value: 'practicing', label: 'Practicing' },
  { value: 'mastered', label: 'Mastered' },
  { value: 'needs_revision', label: 'Needs revision' },
  { value: 'forgotten', label: 'Forgotten' },
  { value: 'known', label: 'Known' },
]

function BoardCard({ word }: { word: VocabularyWord }) {
  const { speak } = useSpeechSynthesis()
  const { sendMessage, isLoading } = useOllamaChat()
  const { status } = useOllamaStatus()
  const [busy, setBusy] = useState(false)

  const handleNewSentence = async () => {
    setBusy(true)
    try {
      const sentence = await sendMessage(
        buildSentenceGenerationPrompt(word.word, word.englishMeaning),
      )
      if (word.id !== undefined) {
        await vocabularyService.updateWord(word.id, { exampleSentence: sentence.trim() })
      }
    } catch {
      toast.error('Could not generate a new sentence right now.')
    } finally {
      setBusy(false)
    }
  }

  const handleDelete = async () => {
    if (word.id !== undefined) {
      await vocabularyService.deleteWord(word.id)
      toast.success(`"${word.word}" removed`)
    }
  }

  return (
    <GlassCard className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <h3 className="font-semibold text-foreground">{word.word}</h3>
          <Button
            variant="ghost"
            size="icon"
            className="size-6"
            onClick={() => void speak(word.word)}
            aria-label={`Hear "${word.word}"`}
          >
            <Volume2 className="size-3.5" />
          </Button>
        </div>
        <Badge
          variant="outline"
          className={cn('shrink-0 text-[11px]', vocabStatusStyles[word.status])}
        >
          {vocabStatusLabels[word.status]}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        {word.englishMeaning} · {word.hindiMeaning}
      </p>
      {word.exampleSentence && (
        <p className="mt-2 rounded-lg bg-muted/40 px-3 py-2 text-sm italic text-muted-foreground">
          "{word.exampleSentence}"
        </p>
      )}
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>Used {word.timesUsed}x</span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            disabled={status === 'disconnected' || (busy && isLoading)}
            onClick={() => void handleNewSentence()}
            aria-label="Generate new example sentence"
          >
            <RefreshCw className={cn('size-3.5', busy && isLoading && 'animate-spin')} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 text-status-critical hover:text-status-critical"
            onClick={() => void handleDelete()}
            aria-label={`Delete "${word.word}"`}
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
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
          {filtered.map((word) => (
            <BoardCard key={word.id} word={word} />
          ))}
        </div>
      )}
    </div>
  )
}
