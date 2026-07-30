import { db } from './db'
import type { LegacyDailyProgress } from '@/types'
import { addDays, lastNDateKeys, todayKey, toDateKey } from '@/utils/date'

function emptyDay(date: string): LegacyDailyProgress {
  return {
    date,
    speakingMinutes: 0,
    wordsLearned: 0,
    mistakesMade: 0,
    sessionsCompleted: 0,
    confidenceScore: 0,
  }
}

export async function getDay(date: string): Promise<LegacyDailyProgress> {
  const existing = await db.dailyProgress.get(date)
  return existing ?? emptyDay(date)
}

export function getToday(): Promise<LegacyDailyProgress> {
  return getDay(todayKey())
}

async function upsert(date: string, patch: Partial<Omit<LegacyDailyProgress, 'date'>>): Promise<void> {
  const current = await getDay(date)
  await db.dailyProgress.put({ ...current, ...patch })
}

export async function addSpeakingMinutes(minutes: number): Promise<void> {
  const current = await getToday()
  await upsert(current.date, { speakingMinutes: current.speakingMinutes + minutes })
}

export async function incrementSessions(count = 1): Promise<void> {
  const current = await getToday()
  await upsert(current.date, { sessionsCompleted: current.sessionsCompleted + count })
}

export async function incrementWordsLearned(count = 1): Promise<void> {
  const current = await getToday()
  await upsert(current.date, { wordsLearned: current.wordsLearned + count })
}

export async function incrementMistakes(count = 1): Promise<void> {
  const current = await getToday()
  await upsert(current.date, { mistakesMade: current.mistakesMade + count })
}

/** Confidence score is tracked as a rolling average of session scores for the day. */
export async function recordConfidenceScore(score: number): Promise<void> {
  const current = await getToday()
  const sessions = current.sessionsCompleted || 1
  const blended = (current.confidenceScore * (sessions - 1) + score) / sessions
  await upsert(current.date, { confidenceScore: Math.round(blended) })
}

export async function getRange(days: number): Promise<LegacyDailyProgress[]> {
  const keys = lastNDateKeys(days)
  const records = await db.dailyProgress.where('date').anyOf(keys).toArray()
  const byDate = new Map(records.map((r) => [r.date, r]))
  return keys.map((key) => byDate.get(key) ?? emptyDay(key))
}

export async function getCurrentStreak(): Promise<number> {
  let streak = 0
  let cursor = new Date()
  const todayRecord = await getDay(toDateKey(cursor))
  if (todayRecord.sessionsCompleted === 0) {
    cursor = addDays(cursor, -1)
  }
  for (let i = 0; i < 365; i++) {
    const record = await getDay(toDateKey(cursor))
    if (record.sessionsCompleted > 0) {
      streak += 1
      cursor = addDays(cursor, -1)
    } else {
      break
    }
  }
  return streak
}

export async function getHeatmapData(days = 182): Promise<{ date: string; count: number }[]> {
  const range = await getRange(days)
  return range.map((r) => ({ date: r.date, count: r.sessionsCompleted }))
}
