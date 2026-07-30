import { useEffect, useRef, useState } from 'react'
import { BookOpenText, PenLine, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { Button } from '@/components/ui/button'
import { StoryTurnView } from '@/features/story-builder/StoryTurnView'
import { StoryHistoryList } from '@/features/story-builder/StoryHistoryList'
import { useOllamaChat } from '@/hooks/useOllamaChat'
import { useOllamaStatus } from '@/hooks/useOllamaStatus'
import { useAiProviderMessages } from '@/hooks/useAiProviderMessages'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { useSettingsStore } from '@/store/useSettingsStore'
import { buildStoryContinuationPrompt } from '@/utils/promptTemplates'
import type { StoryTurn } from '@/types'
import * as storiesService from '@/services/stories'
import * as progressService from '@/services/progress'
import { useEvaluateAchievements } from '@/hooks/useEvaluateAchievements'

export default function StoryBuilderPage() {
  const { sendMessage, isLoading } = useOllamaChat()
  const { status } = useOllamaStatus()
  const { connectHint, troubleshoot } = useAiProviderMessages()
  const { speak } = useSpeechSynthesis()
  const evaluateAchievements = useEvaluateAchievements()
  const autoSpeak = useSettingsStore((s) => s.autoSpeak)
  const scrollRef = useRef<HTMLDivElement>(null)

  const [storyId, setStoryId] = useState<number | null>(null)
  const [turns, setTurns] = useState<StoryTurn[]>([])
  const [starting, setStarting] = useState(false)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [turns])

  const handleNewStory = async () => {
    setStarting(true)
    try {
      const opening = await sendMessage(buildStoryContinuationPrompt([]))
      const openingTurn: StoryTurn = {
        author: 'ai',
        text: opening.trim(),
        timestamp: new Date().toISOString(),
      }
      const title = opening.trim().slice(0, 48) + (opening.trim().length > 48 ? '…' : '')
      const id = await storiesService.createStory(title, openingTurn)
      setStoryId(id)
      setTurns([openingTurn])
      if (autoSpeak) void speak(openingTurn.text)
      await progressService.incrementSessions()
      await evaluateAchievements()
    } catch {
      toast.error(`Could not start a story. ${troubleshoot}`)
    } finally {
      setStarting(false)
    }
  }

  const handleSelectStory = async (id: number) => {
    const story = await storiesService.getStory(id)
    if (!story) return
    setStoryId(id)
    setTurns(story.turns)
  }

  const handleUserTurn = async (text: string) => {
    if (storyId === null) return
    const userTurn: StoryTurn = { author: 'user', text, timestamp: new Date().toISOString() }
    const nextTurns = [...turns, userTurn]
    setTurns(nextTurns)
    await storiesService.addTurn(storyId, userTurn)
    await progressService.addSpeakingMinutes(0.3)

    try {
      const continuation = await sendMessage(
        buildStoryContinuationPrompt(nextTurns.map((t) => t.text)),
      )
      const aiTurn: StoryTurn = {
        author: 'ai',
        text: continuation.trim(),
        timestamp: new Date().toISOString(),
      }
      setTurns((prev) => [...prev, aiTurn])
      await storiesService.addTurn(storyId, aiTurn)
      if (autoSpeak) void speak(aiTurn.text)
    } catch {
      toast.error(`Could not continue the story. ${troubleshoot}`)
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
            disabled={status === 'disconnected' || starting}
            className="gap-1.5"
          >
            <PenLine className="size-3.5" /> New story
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {storyId === null ? (
            <GlassCard className="flex flex-col items-center gap-3 p-10 text-center">
              <Sparkles className="size-8 text-primary" />
              <p className="font-semibold text-foreground">Start a new story</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                AI writes the first sentence, then you take turns continuing it — great practice for
                reading and thinking in English.
              </p>
              <Button
                onClick={() => void handleNewStory()}
                disabled={status === 'disconnected' || starting}
              >
                {starting ? 'Starting…' : 'Start a new story'}
              </Button>
              {status === 'disconnected' && (
                <p className="text-xs text-muted-foreground">{connectHint}</p>
              )}
            </GlassCard>
          ) : (
            <>
              <GlassCard className="p-5">
                <div ref={scrollRef} className="flex max-h-96 flex-col gap-4 overflow-y-auto p-1">
                  {turns.map((t, i) => (
                    <StoryTurnView key={i} turn={t} />
                  ))}
                </div>
              </GlassCard>
              <SpeechInputCard
                onSubmit={(text) => void handleUserTurn(text)}
                aiDisabled={status === 'disconnected'}
                isEvaluating={isLoading}
                placeholder="Continue the story in 1-2 sentences…"
                submitLabel="Continue story"
                submitIcon={PenLine}
                disabledHint={connectHint}
              />
            </>
          )}
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">Your stories</h2>
          <StoryHistoryList activeStoryId={storyId} onSelect={(id) => void handleSelectStory(id)} />
        </div>
      </div>
    </div>
  )
}
