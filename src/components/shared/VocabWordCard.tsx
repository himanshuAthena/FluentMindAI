import { Volume2 } from 'lucide-react'
import type { VocabularyWord } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GlassCard } from './GlassCard'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { cn } from '@/lib/utils'
import { vocabStatusLabels, vocabStatusStyles } from '@/utils/vocabStatus'

interface VocabWordCardProps {
  word: VocabularyWord
  onClick?: () => void
  className?: string
}

export function VocabWordCard({ word, onClick, className }: VocabWordCardProps) {
  const { speak } = useSpeechSynthesis()

  return (
    <GlassCard
      hoverLift={!!onClick}
      onClick={onClick}
      className={cn('cursor-default p-4', onClick && 'cursor-pointer', className)}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-foreground">{word.word}</h3>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-6"
              aria-label={`Hear "${word.word}"`}
              onClick={(e) => {
                e.stopPropagation()
                void speak(word.word)
              }}
            >
              <Volume2 className="size-3.5" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{word.hindiMeaning}</p>
        </div>
        <Badge
          variant="outline"
          className={cn('shrink-0 text-[11px]', vocabStatusStyles[word.status])}
        >
          {vocabStatusLabels[word.status]}
        </Badge>
      </div>
      {word.exampleSentence && (
        <p className="mt-3 rounded-lg bg-muted/50 px-3 py-2 text-sm italic text-muted-foreground">
          "{word.exampleSentence}"
        </p>
      )}
    </GlassCard>
  )
}
