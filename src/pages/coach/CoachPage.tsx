import { useState } from 'react'
import { Mic } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { CoachResults } from '@/features/coach/CoachResults'
import { CoachHistory } from '@/features/coach/CoachHistory'
import { useAnalyzeSpeaking } from '@/hooks/useCoach'
import type { SpeakingSession } from '@/types'
import { useEvaluateAchievements } from '@/hooks/useEvaluateAchievements'
import { ApiError } from '@/services/apiClient'

export default function CoachPage() {
  const analyzeSpeaking = useAnalyzeSpeaking()
  const evaluateAchievements = useEvaluateAchievements()
  const [result, setResult] = useState<SpeakingSession | null>(null)

  const handleSubmit = async (spokenText: string, elapsedSeconds: number) => {
    try {
      const session = await analyzeSpeaking.mutateAsync({
        transcript: spokenText,
        durationSeconds: elapsedSeconds,
      })
      setResult(session)
      await evaluateAchievements()
      toast.success('Feedback ready!')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not get feedback. Please try again.')
    }
  }

  const handleReset = () => setResult(null)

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
            <CoachResults session={result} onReset={handleReset} />
          ) : (
            <SpeechInputCard
              onSubmit={handleSubmit}
              isEvaluating={analyzeSpeaking.isPending}
              placeholder="Your speech will appear here — or just type a sentence to practice with."
              submitLabel="Get AI feedback"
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
