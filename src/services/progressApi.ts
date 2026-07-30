import { get } from '@/services/apiClient'
import type { DailyProgressEntry, ProgressWindow, StreakInfo } from '@/types'

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function fetchDaily(date?: string): Promise<DailyProgressEntry> {
  return get<DailyProgressEntry>('/progress/daily/', { params: { date } })
}

export function fetchWeekly(): Promise<ProgressWindow> {
  return get<ProgressWindow>('/progress/weekly/')
}

export function fetchMonthly(): Promise<ProgressWindow> {
  return get<ProgressWindow>('/progress/monthly/')
}

export function fetchStreak(): Promise<StreakInfo> {
  return get<StreakInfo>('/progress/streak/')
}

export interface ProgressChartPoint {
  date: string
  label: string
  minutes: number
  sessions: number
  vocabulary: number
  xp: number
}

export function toChartPoints(days: DailyProgressEntry[]): ProgressChartPoint[] {
  return days.map((d) => {
    const date = new Date(`${d.date}T00:00:00`)
    return {
      date: d.date,
      label: days.length <= 7 ? (WEEKDAY_LABELS[date.getDay()] ?? d.date) : d.date.slice(5),
      minutes: d.minutes_practiced,
      sessions: d.sessions_completed,
      vocabulary: d.vocabulary_learned,
      xp: d.xp_earned,
    }
  })
}

export function toHeatmapData(days: DailyProgressEntry[]): { date: string; count: number }[] {
  return days.map((d) => ({ date: d.date, count: d.sessions_completed }))
}

/**
 * Reconstructs a cumulative vocabulary-total series ending exactly at
 * `currentTotal` — the backend only exposes per-day increments
 * (`vocabulary_learned`), not a historical running total, so the starting
 * baseline is derived by subtracting the window's total increments from the
 * current count.
 */
export function toVocabularyGrowth(
  days: DailyProgressEntry[],
  currentTotal: number,
): { date: string; label: string; total: number }[] {
  const windowSum = days.reduce((sum, d) => sum + d.vocabulary_learned, 0)
  let running = currentTotal - windowSum
  return days.map((d) => {
    running += d.vocabulary_learned
    return { date: d.date, label: d.date.slice(5), total: running }
  })
}
