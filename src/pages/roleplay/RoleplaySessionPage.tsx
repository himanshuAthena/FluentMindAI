import { useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { Flag, Send } from 'lucide-react'
import { toast } from 'sonner'
import { roleplayPersonas } from '@/data/roleplayPersonas'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { Button } from '@/components/ui/button'
import { ChatBubble } from '@/features/roleplay/ChatBubble'
import { RoleplayResult } from '@/features/roleplay/RoleplayResult'
import { useOllamaChat } from '@/hooks/useOllamaChat'
import { useOllamaStatus } from '@/hooks/useOllamaStatus'
import { useAiProviderMessages } from '@/hooks/useAiProviderMessages'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { useSettingsStore } from '@/store/useSettingsStore'
import { buildRoleplaySystemPrompt, buildRoleplayScoringPrompt } from '@/utils/promptTemplates'
import { scoreBreakdownSchema, type ScoreBreakdown } from '@/utils/aiSchemas'
import type { ConversationMessage } from '@/types'
import * as roleplayService from '@/services/roleplay'
import * as conversationsService from '@/services/conversations'
import * as progressService from '@/services/progress'
import { evaluateAchievements } from '@/services/achievements'

type Phase = 'chatting' | 'scoring' | 'result'

export default function RoleplaySessionPage() {
  const { personaId } = useParams<{ personaId: string }>()
  const persona = roleplayPersonas.find((p) => p.id === personaId)
  const { sendMessage, sendJson, isLoading } = useOllamaChat()
  const { status } = useOllamaStatus()
  const { connectHint, troubleshoot } = useAiProviderMessages()
  const { speak } = useSpeechSynthesis()
  const autoSpeak = useSettingsStore((s) => s.autoSpeak)
  const scrollRef = useRef<HTMLDivElement>(null)
  const startedAtRef = useRef(0)

  const [messages, setMessages] = useState<ConversationMessage[]>(() =>
    persona
      ? [{ role: 'assistant', content: persona.openingLine, timestamp: new Date().toISOString() }]
      : [],
  )
  const [phase, setPhase] = useState<Phase>('chatting')
  const [score, setScore] = useState<ScoreBreakdown | null>(null)

  useEffect(() => {
    startedAtRef.current = Date.now()
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  if (!persona) {
    return <Navigate to="/app/roleplay" replace />
  }

  const Icon = persona.icon
  const userTurns = messages.filter((m) => m.role === 'user').length

  const handleSend = async (text: string) => {
    const userMessage: ConversationMessage = {
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    }
    const nextMessages = [...messages, userMessage]
    setMessages(nextMessages)

    try {
      const reply = await sendMessage([
        buildRoleplaySystemPrompt(persona),
        ...nextMessages.map((m) => ({ role: m.role, content: m.content })),
      ])
      const assistantMessage: ConversationMessage = {
        role: 'assistant',
        content: reply.trim(),
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      if (autoSpeak) void speak(assistantMessage.content)
    } catch {
      toast.error(`Could not get a reply. ${troubleshoot}`)
    }
  }

  const handleEndRoleplay = async () => {
    setPhase('scoring')
    try {
      const transcriptText = messages
        .map((m) => `${m.role === 'user' ? 'You' : persona.name}: ${m.content}`)
        .join('\n')
      const result = await sendJson(
        scoreBreakdownSchema,
        buildRoleplayScoringPrompt(persona, transcriptText),
      )
      setScore(result)

      await roleplayService.saveSession({
        personaId: persona.id,
        transcript: messages,
        score: result,
      })
      await conversationsService.saveConversation({
        feature: 'roleplay',
        messages,
        metadata: { personaId: persona.id, overall: result.overall },
      })
      const minutes = Math.max(0.5, (Date.now() - startedAtRef.current) / 60000)
      await progressService.addSpeakingMinutes(minutes)
      await progressService.incrementSessions()
      await progressService.recordConfidenceScore(result.confidence)
      await evaluateAchievements()
      setPhase('result')
    } catch {
      toast.error(`Could not score this roleplay. ${troubleshoot}`)
      setPhase('chatting')
    }
  }

  const handleRestart = () => {
    setMessages([
      { role: 'assistant', content: persona.openingLine, timestamp: new Date().toISOString() },
    ])
    setScore(null)
    setPhase('chatting')
    startedAtRef.current = Date.now()
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title={`${persona.name} · ${persona.role}`}
        description={persona.description}
        icon={<Icon className="size-5" />}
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

      {phase === 'result' && score ? (
        <RoleplayResult personaName={persona.name} score={score} onRestart={handleRestart} />
      ) : (
        <>
          <GlassCard className="p-4">
            <div ref={scrollRef} className="flex max-h-96 flex-col gap-4 overflow-y-auto p-2">
              {messages.map((m, i) => (
                <ChatBubble key={i} message={m} personaName={persona.name} />
              ))}
            </div>
          </GlassCard>

          <SpeechInputCard
            onSubmit={(text) => void handleSend(text)}
            aiDisabled={status === 'disconnected' || phase === 'scoring'}
            isEvaluating={isLoading || phase === 'scoring'}
            placeholder="Reply to continue the conversation…"
            submitLabel="Send"
            submitIcon={Send}
            disabledHint={phase === 'scoring' ? 'Scoring your conversation…' : connectHint}
          />
        </>
      )}
    </div>
  )
}
