import type { FeatureKey } from './common'

/**
 * Legacy local-only shape. The `vocabulary` Dexie table is no longer written
 * to (vocabulary now lives on the backend) but is kept around so old
 * export/import backups via dataManagement.ts still type-check.
 */
export type LegacyVocabStatus =
  'known' | 'learning' | 'practicing' | 'mastered' | 'forgotten' | 'needs_revision'

export interface LegacyVocabularyWord {
  id?: number
  word: string
  hindiMeaning: string
  englishMeaning: string
  exampleSentence: string
  status: LegacyVocabStatus
  timesUsed: number
  timesCorrect: number
  easeFactor: number
  intervalDays: number
  lastReviewed: string | null
  nextReviewDate: string
  sourceFeature: FeatureKey | 'manual'
  tags: string[]
  createdAt: string
}

/** Backend-shaped vocabulary types (apps.vocabulary). */
export type VocabStatus = 'learning' | 'reviewing' | 'mastered'

export interface VocabularyWordDef {
  id: string
  word: string
  meaning: string
  hindi_meaning: string
  definition: string
  part_of_speech: string
  category: string
  example: string
  synonyms: string[]
  antonyms: string[]
  pronunciation: string
  level: string
  difficulty: string
  created_at: string
}

export interface VocabQuizQuestion {
  word: string
  prompt: string
  options: string[]
  correct_index: number
}

export interface UserVocabularyEntry {
  id: string
  vocabulary: VocabularyWordDef
  status: VocabStatus
  times_reviewed: number
  correct_count: number
  incorrect_count: number
  ease_factor: number
  interval_days: number
  last_reviewed_at: string | null
  next_review_at: string | null
  mastered_at: string | null
  is_weak: boolean
  created_at: string
}
