import { Award, Brain, Library, RefreshCcw } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatCard } from '@/components/shared/StatCard'
import { AddWordDialog } from '@/features/vocabulary/AddWordDialog'
import { FlashcardReviewer } from '@/features/vocabulary/FlashcardReviewer'
import { VocabStatusBoard } from '@/features/vocabulary/VocabStatusBoard'
import { VocabQuiz } from '@/features/vocabulary/VocabQuiz'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useDueVocabulary, useUserVocabulary, useVocabularyStats } from '@/hooks/useVocabulary'
import { useEvaluateAchievements } from '@/hooks/useEvaluateAchievements'

export default function VocabularyLabPage() {
  const { entries: allWords } = useUserVocabulary()
  const { entries: dueWords } = useDueVocabulary(20)
  const stats = useVocabularyStats()
  const evaluateAchievements = useEvaluateAchievements()
  const quizCandidates = allWords.filter((w) => w.status === 'learning' || w.status === 'reviewing')

  return (
    <div className="space-y-6">
      <PageHeader
        title="Vocabulary Lab"
        description="Spaced repetition brings words back right when you're about to forget them."
        icon={<Library className="size-5" />}
        actions={<AddWordDialog />}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={Library} label="Total words" value={stats.total} />
        <StatCard
          icon={RefreshCcw}
          label="Due for review"
          value={stats.dueToday}
          accentClassName="bg-status-warning/10 text-status-warning"
        />
        <StatCard
          icon={Award}
          label="Mastered"
          value={stats.byStatus.mastered ?? 0}
          accentClassName="bg-status-good/10 text-success-text"
        />
      </div>

      <Tabs defaultValue="review">
        <TabsList>
          <TabsTrigger value="review">Review ({dueWords.length})</TabsTrigger>
          <TabsTrigger value="all">All words</TabsTrigger>
          <TabsTrigger value="quiz">
            <Brain className="mr-1 size-3.5" /> Quiz
          </TabsTrigger>
        </TabsList>

        <TabsContent value="review" className="mt-4">
          <FlashcardReviewer words={dueWords} onComplete={() => void evaluateAchievements()} />
        </TabsContent>

        <TabsContent value="all" className="mt-4">
          <VocabStatusBoard words={allWords} />
        </TabsContent>

        <TabsContent value="quiz" className="mt-4">
          <VocabQuiz candidates={quizCandidates.length >= 2 ? quizCandidates : allWords} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
