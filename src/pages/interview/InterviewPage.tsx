import { useState } from 'react'
import { Briefcase } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SpeechInputCard } from '@/components/shared/SpeechInputCard'
import { InterviewAnswerFeedback } from '@/features/interview/InterviewAnswerFeedback'
import { InterviewFinalResult } from '@/features/interview/InterviewFinalResult'
import { interviewTracks } from '@/data/interviewTracks'
import { useCompleteInterview, useScoreAnswer } from '@/hooks/useInterview'
import type { InterviewAnswer, InterviewScoreResult, InterviewTrack } from '@/types'
import { useEvaluateAchievements } from '@/hooks/useEvaluateAchievements'
import { ApiError } from '@/services/apiClient'

export default function InterviewPage() {
  const scoreAnswer = useScoreAnswer()
  const completeInterview = useCompleteInterview()
  const evaluateAchievements = useEvaluateAchievements()
  const [track, setTrack] = useState<InterviewTrack | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<InterviewAnswer[]>([])
  const [pendingScore, setPendingScore] = useState<InterviewScoreResult | null>(null)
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
      const score = await scoreAnswer.mutateAsync({ trackTitle: track.title, question, answer: answerText })
      setAnswers((prev) => [...prev, { question, answer: answerText, score }])
      setPendingScore(score)
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not score this answer. Please try again.')
    }
  }

  const handleNext = async () => {
    setPendingScore(null)
    const isLast = questionIndex + 1 >= (track?.sampleQuestions.length ?? 0)
    if (isLast) {
      setFinished(true)
      if (track) {
        try {
          await completeInterview.mutateAsync({ trackId: track.id, trackTitle: track.title, answers })
          await evaluateAchievements()
        } catch (err) {
          toast.error(
            err instanceof ApiError ? err.message : 'Could not save your interview results.',
          )
        }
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
          isEvaluating={scoreAnswer.isPending}
          placeholder="Answer the question, or type your answer here."
          submitLabel="Submit answer"
        />
      )}
    </div>
  )
}
