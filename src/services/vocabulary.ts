import { get, post, type Paginated } from '@/services/apiClient'
import type { UserVocabularyEntry, VocabQuizQuestion, VocabStatus, VocabularyWordDef } from '@/types'

export interface ListVocabularyParams {
  status?: VocabStatus
  category?: string
  level?: string
}

export function fetchUserVocabulary(
  params?: ListVocabularyParams,
): Promise<Paginated<UserVocabularyEntry>> {
  return get<Paginated<UserVocabularyEntry>>('/vocabulary/', {
    params: { ...params, page_size: 100 },
  })
}

export function fetchWeakWords(): Promise<Paginated<UserVocabularyEntry>> {
  return get<Paginated<UserVocabularyEntry>>('/vocabulary/weak-words/', {
    params: { page_size: 100 },
  })
}

export function searchWordBank(params: {
  q?: string
  category?: string
  level?: string
}): Promise<Paginated<VocabularyWordDef>> {
  return get<Paginated<VocabularyWordDef>>('/vocabulary/words/', { params })
}

export function addWord(word: string): Promise<UserVocabularyEntry> {
  return post<UserVocabularyEntry>('/vocabulary/add/', { word })
}

export function reviewWord(id: string, correct: boolean): Promise<UserVocabularyEntry> {
  return post<UserVocabularyEntry>('/vocabulary/review/', { id, correct })
}

export function markMastered(id: string): Promise<UserVocabularyEntry> {
  return post<UserVocabularyEntry>('/vocabulary/mark-mastered/', { id })
}

export function generateQuiz(userVocabularyIds: string[]): Promise<{ questions: VocabQuizQuestion[] }> {
  return post<{ questions: VocabQuizQuestion[] }>('/vocabulary/quiz/', {
    user_vocabulary_ids: userVocabularyIds,
  })
}

export function isDueForReview(entry: UserVocabularyEntry): boolean {
  if (!entry.next_review_at) return true
  return new Date(entry.next_review_at).getTime() <= Date.now()
}
