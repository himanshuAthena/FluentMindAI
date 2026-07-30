import { Target } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Progress } from '@/components/ui/progress'
import { useDailyProgress } from '@/hooks/useProgress'
import { useAuthStore } from '@/store/useAuthStore'
import { formatMinutes } from '@/utils/date'

export function DailyGoalCard() {
  const { data: today } = useDailyProgress()
  const goal = useAuthStore((s) => s.user?.daily_goal ?? 10)
  const done = today?.minutes_practiced ?? 0
  const pct = Math.min(100, Math.round((done / goal) * 100))
  const reached = done >= goal

  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-2">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Target className="size-4.5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Daily speaking goal</p>
          <p className="text-xs text-muted-foreground">
            {formatMinutes(done)} of {formatMinutes(goal)}
          </p>
        </div>
      </div>
      <Progress value={pct} className="mt-4" />
      <p className="mt-2 text-xs text-muted-foreground">
        {reached ? 'Goal reached — great work today! 🎉' : `${pct}% of the way there. Keep going.`}
      </p>
    </GlassCard>
  )
}
