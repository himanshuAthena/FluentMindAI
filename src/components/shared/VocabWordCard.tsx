import { Volume2 } from 'lucide-react'
import type { UserVocabularyEntry } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GlassCard } from './GlassCard'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { cn } from '@/lib/utils'
import { vocabStatusLabels, vocabStatusStyles } from '@/utils/vocabStatus'

interface VocabWordCardProps {
  entry: UserVocabularyEntry
  onClick?: () => void
  className?: string
}

export function VocabWordCard({ entry, onClick, className }: VocabWordCardProps) {
  const { speak } = useSpeechSynthesis()
  const { word, hindi_meaning, example } = entry.vocabulary

  return (
    <GlassCard
      hoverLift={!!onClick}
      onClick={onClick}
      className={cn('cursor-default p-4', onClick && 'cursor-pointer', className)}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-foreground">{word}</h3>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-6"
              aria-label={`Hear "${word}"`}
              onClick={(e) => {
                e.stopPropagation()
                void speak(word)
              }}
            >
              <Volume2 className="size-3.5" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{hindi_meaning}</p>
        </div>
        <Badge variant="outline" className={cn('shrink-0 text-[11px]', vocabStatusStyles[entry.status])}>
          {vocabStatusLabels[entry.status]}
        </Badge>
      </div>
      {example && (
        <p className="mt-3 rounded-lg bg-muted/50 px-3 py-2 text-sm italic text-muted-foreground">
          "{example}"
        </p>
      )}
    </GlassCard>
  )
}
