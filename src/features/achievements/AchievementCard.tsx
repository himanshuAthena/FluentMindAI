import { Lock } from 'lucide-react'
import type { AchievementView } from '@/services/achievements'
import { GlassCard } from '@/components/shared/GlassCard'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

export function AchievementCard({ achievement }: { achievement: AchievementView }) {
  const unlocked = achievement.unlockedAt !== null
  const Icon = achievement.icon

  return (
    <GlassCard hoverLift className={cn('p-5', !unlocked && 'opacity-70')}>
      <div
        className={cn(
          'flex size-11 items-center justify-center rounded-xl',
          unlocked ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
        )}
      >
        {unlocked ? <Icon className="size-5" /> : <Lock className="size-5" />}
      </div>
      <h3 className="mt-3 font-semibold text-foreground">{achievement.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{achievement.description}</p>
      {unlocked ? (
        <p className="mt-3 text-xs font-medium text-success-text">
          Unlocked {new Date(achievement.unlockedAt!).toLocaleDateString()}
        </p>
      ) : (
        <div className="mt-3 space-y-1">
          <Progress value={achievement.progress} />
          <p className="text-xs text-muted-foreground">{achievement.progress}%</p>
        </div>
      )}
    </GlassCard>
  )
}
