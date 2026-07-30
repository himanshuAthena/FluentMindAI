import { ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react'
import type { ThinkInEnglishSession } from '@/types'
import { GlassCard } from '@/components/shared/GlassCard'
import { VocabSuggestionCard } from '@/components/shared/VocabSuggestionCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ThinkResultProps {
  session: ThinkInEnglishSession
  onNext: () => void
}

const DIFFICULTY_STYLES: Record<string, string> = {
  beginner: 'bg-status-good/10 text-success-text border-status-good/20',
  elementary: 'bg-status-good/10 text-success-text border-status-good/20',
  intermediate: 'bg-status-warning/10 text-status-warning border-status-warning/20',
  upper_intermediate: 'bg-status-critical/10 text-status-critical border-status-critical/20',
  advanced: 'bg-status-critical/10 text-status-critical border-status-critical/20',
}

export function ThinkResult({ session, onNext }: ThinkResultProps) {
  return (
    <div className="space-y-4">
      <GlassCard className="p-6">
        <div className="flex items-center justify-between">
          <div
            className={cn(
              'flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium',
              session.is_correct
                ? 'bg-status-good/10 text-success-text'
                : 'bg-status-warning/10 text-status-warning',
            )}
          >
            {session.is_correct ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
            {session.is_correct ? 'Good job!' : "Close, but let's refine it"}
          </div>
          <Badge
            variant="outline"
            className={DIFFICULTY_STYLES[session.difficulty] ?? DIFFICULTY_STYLES.intermediate}
          >
            {session.difficulty.replace('_', ' ')}
          </Badge>
        </div>

        <p className="mt-4 rounded-lg bg-muted/40 p-3 text-sm text-muted-foreground">
          {session.user_answer}
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Corrected
            </p>
            <p className="mt-1 text-sm text-foreground">{session.correction}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              More natural
            </p>
            <p className="mt-1 rounded-lg bg-primary/5 p-3 text-sm text-primary">
              {session.natural_version}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              How a native speaker might say it
            </p>
            <p className="mt-1 rounded-lg bg-status-good/10 p-3 text-sm text-success-text">
              {session.native_version}
            </p>
          </div>
        </div>
      </GlassCard>

      {session.vocabulary_suggestions.length > 0 && (
        <GlassCard className="p-5">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            <Sparkles className="size-4 text-primary" /> Useful vocabulary
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {session.vocabulary_suggestions.map((s, i) => (
              <VocabSuggestionCard
                key={i}
                suggestion={{
                  word: s.word,
                  meaning: s.meaning,
                  hindiMeaning: s.hindi_meaning,
                  example: s.example,
                }}
              />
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
