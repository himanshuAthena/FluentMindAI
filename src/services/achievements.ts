import { db } from './db'
import { achievementDefs } from '@/data/achievementDefs'
import type { AchievementDef, AchievementRecord } from '@/types'

export type AchievementView = AchievementDef & AchievementRecord

export interface AchievementInputs {
  streak: number
  totalWords: number
  masteredWords: number
  totalSpeakingMinutes: number
  /** Speaking + roleplay + think-in-english session counts combined, for `first_session`. */
  totalSessions: number
  roleplayCount: number
  resolvedMistakes: number
  /** Approximation — the backend only exposes an average, not a per-session max. */
  averageConfidence: number
  /** Still local-only (Story Builder has no backend). */
  storyCount: number
  /** Still local-only (Interview Practice has no backend). */
  interviewCount: number
}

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

/**
 * Recomputes progress for every achievement against the given aggregate
 * stats. Inputs are assembled by `useEvaluateAchievements` from backend data
 * (vocabulary/speaking/roleplay/mistakes now live server-side) plus the two
 * still-local features (Story Builder, Interview Practice) — this function
 * itself no longer fetches anything, it just applies the numbers.
 */
export async function evaluateAchievements(inputs: AchievementInputs): Promise<AchievementView[]> {
  await ensureSeeded()

  await Promise.all([
    setProgress('first_session', inputs.totalSessions, 1),
    setProgress('streak_3', inputs.streak, 3),
    setProgress('streak_7', inputs.streak, 7),
    setProgress('streak_30', inputs.streak, 30),
    setProgress('words_25', inputs.totalWords, 25),
    setProgress('words_100', inputs.totalWords, 100),
    setProgress('words_mastered_25', inputs.masteredWords, 25),
    setProgress('speaking_60', inputs.totalSpeakingMinutes, 60),
    setProgress('speaking_300', inputs.totalSpeakingMinutes, 300),
    setProgress('roleplay_5', inputs.roleplayCount, 5),
    setProgress('interview_3', inputs.interviewCount, 3),
    setProgress('story_5', inputs.storyCount, 5),
    setProgress('mistakes_reviewed_20', inputs.resolvedMistakes, 20),
    setProgress('confidence_80', inputs.averageConfidence, 80),
  ])

  return getAll()
}

export async function getUnlockedCount(): Promise<number> {
  const all = await getAll()
  return all.filter((a) => a.unlockedAt).length
}
