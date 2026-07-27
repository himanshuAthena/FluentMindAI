import { db } from './db'
import { achievementDefs } from '@/data/achievementDefs'
import type { AchievementDef, AchievementRecord } from '@/types'
import { getCurrentStreak, getRange } from './progress'
import { getVocabularyStats } from './vocabulary'
import { getMistakeStats } from './mistakes'

export type AchievementView = AchievementDef & AchievementRecord

export async function ensureSeeded(): Promise<void> {
  const existingKeys = new Set((await db.achievements.toArray()).map((a) => a.key))
  const missing = achievementDefs.filter((def) => !existingKeys.has(def.key))
  if (missing.length === 0) return
  await db.achievements.bulkAdd(
    missing.map((def) => ({ key: def.key, progress: 0, unlockedAt: null })),
  )
}

export async function getAll(): Promise<AchievementView[]> {
  await ensureSeeded()
  const records = await db.achievements.toArray()
  const byKey = new Map(records.map((r) => [r.key, r]))
  return achievementDefs.map((def) => {
    const record = byKey.get(def.key) ?? { key: def.key, progress: 0, unlockedAt: null }
    return { ...def, ...record }
  })
}

async function setProgress(key: string, current: number, target: number): Promise<void> {
  const record = await db.achievements.where('key').equals(key).first()
  const progress = Math.min(100, Math.round((current / target) * 100))
  const shouldUnlock = progress >= 100 && !record?.unlockedAt
  const unlockedAt = record?.unlockedAt ?? (shouldUnlock ? new Date().toISOString() : null)

  if (record?.id !== undefined) {
    await db.achievements.update(record.id, { progress, unlockedAt })
  } else {
    await db.achievements.add({ key, progress, unlockedAt })
  }
}

/** Recomputes progress for every achievement against current aggregate stats. Call after key user actions. */
export async function evaluateAchievements(): Promise<AchievementView[]> {
  await ensureSeeded()

  const [
    streak,
    vocabStats,
    mistakeStats,
    progressRange,
    roleplayCount,
    storyCount,
    interviewCount,
  ] = await Promise.all([
    getCurrentStreak(),
    getVocabularyStats(),
    getMistakeStats(),
    getRange(365),
    db.roleplays.count(),
    db.stories.count(),
    db.conversations.where('feature').equals('interview').count(),
  ])

  const totalSessions = progressRange.reduce((sum, d) => sum + d.sessionsCompleted, 0)
  const totalMinutes = progressRange.reduce((sum, d) => sum + d.speakingMinutes, 0)
  const reviewedMistakes = mistakeStats.total - mistakeStats.unreviewed
  const bestConfidence = Math.max(0, ...progressRange.map((d) => d.confidenceScore))
  const masteredWords = vocabStats.byStatus.mastered ?? 0

  await Promise.all([
    setProgress('first_session', totalSessions, 1),
    setProgress('streak_3', streak, 3),
    setProgress('streak_7', streak, 7),
    setProgress('streak_30', streak, 30),
    setProgress('words_25', vocabStats.total, 25),
    setProgress('words_100', vocabStats.total, 100),
    setProgress('words_mastered_25', masteredWords, 25),
    setProgress('speaking_60', totalMinutes, 60),
    setProgress('speaking_300', totalMinutes, 300),
    setProgress('roleplay_5', roleplayCount, 5),
    setProgress('interview_3', interviewCount, 3),
    setProgress('story_5', storyCount, 5),
    setProgress('mistakes_reviewed_20', reviewedMistakes, 20),
    setProgress('confidence_80', bestConfidence, 80),
  ])

  return getAll()
}

export async function getUnlockedCount(): Promise<number> {
  const all = await getAll()
  return all.filter((a) => a.unlockedAt).length
}
