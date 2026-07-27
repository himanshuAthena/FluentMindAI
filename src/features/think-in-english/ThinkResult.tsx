import { ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react'
import type { ThinkInEnglishEvaluation } from '@/utils/aiSchemas'
import { GlassCard } from '@/components/shared/GlassCard'
import { VocabSuggestionCard } from '@/components/shared/VocabSuggestionCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ThinkResultProps {
  spokenEnglish: string
  result: ThinkInEnglishEvaluation
  onNext: () => void
}

const DIFFICULTY_STYLES: Record<ThinkInEnglishEvaluation['difficulty'], string> = {
  easy: 'bg-status-good/10 text-success-text border-status-good/20',
  medium: 'bg-status-warning/10 text-status-warning border-status-warning/20',
  hard: 'bg-status-critical/10 text-status-critical border-status-critical/20',
}

export function ThinkResult({ spokenEnglish, result, onNext }: ThinkResultProps) {
  return (
    <div className="space-y-4">
      <GlassCard className="p-6">
        <div className="flex items-center justify-between">
          <div
            className={cn(
              'flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium',
              result.isCorrect
                ? 'bg-status-good/10 text-success-text'
                : 'bg-status-warning/10 text-status-warning',
            )}
          >
            {result.isCorrect ? (
              <CheckCircle2 className="size-4" />
            ) : (
              <XCircle className="size-4" />
            )}
            {result.isCorrect ? 'Good job!' : "Close, but let's refine it"}
          </div>
          <Badge variant="outline" className={DIFFICULTY_STYLES[result.difficulty]}>
            {result.difficulty}
          </Badge>
        </div>

        <p className="mt-4 rounded-lg bg-muted/40 p-3 text-sm text-muted-foreground">
          {spokenEnglish}
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Corrected
            </p>
            <p className="mt-1 text-sm text-foreground">{result.correction}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              More natural
            </p>
            <p className="mt-1 rounded-lg bg-primary/5 p-3 text-sm text-primary">
              {result.naturalVersion}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              How a native speaker might say it
            </p>
            <p className="mt-1 rounded-lg bg-status-good/10 p-3 text-sm text-success-text">
              {result.nativeVersion}
            </p>
          </div>
        </div>
      </GlassCard>

      {result.vocabularySuggestions.length > 0 && (
        <GlassCard className="p-5">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            <Sparkles className="size-4 text-primary" /> Useful vocabulary
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {result.vocabularySuggestions.map((s, i) => (
              <VocabSuggestionCard key={i} suggestion={s} sourceFeature="think_in_english" />
            ))}
          </div>
        </GlassCard>
      )}

      <Button onClick={onNext} className="w-full gap-2">
        Next sentence <ArrowRight className="size-4" />
      </Button>
    </div>
  )
}
