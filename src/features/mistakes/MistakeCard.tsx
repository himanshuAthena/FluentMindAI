import { Check } from 'lucide-react'
import type { Mistake } from '@/types'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatRelativeDay } from '@/utils/date'
import * as mistakesService from '@/services/mistakes'

const TYPE_LABEL: Record<Mistake['type'], string> = {
  grammar: 'Grammar',
  vocabulary: 'Vocabulary',
  pronunciation: 'Pronunciation',
  confidence: 'Confidence',
}

const SOURCE_LABEL: Record<string, string> = {
  coach: 'Speaking Coach',
  think_in_english: 'Think in English',
  roleplay: 'Roleplay',
  interview: 'Interview',
  story_builder: 'Story Builder',
}

export function MistakeCard({ mistake }: { mistake: Mistake }) {
  return (
    <GlassCard className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary" className="text-[11px]">
            {TYPE_LABEL[mistake.type]}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {SOURCE_LABEL[mistake.sourceFeature] ?? mistake.sourceFeature}
          </span>
        </div>
        <span className="shrink-0 text-xs text-muted-foreground">
          {formatRelativeDay(mistake.createdAt.slice(0, 10))}
        </span>
      </div>

      <p className="mt-2 text-sm text-muted-foreground line-through decoration-status-critical/50">
        {mistake.original}
      </p>
      <p className="text-sm font-medium text-foreground">{mistake.corrected}</p>
      {mistake.explanation && (
        <p className="mt-1 text-xs text-muted-foreground">{mistake.explanation}</p>
      )}

      <div className="mt-3 flex justify-end">
        {mistake.reviewed ? (
          <span className="flex items-center gap-1 text-xs text-success-text">
            <Check className="size-3.5" /> Reviewed
          </span>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="h-7 gap-1 px-2 text-xs"
            onClick={() =>
              mistake.id !== undefined && void mistakesService.markReviewed(mistake.id)
            }
          >
            <Check className="size-3.5" /> Mark reviewed
          </Button>
        )}
      </div>
    </GlassCard>
  )
}
