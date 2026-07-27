import { useLiveQuery } from 'dexie-react-hooks'
import * as vocabularyService from '@/services/vocabulary'

export function useAllVocabulary() {
  return useLiveQuery(() => vocabularyService.getAllWords(), []) ?? []
}

export function useDueVocabulary(limit = 20) {
  return useLiveQuery(() => vocabularyService.getDueWords(limit), [limit]) ?? []
}

export function useVocabularyByStatus(
  status: Parameters<typeof vocabularyService.getWordsByStatus>[0],
) {
  return useLiveQuery(() => vocabularyService.getWordsByStatus(status), [status]) ?? []
}

export function useVocabularyStats() {
  return (
    useLiveQuery(() => vocabularyService.getVocabularyStats(), []) ?? {
      total: 0,
      byStatus: {},
      dueToday: 0,
    }
  )
}
