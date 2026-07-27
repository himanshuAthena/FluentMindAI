import { Link } from 'react-router'
import { Drama } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/ui/badge'
import { roleplayPersonas } from '@/data/roleplayPersonas'
import type { Difficulty } from '@/types'
import { cn } from '@/lib/utils'

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  beginner: 'bg-status-good/10 text-success-text border-status-good/20',
  intermediate: 'bg-status-warning/10 text-status-warning border-status-warning/20',
  advanced: 'bg-status-critical/10 text-status-critical border-status-critical/20',
}

export default function RoleplayPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Roleplay"
        description="Practice real conversations with an AI that stays in character."
        icon={<Drama className="size-5" />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roleplayPersonas.map((persona) => {
          const Icon = persona.icon
          return (
            <Link key={persona.id} to={`/app/roleplay/${persona.id}`}>
              <GlassCard hoverLift className="flex h-full flex-col p-5">
                <div className="flex items-start justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <Badge
                    variant="outline"
                    className={cn('text-[11px]', DIFFICULTY_STYLES[persona.difficulty])}
                  >
                    {persona.difficulty}
                  </Badge>
                </div>
                <h3 className="mt-3 font-semibold text-foreground">{persona.name}</h3>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {persona.role}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{persona.description}</p>
              </GlassCard>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
