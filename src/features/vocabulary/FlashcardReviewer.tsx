import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PartyPopper, Volume2 } from 'lucide-react'
import type { VocabularyWord } from '@/types'
import type { RecallQuality } from '@/utils/spacedRepetition'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import * as vocabularyService from '@/services/vocabulary'

interface FlashcardReviewerProps {
  words: VocabularyWord[]
  onComplete: () => void
}

const QUALITY_OPTIONS: { label: string; quality: RecallQuality; className: string }[] = [
  {
    label: 'Again',
    quality: 0,
    className: 'border-status-critical/40 text-status-critical hover:bg-status-critical/10',
  },
  {
    label: 'Hard',
    quality: 2,
    className: 'border-status-warning/40 text-status-warning hover:bg-status-warning/10',
  },
  { label: 'Good', quality: 4, className: 'border-primary/40 text-primary hover:bg-primary/10' },
  {
    label: 'Easy',
    quality: 5,
    className: 'border-status-good/40 text-success-text hover:bg-status-good/10',
  },
]

export function FlashcardReviewer({ words, onComplete }: FlashcardReviewerProps) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const { speak } = useSpeechSynthesis()

  const current = words[index]

  if (!current) {
    return (
      <GlassCard className="flex flex-col items-center gap-2 p-8 text-center">
        <PartyPopper className="size-8 text-primary" />
        <p className="font-semibold text-foreground">All caught up!</p>
        <p className="text-sm text-muted-foreground">No more words due for review right now.</p>
      </GlassCard>
    )
  }

  const handleAnswer = async (quality: RecallQuality) => {
    if (current.id !== undefined) {
      await vocabularyService.reviewWord(current.id, quality)
    }
    setRevealed(false)
    if (index + 1 >= words.length) {
      onComplete()
    } else {
      setIndex((i) => i + 1)
    }
  }

  return (
    <GlassCard className="p-6">
      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Card {index + 1} of {words.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-xl bg-muted/30 p-8 text-center"
        >
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-semibold text-foreground">{current.word}</h3>
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              onClick={() => void speak(current.word)}
              aria-label={`Hear "${current.word}"`}
            >
              <Volume2 className="size-4" />
            </Button>
          </div>

          {revealed ? (
            <div className="space-y-1.5">
              <p className="text-sm text-foreground">{current.englishMeaning}</p>
              <p className="text-sm text-muted-foreground">{current.hindiMeaning}</p>
              {current.exampleSentence && (
                <p className="mt-2 text-sm italic text-muted-foreground">
                  "{current.exampleSentence}"
                </p>
              )}
            </div>
          ) : (
            <Button variant="outline" onClick={() => setRevealed(true)}>
              Reveal meaning
            </Button>
          )}
        </motion.div>
      </AnimatePresence>

      {revealed && (
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {QUALITY_OPTIONS.map((opt) => (
            <Button
              key={opt.label}
              variant="outline"
              className={opt.className}
              onClick={() => void handleAnswer(opt.quality)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      )}
    </GlassCard>
  )
}
