import { Check } from 'lucide-react'
import type { Mistake } from '@/types'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatRelativeDay } from '@/utils/date'
import { useResolveMistake } from '@/hooks/useMistakes'

const TYPE_LABEL: Record<Mistake['mistake_type'], string> = {
  grammar: 'Grammar',
  vocabulary: 'Vocabulary',
  pronunciation: 'Pronunciation',
  expression: 'Expression',
  other: 'Other',
}

const SOURCE_LABEL: Record<Mistake['source'], string> = {
  speaking: 'Speaking Coach',
  think_in_english: 'Think in English',
  roleplay: 'Roleplay',
}

export function MistakeCard({ mistake }: { mistake: Mistake }) {
  const resolveMistake = useResolveMistake()

  return (
    <GlassCard className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary" className="text-[11px]">
            {TYPE_LABEL[mistake.mistake_type]}
          </Badge>
          <span className="text-xs text-muted-foreground">{SOURCE_LABEL[mistake.source]}</span>
        </div>
        <span className="shrink-0 text-xs text-muted-foreground">
          {formatRelativeDay(mistake.created_at.slice(0, 10))}
        </span>
      </div>

      <p className="mt-2 text-sm text-muted-foreground line-through decoration-status-critical/50">
        {mistake.original_text}
      </p>
      <p className="text-sm font-medium text-foreground">{mistake.corrected_text}</p>
      {mistake.reason && <p className="mt-1 text-xs text-muted-foreground">{mistake.reason}</p>}

      <div className="mt-3 flex justify-end">
        {mistake.resolved ? (
          <span className="flex items-center gap-1 text-xs text-success-text">
            <Check className="size-3.5" /> Resolved
          </span>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="h-7 gap-1 px-2 text-xs"
            disabled={resolveMistake.isPending}
            onClick={() => resolveMistake.mutate(mistake.id)}
          >
            <Check className="size-3.5" /> Mark resolved
          </Button>
        )}
      </div>
    </GlassCard>
  )
}
