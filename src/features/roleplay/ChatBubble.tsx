import type { ConversationMessage } from '@/types'
import { cn } from '@/lib/utils'

interface ChatBubbleProps {
  message: ConversationMessage
  personaName: string
}

export function ChatBubble({ message, personaName }: ChatBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn('max-w-[80%]', isUser ? 'items-end' : 'items-start', 'flex flex-col gap-1')}
      >
        <span className="px-1 text-[11px] text-muted-foreground">
          {isUser ? 'You' : personaName}
        </span>
        <div
          className={cn(
            'rounded-2xl px-4 py-2.5 text-sm',
            isUser
              ? 'rounded-tr-sm bg-primary text-primary-foreground'
              : 'rounded-tl-sm bg-muted text-foreground',
          )}
        >
          {message.content}
        </div>
      </div>
    </div>
  )
}
