import { History } from 'lucide-react'
import { useSpeakingHistory } from '@/hooks/useCoach'
import { GlassCard } from '@/components/shared/GlassCard'
import { EmptyState } from '@/components/shared/EmptyState'

export function CoachHistory() {
  const { sessions } = useSpeakingHistory(5)

  if (sessions.length === 0) {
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
      {sessions.map((session) => (
        <GlassCard key={session.id} className="flex items-center justify-between p-3">
          <div className="min-w-0">
            <p className="truncate text-sm text-foreground">{session.transcript}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(session.created_at).toLocaleString()}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {session.fluency_score}
          </span>
        </GlassCard>
      ))}
    </div>
  )
}
