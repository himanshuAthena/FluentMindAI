import type { LucideIcon } from 'lucide-react'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  hint?: string
  trend?: { value: number; label?: string }
  accentClassName?: string
}

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  trend,
  accentClassName = 'bg-primary/10 text-primary',
}: StatCardProps) {
  return (
    <GlassCard hoverLift className="p-5">
      <div className="flex items-start justify-between">
        <div className={cn('flex size-10 items-center justify-center rounded-xl', accentClassName)}>
          <Icon className="size-5" />
        </div>
        {trend && (
          <div
            className={cn(
              'flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
              trend.value >= 0
                ? 'bg-status-good/10 text-success-text'
                : 'bg-status-critical/10 text-status-critical',
            )}
          >
            {trend.value >= 0 ? (
              <TrendingUp className="size-3" />
            ) : (
              <TrendingDown className="size-3" />
            )}
            {Math.abs(trend.value)}
            {trend.label ?? '%'}
          </div>
        )}
      </div>
      <p className="mt-4 text-2xl font-semibold tabular-nums text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground/70">{hint}</p>}
    </GlassCard>
  )
}
