import { useLiveQuery } from 'dexie-react-hooks'
import { History } from 'lucide-react'
import { getConversations } from '@/services/conversations'
import { GlassCard } from '@/components/shared/GlassCard'
import { EmptyState } from '@/components/shared/EmptyState'

export function CoachHistory() {
  const sessions = useLiveQuery(() => getConversations('coach'), []) ?? []
  const recent = sessions.slice(0, 5)

  if (recent.length === 0) {
    return (
      <EmptyState
        icon={History}
        title="No sessions yet"
        description="Your practice sessions will show up here."
        className="py-8"
      />
    )
  }

  return (
    <div className="space-y-2">
      {recent.map((session) => {
        const meta = session.metadata as
          { fluencyScore?: number; confidenceScore?: number } | undefined
        return (
          <GlassCard key={session.id} className="flex items-center justify-between p-3">
            <div className="min-w-0">
              <p className="truncate text-sm text-foreground">{session.messages[0]?.content}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(session.createdAt).toLocaleString()}
              </p>
            </div>
            {meta?.fluencyScore !== undefined && (
              <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                {meta.fluencyScore}
              </span>
            )}
          </GlassCard>
        )
      })}
    </div>
  )
}
