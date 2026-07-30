import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as vocabularyService from '@/services/vocabulary'
import type { ListVocabularyParams } from '@/services/vocabulary'

const VOCAB_KEY = ['vocabulary'] as const

function invalidateAfterMutation(queryClient: ReturnType<typeof useQueryClient>) {
  void queryClient.invalidateQueries({ queryKey: VOCAB_KEY })
  void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
  void queryClient.invalidateQueries({ queryKey: ['progress'] })
}

export function useUserVocabulary(params?: ListVocabularyParams) {
  const query = useQuery({
    queryKey: [...VOCAB_KEY, params],
    queryFn: () => vocabularyService.fetchUserVocabulary(params),
  })
  return { entries: query.data?.results ?? [], ...query }
}

export function useDueVocabulary(limit = 20) {
  const { entries, ...rest } = useUserVocabulary()
  const due = entries.filter(vocabularyService.isDueForReview).slice(0, limit)
  return { entries: due, ...rest }
}

export function useWeakWords() {
  const query = useQuery({ queryKey: [...VOCAB_KEY, 'weak-words'], queryFn: vocabularyService.fetchWeakWords })
  return { entries: query.data?.results ?? [], ...query }
}

export function useVocabularyStats() {
  const { entries, isLoading } = useUserVocabulary()
  const byStatus = entries.reduce(
    (acc, entry) => {
      acc[entry.status] = (acc[entry.status] ?? 0) + 1
      return acc
    },
    {} as Partial<Record<string, number>>,
  )
  return {
    total: entries.length,
    byStatus,
    dueToday: entries.filter(vocabularyService.isDueForReview).length,
    isLoading,
  }
}

export function useAddWord() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: vocabularyService.addWord,
    onSuccess: () => invalidateAfterMutation(queryClient),
  })
}

export function useReviewWord() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, correct }: { id: string; correct: boolean }) =>
      vocabularyService.reviewWord(id, correct),
    onSuccess: () => invalidateAfterMutation(queryClient),
  })
}

export function useMarkMastered() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: vocabularyService.markMastered,
    onSuccess: () => invalidateAfterMutation(queryClient),
  })
}

export function useGenerateQuiz() {
  return useMutation({
    mutationFn: vocabularyService.generateQuiz,
  })
}
