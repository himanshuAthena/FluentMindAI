import type { LucideIcon } from 'lucide-react'

export interface DailyProgress {
  /** YYYY-MM-DD, primary key */
  date: string
  speakingMinutes: number
  wordsLearned: number
  mistakesMade: number
  sessionsCompleted: number
  confidenceScore: number
}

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
