import { useState } from 'react'
import { Brain, Languages } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { ThinkResult } from '@/features/think-in-english/ThinkResult'
import { useEvaluateThinkInEnglish } from '@/hooks/useThinkInEnglish'
import type { ThinkInEnglishSession } from '@/types'
import { getRandomPrompt, type ThinkPrompt } from '@/data/thinkInEnglishPrompts'
import { useEvaluateAchievements } from '@/hooks/useEvaluateAchievements'
import { ApiError } from '@/services/apiClient'

export default function ThinkInEnglishPage() {
  const evaluateThinkInEnglish = useEvaluateThinkInEnglish()
  const evaluateAchievements = useEvaluateAchievements()
  const [prompt, setPrompt] = useState<ThinkPrompt>(() => getRandomPrompt())
  const [result, setResult] = useState<ThinkInEnglishSession | null>(null)
  const [completedCount, setCompletedCount] = useState(0)

  const handleSubmit = async (text: string) => {
    try {
      const session = await evaluateThinkInEnglish.mutateAsync({
        hindiSentence: prompt.hindi,
        userAnswer: text,
      })
      setResult(session)
      setCompletedCount((c) => c + 1)
      await evaluateAchievements()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not evaluate your sentence. Please try again.')
    }
  }

  const handleNext = () => {
    setPrompt(getRandomPrompt(prompt.id))
    setResult(null)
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
          <ThinkResult session={result} onNext={handleNext} />
        ) : (
          <SpeechInputCard
            onSubmit={(text) => void handleSubmit(text)}
            isEvaluating={evaluateThinkInEnglish.isPending}
            placeholder="Speak your English translation, or type it here."
            submitLabel="Check my English"
          />
        )}
      </div>
    </div>
  )
}
