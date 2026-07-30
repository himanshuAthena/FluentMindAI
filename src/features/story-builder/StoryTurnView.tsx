import { Sparkles, User } from 'lucide-react'
import type { StoryTurn } from '@/types'
import { cn } from '@/lib/utils'

export function StoryTurnView({ turn }: { turn: StoryTurn }) {
  const isAi = turn.role === 'assistant'

  return (
    <div className={cn('flex items-start gap-2.5', isAi ? '' : 'flex-row-reverse text-right')}>
      <div
        className={cn(
          'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full',
          isAi ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground',
        )}
      >
        {isAi ? <Sparkles className="size-3.5" /> : <User className="size-3.5" />}
      </div>
      <p
        className={cn(
          'text-[15px] leading-relaxed',
          isAi ? 'text-foreground' : 'text-foreground/90 italic',
        )}
      >
        {turn.content}
      </p>
    </div>
  )
}
