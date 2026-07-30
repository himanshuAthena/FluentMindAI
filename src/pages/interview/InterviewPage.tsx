import { useState } from 'react'
import { Briefcase } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { InterviewAnswerFeedback } from '@/features/interview/InterviewAnswerFeedback'
import { InterviewFinalResult } from '@/features/interview/InterviewFinalResult'
import { interviewTracks } from '@/data/interviewTracks'
import { useOllamaChat } from '@/hooks/useOllamaChat'
import { useOllamaStatus } from '@/hooks/useOllamaStatus'
import { useAiProviderMessages } from '@/hooks/useAiProviderMessages'
import { buildInterviewScoringPrompt } from '@/utils/promptTemplates'
import { interviewScoreSchema, type InterviewScore } from '@/utils/aiSchemas'
import type { InterviewAnswer, InterviewTrack } from '@/types'
import * as conversationsService from '@/services/conversations'
import * as progressService from '@/services/progress'
import { useEvaluateAchievements } from '@/hooks/useEvaluateAchievements'

export default function InterviewPage() {
  const { sendJson, isLoading } = useOllamaChat()
  const { status } = useOllamaStatus()
  const { connectHint, troubleshoot } = useAiProviderMessages()
  const evaluateAchievements = useEvaluateAchievements()
  const [track, setTrack] = useState<InterviewTrack | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<InterviewAnswer[]>([])
  const [pendingScore, setPendingScore] = useState<InterviewScore | null>(null)
  const [finished, setFinished] = useState(false)

  const startTrack = (t: InterviewTrack) => {
    setTrack(t)
    setQuestionIndex(0)
    setAnswers([])
    setPendingScore(null)
    setFinished(false)
  }

  const handleAnswer = async (answerText: string) => {
    if (!track) return
    const question = track.sampleQuestions[questionIndex]
    if (!question) return
    try {
      const score = await sendJson(
        interviewScoreSchema,
        buildInterviewScoringPrompt(track, question, answerText),
      )
      setAnswers((prev) => [...prev, { question, answer: answerText, score }])
      setPendingScore(score)
    } catch {
      toast.error(`Could not score this answer. ${troubleshoot}`)
    }
  }

  const handleNext = async () => {
    setPendingScore(null)
    const isLast = questionIndex + 1 >= (track?.sampleQuestions.length ?? 0)
    if (isLast) {
      setFinished(true)
      if (track) {
        const finalAnswers = answers
        await conversationsService.saveConversation({
          feature: 'interview',
          messages: finalAnswers.flatMap((a) => [
            {
              role: 'assistant' as const,
              content: a.question,
              timestamp: new Date().toISOString(),
            },
            { role: 'user' as const, content: a.answer, timestamp: new Date().toISOString() },
          ]),
          metadata: { trackId: track.id },
        })
        const avgConfidence = Math.round(
          finalAnswers.reduce((sum, a) => sum + (a.score?.confidence ?? 0), 0) /
            (finalAnswers.length || 1),
        )
        await progressService.addSpeakingMinutes(finalAnswers.length * 0.5)
        await progressService.incrementSessions()
        await progressService.recordConfidenceScore(avgConfidence)
        await evaluateAchievements()
      }
    } else {
      setQuestionIndex((i) => i + 1)
    }
  }

  const handleRestart = () => {
    setTrack(null)
    setQuestionIndex(0)
    setAnswers([])
    setPendingScore(null)
    setFinished(false)
  }

  if (!track) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Interview Practice"
          description="Mock interviews scored on grammar, confidence, vocabulary, and professionalism."
          icon={<Briefcase className="size-5" />}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interviewTracks.map((t) => (
            <button key={t.id} type="button" onClick={() => startTrack(t)} className="text-left">
              <GlassCard hoverLift className="flex h-full flex-col p-5">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <t.icon className="size-5" />
                </div>
                <h3 className="mt-3 font-semibold text-foreground">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
              </GlassCard>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (finished) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <PageHeader title={`${track.title} — Results`} icon={<Briefcase className="size-5" />} />
        <InterviewFinalResult
          trackTitle={track.title}
          answers={answers}
          onRestart={handleRestart}
        />
      </div>
    )
  }

  const question = track.sampleQuestions[questionIndex]

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title={track.title}
        description={`Question ${questionIndex + 1} of ${track.sampleQuestions.length}`}
        icon={<track.icon className="size-5" />}
      />

      <GlassCard className="p-6 text-center">
        <p className="text-lg font-medium text-foreground">{question}</p>
      </GlassCard>

      {pendingScore ? (
        <InterviewAnswerFeedback
          score={pendingScore}
          isLastQuestion={questionIndex + 1 >= track.sampleQuestions.length}
          onNext={() => void handleNext()}
        />
      ) : (
        <SpeechInputCard
          onSubmit={(text) => void handleAnswer(text)}
          aiDisabled={status === 'disconnected'}
          isEvaluating={isLoading}
          placeholder="Answer the question, or type your answer here."
          submitLabel="Submit answer"
          disabledHint={connectHint}
        />
      )}
    </div>
  )
}
