import { useEffect, useRef, useState } from 'react'
import { BookOpenText, PenLine, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { Button } from '@/components/ui/button'
import { StoryTurnView } from '@/features/story-builder/StoryTurnView'
import { StoryHistoryList } from '@/features/story-builder/StoryHistoryList'
import { useContinueStory, useStartStory, useStory } from '@/hooks/useStory'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { useSettingsStore } from '@/store/useSettingsStore'
import { useEvaluateAchievements } from '@/hooks/useEvaluateAchievements'
import { ApiError } from '@/services/apiClient'

export default function StoryBuilderPage() {
  const startStory = useStartStory()
  const continueStory = useContinueStory()
  const evaluateAchievements = useEvaluateAchievements()
  const { speak } = useSpeechSynthesis()
  const autoSpeak = useSettingsStore((s) => s.autoSpeak)
  const scrollRef = useRef<HTMLDivElement>(null)

  const [storyId, setStoryId] = useState<string | null>(null)
  const { data: activeStory } = useStory(storyId)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [activeStory?.turns.length])

  const handleNewStory = async () => {
    try {
      const story = await startStory.mutateAsync()
      setStoryId(story.id)
      const opener = story.turns[story.turns.length - 1]
      if (autoSpeak && opener) void speak(opener.content)
      await evaluateAchievements()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not start a story. Please try again.')
    }
  }

  const handleUserTurn = async (text: string) => {
    if (!storyId) return
    try {
      const story = await continueStory.mutateAsync({ storyId, message: text })
      const aiTurn = story.turns[story.turns.length - 1]
      if (autoSpeak && aiTurn?.role === 'assistant') void speak(aiTurn.content)
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not continue the story. Please try again.')
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Story Builder"
        description="Co-write an endless story with AI, one turn at a time."
        icon={<BookOpenText className="size-5" />}
        actions={
          <Button
            size="sm"
            onClick={() => void handleNewStory()}
            disabled={startStory.isPending}
            className="gap-1.5"
          >
            <PenLine className="size-3.5" /> New story
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {!activeStory ? (
            <GlassCard className="flex flex-col items-center gap-3 p-10 text-center">
              <Sparkles className="size-8 text-primary" />
              <p className="font-semibold text-foreground">Start a new story</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                AI writes the first sentence, then you take turns continuing it — great practice for
                reading and thinking in English.
              </p>
              <Button onClick={() => void handleNewStory()} disabled={startStory.isPending}>
                {startStory.isPending ? 'Starting…' : 'Start a new story'}
              </Button>
            </GlassCard>
          ) : (
            <>
              <GlassCard className="p-5">
                <div ref={scrollRef} className="flex max-h-96 flex-col gap-4 overflow-y-auto p-1">
                  {activeStory.turns.map((t, i) => (
                    <StoryTurnView key={i} turn={t} />
                  ))}
                </div>
              </GlassCard>
              <SpeechInputCard
                onSubmit={(text) => void handleUserTurn(text)}
                isEvaluating={continueStory.isPending}
                placeholder="Continue the story in 1-2 sentences…"
                submitLabel="Continue story"
                submitIcon={PenLine}
              />
            </>
          )}
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">Your stories</h2>
          <StoryHistoryList activeStoryId={storyId} onSelect={setStoryId} />
        </div>
      </div>
    </div>
  )
}
