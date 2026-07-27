import { useLiveQuery } from 'dexie-react-hooks'
import * as mistakesService from '@/services/mistakes'
import type { MistakeType } from '@/types'

export function useAllMistakes() {
  return useLiveQuery(() => mistakesService.getAllMistakes(), []) ?? []
}

export function useMistakesByType(type: MistakeType) {
  return useLiveQuery(() => mistakesService.getMistakesByType(type), [type]) ?? []
}

export function useWeeklyMistakes() {
  return useLiveQuery(() => mistakesService.getWeeklyMistakes(), []) ?? []
}

export function useMistakeStats() {
  return (
    useLiveQuery(() => mistakesService.getMistakeStats(), []) ?? {
      total: 0,
      unreviewed: 0,
      byType: {},
    }
  )
}

export function useMistakesGrouped() {
  return (
    useLiveQuery(() => mistakesService.groupByType(), []) ?? {
      grammar: [],
      vocabulary: [],
      pronunciation: [],
      confidence: [],
    }
  )
}
