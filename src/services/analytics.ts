import { getRange } from './progress'
import { db } from './db'
import { lastNDateKeys } from '@/utils/date'

export interface DailyChartPoint {
  date: string
  label: string
  speakingMinutes: number
  wordsLearned: number
  mistakesMade: number
  confidenceScore: number
  sessionsCompleted: number
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export async function getDailyChartData(days = 7): Promise<DailyChartPoint[]> {
  const range = await getRange(days)
  return range.map((d) => {
    const date = new Date(`${d.date}T00:00:00`)
    return {
      date: d.date,
      label: days <= 7 ? (WEEKDAY_LABELS[date.getDay()] ?? d.date) : d.date.slice(5),
      speakingMinutes: d.speakingMinutes,
      wordsLearned: d.wordsLearned,
      mistakesMade: d.mistakesMade,
      confidenceScore: d.confidenceScore,
      sessionsCompleted: d.sessionsCompleted,
    }
  })
}

export async function getVocabularyGrowth(
  days = 30,
): Promise<{ date: string; label: string; total: number }[]> {
  const keys = lastNDateKeys(days)
  const words = await db.vocabulary.orderBy('createdAt').toArray()
  let cursor = 0
  let runningTotal = 0
  const result: { date: string; label: string; total: number }[] = []

  for (const key of keys) {
    while (cursor < words.length && words[cursor] && words[cursor]!.createdAt.slice(0, 10) <= key) {
      runningTotal += 1
      cursor += 1
    }
    result.push({ date: key, label: key.slice(5), total: runningTotal })
  }
  return result
}

export async function getWeeklyTotals() {
  const range = await getRange(7)
  return {
    speakingMinutes: range.reduce((sum, d) => sum + d.speakingMinutes, 0),
    wordsLearned: range.reduce((sum, d) => sum + d.wordsLearned, 0),
    mistakesMade: range.reduce((sum, d) => sum + d.mistakesMade, 0),
    sessionsCompleted: range.reduce((sum, d) => sum + d.sessionsCompleted, 0),
    avgConfidence: Math.round(
      range
        .filter((d) => d.confidenceScore > 0)
        .reduce((sum, d, _, arr) => sum + d.confidenceScore / arr.length, 0),
    ),
  }
}

export async function getAllTimeTotals() {
  const records = await db.dailyProgress.toArray()
  const withConfidence = records.filter((r) => r.confidenceScore > 0)
  return {
    speakingMinutes: records.reduce((sum, r) => sum + r.speakingMinutes, 0),
    sessionsCompleted: records.reduce((sum, r) => sum + r.sessionsCompleted, 0),
    mistakesMade: records.reduce((sum, r) => sum + r.mistakesMade, 0),
    bestConfidence: Math.max(0, ...records.map((r) => r.confidenceScore)),
    avgConfidence: withConfidence.length
      ? Math.round(
          withConfidence.reduce((sum, r) => sum + r.confidenceScore, 0) / withConfidence.length,
        )
      : 0,
    activeDays: records.filter((r) => r.sessionsCompleted > 0).length,
  }
}
