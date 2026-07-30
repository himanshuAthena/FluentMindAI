import { BookOpenText } from 'lucide-react'
import { useStories } from '@/hooks/useStory'
import { GlassCard } from '@/components/shared/GlassCard'
import { EmptyState } from '@/components/shared/EmptyState'

interface StoryHistoryListProps {
  activeStoryId: string | null
  onSelect: (id: string) => void
}

export function StoryHistoryList({ activeStoryId, onSelect }: StoryHistoryListProps) {
  const { stories } = useStories()

  if (stories.length === 0) {
    return (
      <EmptyState
        icon={BookOpenText}
        title="No stories yet"
        description="Start one to see it here."
        className="py-8"
      />
    )
  }

  return (
    <div className="space-y-2">
      {stories.map((story) => (
        <button key={story.id} type="button" onClick={() => onSelect(story.id)} className="w-full text-left">
          <GlassCard
            hoverLift
            className={`p-3 ${story.id === activeStoryId ? 'border-primary/50 bg-primary/5' : ''}`}
          >
            <p className="truncate text-sm font-medium text-foreground">{story.title}</p>
            <p className="text-xs text-muted-foreground">
              {story.turn_count} turn{story.turn_count === 1 ? '' : 's'} ·{' '}
              {new Date(story.updated_at).toLocaleDateString()}
            </p>
          </GlassCard>
        </button>
      ))}
    </div>
  )
}
