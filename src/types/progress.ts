import type { LucideIcon } from 'lucide-react'

/**
 * Legacy local-only shape. The `dailyProgress` Dexie table is no longer
 * written to (progress now lives on the backend) but is kept around so old
 * export/import backups via dataManagement.ts still type-check.
 */
export interface LegacyDailyProgress {
  /** YYYY-MM-DD, primary key */
  date: string
  speakingMinutes: number
  wordsLearned: number
  mistakesMade: number
  sessionsCompleted: number
  confidenceScore: number
}

/** Backend-shaped progress types (apps.progress). */
export interface DailyProgressEntry {
  date: string
  minutes_practiced: number
  sessions_completed: number
  vocabulary_learned: number
  xp_earned: number
  goal_met: boolean
}

export interface ProgressWindowTotals {
  total_minutes: number
  total_sessions: number
  total_vocabulary: number
  total_xp: number
}

export interface ProgressWindow {
  start_date: string
  end_date: string
  totals: ProgressWindowTotals
  days: DailyProgressEntry[]
}

export interface StreakInfo {
  current_streak: number
  longest_streak: number
  daily_goal_minutes: number
  goal_met_today: boolean
}

/** Achievements stay entirely local — untouched by the backend migration. */
export type AchievementCategory = 'speaking' | 'vocabulary' | 'consistency' | 'milestone'

export interface AchievementDef {
  key: string
  title: string
  description: string
  icon: LucideIcon
  category: AchievementCategory
  target: number
}

export interface AchievementRecord {
  id?: number
  key: string
  progress: number
  unlockedAt: string | null
}
