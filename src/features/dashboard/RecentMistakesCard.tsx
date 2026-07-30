import { Link } from 'react-router'
import { ArrowRight, NotebookPen } from 'lucide-react'
import { useAllMistakes } from '@/hooks/useMistakes'
import { GlassCard } from '@/components/shared/GlassCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const TYPE_LABEL: Record<string, string> = {
  grammar: 'Grammar',
  vocabulary: 'Vocabulary',
  pronunciation: 'Pronunciation',
  expression: 'Expression',
  other: 'Other',
}

export function RecentMistakesCard() {
  const { mistakes: allMistakes } = useAllMistakes()
  const mistakes = allMistakes.slice(0, 4)

  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-foreground">Recent mistakes</p>
        <Button variant="ghost" size="sm" asChild className="h-auto gap-1 px-2 py-1 text-xs">
          <Link to="/app/mistakes">
            View all <ArrowRight className="size-3" />
          </Link>
        </Button>
      </div>

      {mistakes.length === 0 ? (
        <EmptyState
          icon={NotebookPen}
          title="No mistakes yet"
          description="They'll show up here automatically as you practice."
          className="mt-3 py-8"
        />
      ) : (
        <div className="mt-3 space-y-2.5">
          {mistakes.map((m) => (
            <div key={m.id} className="rounded-lg border border-border/50 p-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary" className="text-[10px]">
                  {TYPE_LABEL[m.mistake_type]}
                </Badge>
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground line-through decoration-status-critical/50">
                {m.original_text}
              </p>
              <p className="text-sm text-foreground">{m.corrected_text}</p>
            </div>
          ))}
        </div>
      )}
    </GlassCard>
  )
}
