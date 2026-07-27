import { useState } from 'react'
import { Brain, Languages } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { ThinkResult } from '@/features/think-in-english/ThinkResult'
import { useOllamaChat } from '@/hooks/useOllamaChat'
import { useOllamaStatus } from '@/hooks/useOllamaStatus'
import { useAiProviderMessages } from '@/hooks/useAiProviderMessages'
import { buildThinkInEnglishPrompt } from '@/utils/promptTemplates'
import { thinkInEnglishEvaluationSchema, type ThinkInEnglishEvaluation } from '@/utils/aiSchemas'
import { getRandomPrompt, type ThinkPrompt } from '@/data/thinkInEnglishPrompts'
import * as mistakesService from '@/services/mistakes'
import * as progressService from '@/services/progress'
import { evaluateAchievements } from '@/services/achievements'

export default function ThinkInEnglishPage() {
  const { sendJson, isLoading } = useOllamaChat()
  const { status } = useOllamaStatus()
  const { connectHint, troubleshoot } = useAiProviderMessages()
  const [prompt, setPrompt] = useState<ThinkPrompt>(() => getRandomPrompt())
  const [spokenEnglish, setSpokenEnglish] = useState('')
  const [result, setResult] = useState<ThinkInEnglishEvaluation | null>(null)
  const [completedCount, setCompletedCount] = useState(0)

  const handleSubmit = async (text: string, elapsedSeconds: number) => {
    setSpokenEnglish(text)
    try {
      const evaluation = await sendJson(
        thinkInEnglishEvaluationSchema,
        buildThinkInEnglishPrompt(prompt.hindi, text),
      )
      setResult(evaluation)
      setCompletedCount((c) => c + 1)

      const minutes = Math.max(0.2, elapsedSeconds / 60)
      await progressService.addSpeakingMinutes(minutes)
      await progressService.incrementSessions()
      if (!evaluation.isCorrect) {
        await progressService.incrementMistakes(1)
        await mistakesService.addMistake({
          type: 'grammar',
          original: text,
          corrected: evaluation.correction,
          explanation: `From a Think in English drill: "${prompt.hindi}"`,
          sourceFeature: 'think_in_english',
        })
      }
      await evaluateAchievements()
    } catch {
      toast.error(`Could not evaluate your sentence. ${troubleshoot}`)
    }
  }

  const handleNext = () => {
    setPrompt(getRandomPrompt(prompt.id))
    setResult(null)
    setSpokenEnglish('')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Think in English"
        description="Respond directly in English — don't translate word-by-word in your head."
        icon={<Brain className="size-5" />}
        actions={
          completedCount > 0 ? (
            <span className="text-sm text-muted-foreground">{completedCount} completed today</span>
          ) : undefined
        }
      />

      <GlassCard className="flex flex-col items-center gap-2 p-6 text-center">
        <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          <Languages className="size-3.5" /> Say this in English
        </div>
        <p className="text-2xl font-semibold text-foreground" lang="hi">
          {prompt.hindi}
        </p>
      </GlassCard>

      <div className="mx-auto max-w-2xl">
        {result ? (
          <ThinkResult spokenEnglish={spokenEnglish} result={result} onNext={handleNext} />
        ) : (
          <SpeechInputCard
            onSubmit={handleSubmit}
            aiDisabled={status === 'disconnected'}
            isEvaluating={isLoading}
            placeholder="Speak your English translation, or type it here."
            submitLabel="Check my English"
            disabledHint={connectHint}
          />
        )}
      </div>
    </div>
  )
}
