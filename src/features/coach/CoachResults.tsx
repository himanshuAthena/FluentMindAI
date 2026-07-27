import { Ear, MessageSquareQuote, RotateCcw, Sparkles } from 'lucide-react'
import type { SpeechEvaluation } from '@/utils/aiSchemas'
import { GlassCard } from '@/components/shared/GlassCard'
import { ScoreRing } from '@/components/shared/ScoreRing'
import { VocabSuggestionCard } from '@/components/shared/VocabSuggestionCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface CoachResultsProps {
  transcript: string
  result: SpeechEvaluation
  onReset: () => void
}

export function CoachResults({ transcript, result, onReset }: CoachResultsProps) {
  return (
    <div className="space-y-4">
      <GlassCard className="p-6">
        <div className="flex flex-wrap items-center justify-around gap-6">
          <ScoreRing value={result.fluencyScore} label="Fluency" />
          <ScoreRing value={result.confidenceScore} label="Confidence" />
        </div>
        <Separator className="my-5" />
        <div className="flex items-start gap-2">
          <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">{result.overallFeedback}</p>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-foreground">What you said</p>
          <p className="mt-2 rounded-lg bg-muted/40 p-3 text-sm text-muted-foreground">
            {transcript}
          </p>
          <p className="mt-4 text-sm font-semibold text-foreground">
            How a fluent speaker would say it
          </p>
          <p className="mt-2 rounded-lg bg-status-good/10 p-3 text-sm text-success-text">
            {result.naturalVersion}
          </p>
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-foreground">Grammar corrections</p>
          {result.grammarMistakes.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">
              No grammar mistakes found — nice work!
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {result.grammarMistakes.map((m, i) => (
                <div key={i} className="rounded-lg border border-border/60 p-3">
                  <p className="text-sm text-muted-foreground line-through decoration-status-critical/50">
                    {m.original}
                  </p>
                  <p className="text-sm font-medium text-foreground">{m.corrected}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{m.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      {result.vocabularySuggestions.length > 0 && (
        <GlassCard className="p-5">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            <Sparkles className="size-4 text-primary" /> Richer vocabulary for this idea
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {result.vocabularySuggestions.map((s, i) => (
              <VocabSuggestionCard key={i} suggestion={s} sourceFeature="coach" />
            ))}
          </div>
        </GlassCard>
      )}

      {(result.fillerWordsUsed.length > 0 || result.pronunciationTips.length > 0) && (
        <GlassCard className="p-5">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            <Ear className="size-4 text-primary" /> Delivery notes
          </p>
          {result.fillerWordsUsed.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Filler words used:</span>
              {result.fillerWordsUsed.map((w) => (
                <Badge key={w} variant="secondary" className="text-[11px]">
                  "{w}"
                </Badge>
              ))}
            </div>
          )}
          {result.pronunciationTips.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {result.pronunciationTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          )}
        </GlassCard>
      )}

      <Button variant="outline" onClick={onReset} className="w-full gap-2">
        <RotateCcw className="size-4" /> Practice again
      </Button>
    </div>
  )
}
