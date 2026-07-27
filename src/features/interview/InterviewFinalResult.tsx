import { RotateCcw } from 'lucide-react'
import type { InterviewAnswer } from '@/types'
import { GlassCard } from '@/components/shared/GlassCard'
import { ScoreRing } from '@/components/shared/ScoreRing'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface InterviewFinalResultProps {
  trackTitle: string
  answers: InterviewAnswer[]
  onRestart: () => void
}

function average(values: number[]): number {
  if (values.length === 0) return 0
  return Math.round(values.reduce((sum, v) => sum + v, 0) / values.length)
}

export function InterviewFinalResult({
  trackTitle,
  answers,
  onRestart,
}: InterviewFinalResultProps) {
  const scores = answers.map((a) => a.score).filter((s) => s !== null)
  const overall = average(scores.map((s) => s.overall))
  const grammar = average(scores.map((s) => s.grammar))
  const confidence = average(scores.map((s) => s.confidence))
  const vocabulary = average(scores.map((s) => s.vocabulary))
  const professionalism = average(scores.map((s) => s.professionalism))

  return (
    <div className="space-y-4">
      <GlassCard className="p-6 text-center">
        <ScoreRing
          value={overall}
          label="Overall"
          size={120}
          strokeWidth={10}
          className="mx-auto"
        />
        <p className="mt-3 text-sm text-muted-foreground">{trackTitle} interview complete</p>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <ScoreRing
            value={grammar}
            label="Grammar"
            size={64}
            strokeWidth={6}
            className="mx-auto"
          />
          <ScoreRing
            value={confidence}
            label="Confidence"
            size={64}
            strokeWidth={6}
            className="mx-auto"
          />
          <ScoreRing
            value={vocabulary}
            label="Vocabulary"
            size={64}
            strokeWidth={6}
            className="mx-auto"
          />
          <ScoreRing
            value={professionalism}
            label="Professional"
            size={64}
            strokeWidth={6}
            className="mx-auto"
          />
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <p className="text-sm font-semibold text-foreground">Question-by-question feedback</p>
        <div className="mt-3 space-y-3">
          {answers.map((a, i) => (
            <div key={i}>
              {i > 0 && <Separator className="mb-3" />}
              <p className="text-sm font-medium text-foreground">{a.question}</p>
              <p className="mt-1 text-sm text-muted-foreground">{a.answer}</p>
              {a.score && <p className="mt-1.5 text-xs text-primary">{a.score.feedback}</p>}
            </div>
          ))}
        </div>
      </GlassCard>

      <Button onClick={onRestart} variant="outline" className="w-full gap-2">
        <RotateCcw className="size-4" /> Try another track
      </Button>
    </div>
  )
}
