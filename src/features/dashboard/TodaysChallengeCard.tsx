import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { getTodaysChallenge } from '@/data/dailyChallenges'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'

export function TodaysChallengeCard() {
  const challenge = getTodaysChallenge()

  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-2">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <challenge.icon className="size-4.5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Today's challenge</p>
          <p className="text-xs text-muted-foreground">~{challenge.minutes} min</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{challenge.prompt}</p>
      <Button asChild size="sm" className="mt-4 w-full gap-1.5">
        <Link to={challenge.linkTo}>
          {challenge.title} <ArrowRight className="size-3.5" />
        </Link>
      </Button>
    </GlassCard>
  )
}
