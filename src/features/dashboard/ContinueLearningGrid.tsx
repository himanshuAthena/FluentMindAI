import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { navGroups } from '@/data/navigation'
import { GlassCard } from '@/components/shared/GlassCard'

const items = [...navGroups[1]!.items, navGroups[2]!.items[0]!]

export function ContinueLearningGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => (
        <Link key={item.path} to={item.path}>
          <GlassCard hoverLift className="group flex h-full flex-col gap-2 p-4">
            <div className="flex items-center justify-between">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="size-4" />
              </div>
              <ArrowUpRight className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <p className="text-sm font-medium text-foreground">{item.label}</p>
            <p className="text-xs text-muted-foreground">{item.description}</p>
          </GlassCard>
        </Link>
      ))}
    </div>
  )
}
