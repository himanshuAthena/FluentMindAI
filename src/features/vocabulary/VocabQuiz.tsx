import { useState } from 'react'
import { toast } from 'sonner'
import { Brain, CheckCircle2, RotateCcw } from 'lucide-react'
import type { UserVocabularyEntry, VocabQuizQuestion } from '@/types'
import { GlassCard } from '@/components/shared/GlassCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { useGenerateQuiz, useReviewWord } from '@/hooks/useVocabulary'
import { ApiError } from '@/services/apiClient'

interface VocabQuizProps {
  candidates: UserVocabularyEntry[]
}

type Phase = 'idle' | 'quiz' | 'result'

export function VocabQuiz({ candidates }: VocabQuizProps) {
  const generateQuiz = useGenerateQuiz()
  const reviewWord = useReviewWord()
  const [phase, setPhase] = useState<Phase>('idle')
  const [questions, setQuestions] = useState<VocabQuizQuestion[]>([])
  const [answers, setAnswers] = useState<Record<number, number>>({})

  const pool = candidates.slice(0, 5)

  const startQuiz = async () => {
    try {
      const result = await generateQuiz.mutateAsync(pool.map((w) => w.id))
      setQuestions(result.questions)
      setAnswers({})
      setPhase('quiz')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Could not generate a quiz right now.')
    }
  }

  const submitQuiz = async () => {
    await Promise.all(
      questions.map(async (q, i) => {
        const match = pool.find((w) => w.vocabulary.word.toLowerCase() === q.word.toLowerCase())
        if (!match) return
        const correct = answers[i] === q.correct_index
        await reviewWord.mutateAsync({ id: match.id, correct })
      }),
    )
    setPhase('result')
  }

  if (candidates.length < 2) {
    return (
      <EmptyState
        icon={Brain}
        title="Not enough words yet"
        description="Add at least 2 words to your vocabulary to unlock AI-generated quizzes."
      />
    )
  }

  if (phase === 'idle') {
    return (
      <GlassCard className="flex flex-col items-center gap-3 p-8 text-center">
        <Brain className="size-8 text-primary" />
        <p className="font-semibold text-foreground">Test yourself</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Get a quick AI-generated multiple-choice quiz from {pool.length} of your words.
        </p>
        <Button onClick={() => void startQuiz()} disabled={generateQuiz.isPending}>
          {generateQuiz.isPending ? 'Generating…' : 'Generate quiz'}
        </Button>
      </GlassCard>
    )
  }

  if (phase === 'result') {
    const score = questions.filter((q, i) => answers[i] === q.correct_index).length
    return (
      <GlassCard className="flex flex-col items-center gap-3 p-8 text-center">
        <p className="text-3xl font-semibold text-foreground">
          {score}/{questions.length}
        </p>
        <p className="text-sm text-muted-foreground">
          {score === questions.length
            ? 'Perfect score!'
            : 'Nice effort — review updated for these words.'}
        </p>
        <Button variant="outline" onClick={() => setPhase('idle')} className="gap-2">
          <RotateCcw className="size-4" /> New quiz
        </Button>
      </GlassCard>
    )
  }

  return (
    <div className="space-y-4">
      {questions.map((q, i) => (
        <GlassCard key={i} className="p-5">
          <p className="font-medium text-foreground">{q.prompt}</p>
          <RadioGroup
            value={answers[i]?.toString()}
            onValueChange={(v) => setAnswers((a) => ({ ...a, [i]: Number(v) }))}
            className="mt-3"
          >
            {q.options.map((option, optIndex) => (
              <div key={optIndex} className="flex items-center gap-2">
                <RadioGroupItem value={optIndex.toString()} id={`q${i}-o${optIndex}`} />
                <Label htmlFor={`q${i}-o${optIndex}`} className="font-normal">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </GlassCard>
      ))}
      <Button
        onClick={() => void submitQuiz()}
        disabled={Object.keys(answers).length < questions.length}
        className="w-full gap-2"
      >
        <CheckCircle2 className="size-4" /> Submit answers
      </Button>
    </div>
  )
}
