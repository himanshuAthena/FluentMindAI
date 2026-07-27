import { useLiveQuery } from 'dexie-react-hooks'
import * as progressService from '@/services/progress'
import * as analyticsService from '@/services/analytics'

export function useTodayProgress() {
  return useLiveQuery(() => progressService.getToday(), [])
}

export function useProgressRange(days: number) {
  return useLiveQuery(() => progressService.getRange(days), [days]) ?? []
}

export function useCurrentStreak() {
  return useLiveQuery(() => progressService.getCurrentStreak(), []) ?? 0
}

export function useHeatmapData(days = 182) {
  return useLiveQuery(() => progressService.getHeatmapData(days), [days]) ?? []
}

export function useDailyChartData(days = 7) {
  return useLiveQuery(() => analyticsService.getDailyChartData(days), [days]) ?? []
}

export function useVocabularyGrowth(days = 30) {
  return useLiveQuery(() => analyticsService.getVocabularyGrowth(days), [days]) ?? []
}

export function useWeeklyTotals() {
  return useLiveQuery(() => analyticsService.getWeeklyTotals(), [])
}

export function useAllTimeTotals() {
  return useLiveQuery(() => analyticsService.getAllTimeTotals(), [])
}
