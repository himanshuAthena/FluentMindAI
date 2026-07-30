import { Link } from 'react-router'
import { Drama } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/ui/badge'
import { useRoleplayScenarios } from '@/hooks/useRoleplay'
import { RoleplayScenarioIcon } from '@/features/roleplay/roleplayIcons'
import type { RoleplayDifficulty } from '@/types'
import { cn } from '@/lib/utils'

const DIFFICULTY_STYLES: Record<RoleplayDifficulty, string> = {
  easy: 'bg-status-good/10 text-success-text border-status-good/20',
  medium: 'bg-status-warning/10 text-status-warning border-status-warning/20',
  hard: 'bg-status-critical/10 text-status-critical border-status-critical/20',
}

export default function RoleplayPage() {
  const { scenarios, isLoading } = useRoleplayScenarios()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Roleplay"
        description="Practice real conversations with an AI that stays in character."
        icon={<Drama className="size-5" />}
      />

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading scenarios…</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((scenario) => {
            return (
              <Link key={scenario.id} to={`/app/roleplay/${scenario.id}`}>
                <GlassCard hoverLift className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <RoleplayScenarioIcon icon={scenario.icon} className="size-5" />
                    </div>
                    <Badge
                      variant="outline"
                      className={cn('text-[11px]', DIFFICULTY_STYLES[scenario.difficulty])}
                    >
                      {scenario.difficulty}
                    </Badge>
                  </div>
                  <h3 className="mt-3 font-semibold text-foreground">{scenario.name}</h3>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {scenario.role}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{scenario.description}</p>
                </GlassCard>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
