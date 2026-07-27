import { useState } from 'react'
import { Mic } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { CoachResults } from '@/features/coach/CoachResults'
import { CoachHistory } from '@/features/coach/CoachHistory'
import { useOllamaChat } from '@/hooks/useOllamaChat'
import { useOllamaStatus } from '@/hooks/useOllamaStatus'
import { useAiProviderMessages } from '@/hooks/useAiProviderMessages'
import { buildCoachEvaluationPrompt } from '@/utils/promptTemplates'
import { speechEvaluationSchema, type SpeechEvaluation } from '@/utils/aiSchemas'
import * as mistakesService from '@/services/mistakes'
import * as progressService from '@/services/progress'
import * as conversationsService from '@/services/conversations'
import { evaluateAchievements } from '@/services/achievements'

export default function CoachPage() {
  const { sendJson, isLoading } = useOllamaChat()
  const { status } = useOllamaStatus()
  const { connectHint, troubleshoot } = useAiProviderMessages()
  const [transcript, setTranscript] = useState('')
  const [result, setResult] = useState<SpeechEvaluation | null>(null)

  const handleSubmit = async (spokenText: string, elapsedSeconds: number) => {
    setTranscript(spokenText)
    try {
      const evaluation = await sendJson(
        speechEvaluationSchema,
        buildCoachEvaluationPrompt(spokenText),
      )
      setResult(evaluation)

      const minutes = Math.max(0.3, elapsedSeconds / 60)
      await progressService.addSpeakingMinutes(minutes)
      await progressService.incrementSessions()
      await progressService.recordConfidenceScore(evaluation.confidenceScore)
      if (evaluation.grammarMistakes.length > 0) {
        await progressService.incrementMistakes(evaluation.grammarMistakes.length)
        await mistakesService.addMistakes(
          evaluation.grammarMistakes.map((m) => ({
            type: 'grammar',
            original: m.original,
            corrected: m.corrected,
            explanation: m.explanation,
            sourceFeature: 'coach',
          })),
        )
      }
      await conversationsService.saveConversation({
        feature: 'coach',
        messages: [{ role: 'user', content: spokenText, timestamp: new Date().toISOString() }],
        metadata: {
          fluencyScore: evaluation.fluencyScore,
          confidenceScore: evaluation.confidenceScore,
        },
      })
      await evaluateAchievements()
      toast.success('Feedback ready!')
    } catch {
      toast.error(`Could not get feedback. ${troubleshoot}`)
    }
  }

  const handleReset = () => {
    setResult(null)
    setTranscript('')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Speaking Coach"
        description="Speak naturally. Get instant, specific feedback — not just a grade."
        icon={<Mic className="size-5" />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {result ? (
            <CoachResults transcript={transcript} result={result} onReset={handleReset} />
          ) : (
            <SpeechInputCard
              onSubmit={handleSubmit}
              aiDisabled={status === 'disconnected'}
              isEvaluating={isLoading}
              placeholder="Your speech will appear here — or just type a sentence to practice with."
              submitLabel="Get AI feedback"
              disabledHint={connectHint}
            />
          )}
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">Recent sessions</h2>
          <CoachHistory />
        </div>
      </div>
    </div>
  )
}
