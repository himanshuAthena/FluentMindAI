import { ArrowRight } from 'lucide-react'
import type { InterviewScoreResult } from '@/types'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'

const METRICS: { key: keyof Omit<InterviewScoreResult, 'feedback' | 'overall'>; label: string }[] = [
  { key: 'grammar', label: 'Grammar' },
  { key: 'confidence', label: 'Confidence' },
  { key: 'vocabulary', label: 'Vocabulary' },
  { key: 'professionalism', label: 'Professionalism' },
]

interface InterviewAnswerFeedbackProps {
  score: InterviewScoreResult
  isLastQuestion: boolean
  onNext: () => void
}

export function InterviewAnswerFeedback({
  score,
  isLastQuestion,
  onNext,
}: InterviewAnswerFeedbackProps) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-foreground">Answer score</p>
        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary">
          {score.overall}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {METRICS.map((m) => (
          <div key={m.key} className="rounded-lg bg-muted/40 p-2 text-center">
            <p className="text-sm font-semibold text-foreground">{score[m.key]}</p>
            <p className="text-[11px] text-muted-foreground">{m.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{score.feedback}</p>
      <Button onClick={onNext} className="mt-4 w-full gap-2">
        {isLastQuestion ? 'See final results' : 'Next question'} <ArrowRight className="size-4" />
      </Button>
    </GlassCard>
  )
}
