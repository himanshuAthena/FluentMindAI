import { useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { Flag, Send } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { Button } from '@/components/ui/button'
import { ChatBubble } from '@/features/roleplay/ChatBubble'
import { RoleplayResult } from '@/features/roleplay/RoleplayResult'
import { RoleplayScenarioIcon } from '@/features/roleplay/roleplayIcons'
import { useContinueRoleplay, useEndRoleplay, useStartRoleplay } from '@/hooks/useRoleplay'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { useSettingsStore } from '@/store/useSettingsStore'
import type { RoleplayConversation } from '@/types'
import { useEvaluateAchievements } from '@/hooks/useEvaluateAchievements'
import { ApiError } from '@/services/apiClient'

type Phase = 'starting' | 'chatting' | 'scoring' | 'result'

export default function RoleplaySessionPage() {
  const { scenarioId } = useParams<{ scenarioId: string }>()
  const startRoleplay = useStartRoleplay()
  const continueRoleplay = useContinueRoleplay()
  const endRoleplay = useEndRoleplay()
  const evaluateAchievements = useEvaluateAchievements()
  const { speak } = useSpeechSynthesis()
  const autoSpeak = useSettingsStore((s) => s.autoSpeak)
  const scrollRef = useRef<HTMLDivElement>(null)
  const startedForRef = useRef<string | null>(null)

  const [conversation, setConversation] = useState<RoleplayConversation | null>(null)
  const [phase, setPhase] = useState<Phase>('starting')
  const [startError, setStartError] = useState(false)

  const beginConversation = async (id: string) => {
    try {
      const data = await startRoleplay.mutateAsync(id)
      setConversation(data)
      setPhase('chatting')
      const opener = data.messages[data.messages.length - 1]
      if (autoSpeak && opener) void speak(opener.content)
    } catch {
      setStartError(true)
      toast.error('Could not start this roleplay. Please try again.')
    }
  }

  useEffect(() => {
    if (!scenarioId || startedForRef.current === scenarioId) return
    startedForRef.current = scenarioId
    setConversation(null)
    setPhase('starting')
    setStartError(false)
    void beginConversation(scenarioId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenarioId])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [conversation?.messages.length])

  if (!scenarioId) {
    return <Navigate to="/app/roleplay" replace />
  }

  if (startError) {
    return <Navigate to="/app/roleplay" replace />
  }

  const handleSend = async (text: string) => {
    if (!conversation) return
    try {
      const updated = await continueRoleplay.mutateAsync({ conversationId: conversation.id, message: text })
      setConversation(updated)
      const lastMessage = updated.messages[updated.messages.length - 1]
      if (autoSpeak && lastMessage?.role === 'assistant') void speak(lastMessage.content)
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not get a reply. Please try again.')
    }
  }

  const handleEndRoleplay = async () => {
    if (!conversation) return
    setPhase('scoring')
    try {
      const ended = await endRoleplay.mutateAsync(conversation.id)
      setConversation(ended)
      await evaluateAchievements()
      setPhase('result')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not score this roleplay. Please try again.')
      setPhase('chatting')
    }
  }

  const handleRestart = () => {
    if (!scenarioId) return
    setPhase('starting')
    void beginConversation(scenarioId)
  }

  if (phase === 'starting' || !conversation) {
    return (
      <div className="mx-auto max-w-2xl">
        <GlassCard className="flex items-center justify-center p-10 text-sm text-muted-foreground">
          Starting your roleplay…
        </GlassCard>
      </div>
    )
  }

  const userTurns = conversation.messages.filter((m) => m.role === 'user').length

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title={`${conversation.scenario.name} · ${conversation.scenario.role}`}
        description={conversation.scenario.description}
        icon={<RoleplayScenarioIcon icon={conversation.scenario.icon} className="size-5" />}
        actions={
          phase === 'chatting' && userTurns > 0 ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() => void handleEndRoleplay()}
              className="gap-1.5"
            >
              <Flag className="size-3.5" /> End & get feedback
            </Button>
          ) : undefined
        }
      />

      {phase === 'result' ? (
        <RoleplayResult
          personaName={conversation.scenario.name}
          score={{
            fluency: conversation.fluency_score,
            grammar: conversation.grammar_score,
            vocabulary: conversation.vocabulary_score,
            confidence: conversation.confidence_score,
            overall: conversation.overall_score,
            feedback: conversation.feedback,
          }}
          onRestart={handleRestart}
        />
      ) : (
        <>
          <GlassCard className="p-4">
            <div ref={scrollRef} className="flex max-h-96 flex-col gap-4 overflow-y-auto p-2">
              {conversation.messages.map((m, i) => (
                <ChatBubble key={i} message={m} personaName={conversation.scenario.name} />
              ))}
            </div>
          </GlassCard>

          <SpeechInputCard
            onSubmit={(text) => void handleSend(text)}
            aiDisabled={phase === 'scoring'}
            isEvaluating={continueRoleplay.isPending || phase === 'scoring'}
            placeholder="Reply to continue the conversation…"
            submitLabel="Send"
            submitIcon={Send}
            disabledHint={phase === 'scoring' ? 'Scoring your conversation…' : undefined}
          />
        </>
      )}
    </div>
  )
}
