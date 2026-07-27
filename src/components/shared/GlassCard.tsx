import type { ComponentProps } from 'react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface GlassCardProps extends ComponentProps<typeof Card> {
  hoverLift?: boolean
}

export function GlassCard({ className, hoverLift = false, ...props }: GlassCardProps) {
  return (
    <Card
      className={cn(
        'border-border/60 bg-card/70 shadow-sm shadow-black/5 backdrop-blur-xl dark:shadow-black/20',
        hoverLift &&
          'transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5',
        className,
      )}
      {...props}
    />
  )
}
