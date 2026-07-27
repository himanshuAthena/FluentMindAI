import { useLiveQuery } from 'dexie-react-hooks'
import { BookOpenText } from 'lucide-react'
import { getAllStories } from '@/services/stories'
import { GlassCard } from '@/components/shared/GlassCard'
import { EmptyState } from '@/components/shared/EmptyState'

interface StoryHistoryListProps {
  activeStoryId: number | null
  onSelect: (id: number) => void
}

export function StoryHistoryList({ activeStoryId, onSelect }: StoryHistoryListProps) {
  const stories = useLiveQuery(() => getAllStories(), []) ?? []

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
        <button
          key={story.id}
          type="button"
          onClick={() => story.id !== undefined && onSelect(story.id)}
          className="w-full text-left"
        >
          <GlassCard
            hoverLift
            className={`p-3 ${story.id === activeStoryId ? 'border-primary/50 bg-primary/5' : ''}`}
          >
            <p className="truncate text-sm font-medium text-foreground">{story.title}</p>
            <p className="text-xs text-muted-foreground">
              {story.turns.length} turn{story.turns.length === 1 ? '' : 's'} ·{' '}
              {new Date(story.updatedAt).toLocaleDateString()}
            </p>
          </GlassCard>
        </button>
      ))}
    </div>
  )
}
