import type { FeatureKey } from './common'

export type VocabStatus =
  'known' | 'learning' | 'practicing' | 'mastered' | 'forgotten' | 'needs_revision'

export interface VocabularyWord {
  id?: number
  word: string
  hindiMeaning: string
  englishMeaning: string
  exampleSentence: string
  status: VocabStatus
  timesUsed: number
  timesCorrect: number
  /** SM-2-lite ease factor, starts at 2.5 */
  easeFactor: number
  intervalDays: number
  lastReviewed: string | null
  nextReviewDate: string
  sourceFeature: FeatureKey | 'manual'
  tags: string[]
  createdAt: string
}
