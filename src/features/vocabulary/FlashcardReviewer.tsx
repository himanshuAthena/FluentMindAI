import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PartyPopper, Volume2 } from 'lucide-react'
import type { UserVocabularyEntry } from '@/types'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { useReviewWord } from '@/hooks/useVocabulary'

interface FlashcardReviewerProps {
  words: UserVocabularyEntry[]
  onComplete: () => void
}

const ANSWER_OPTIONS: { label: string; correct: boolean; className: string }[] = [
  {
    label: 'Again',
    correct: false,
    className: 'border-status-critical/40 text-status-critical hover:bg-status-critical/10',
  },
  { label: 'Hard', correct: true, className: 'border-status-warning/40 text-status-warning hover:bg-status-warning/10' },
  { label: 'Good', correct: true, className: 'border-primary/40 text-primary hover:bg-primary/10' },
  { label: 'Easy', correct: true, className: 'border-status-good/40 text-success-text hover:bg-status-good/10' },
]

export function FlashcardReviewer({ words, onComplete }: FlashcardReviewerProps) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const { speak } = useSpeechSynthesis()
  const reviewWord = useReviewWord()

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

  const handleAnswer = async (correct: boolean) => {
    await reviewWord.mutateAsync({ id: current.id, correct })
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
            <h3 className="text-2xl font-semibold text-foreground">{current.vocabulary.word}</h3>
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              onClick={() => void speak(current.vocabulary.word)}
              aria-label={`Hear "${current.vocabulary.word}"`}
            >
              <Volume2 className="size-4" />
            </Button>
          </div>

          {revealed ? (
            <div className="space-y-1.5">
              <p className="text-sm text-foreground">{current.vocabulary.meaning}</p>
              <p className="text-sm text-muted-foreground">{current.vocabulary.hindi_meaning}</p>
              {current.vocabulary.example && (
                <p className="mt-2 text-sm italic text-muted-foreground">
                  "{current.vocabulary.example}"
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
          {ANSWER_OPTIONS.map((opt) => (
            <Button
              key={opt.label}
              variant="outline"
              className={opt.className}
              disabled={reviewWord.isPending}
              onClick={() => void handleAnswer(opt.correct)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      )}
    </GlassCard>
  )
}
