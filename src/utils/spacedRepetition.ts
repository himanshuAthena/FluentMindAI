import type { LegacyVocabStatus as VocabStatus, LegacyVocabularyWord as VocabularyWord } from '@/types'
import { addDays, toDateKey } from './date'

/** Recall quality on a 0-5 scale, SM-2 style. */
export type RecallQuality = 0 | 1 | 2 | 3 | 4 | 5

const MIN_EASE_FACTOR = 1.3
const DEFAULT_EASE_FACTOR = 2.5

export interface SpacedRepetitionUpdate {
  easeFactor: number
  intervalDays: number
  nextReviewDate: string
  lastReviewed: string
  status: VocabStatus
  timesUsed: number
  timesCorrect: number
}

/**
 * SM-2-lite: quality < 3 resets the interval to 1 day (word was forgotten);
 * quality >= 3 grows the interval by the ease factor, which itself adapts to
 * how hard each review felt.
 */
export function scheduleNextReview(
  word: Pick<VocabularyWord, 'easeFactor' | 'intervalDays' | 'timesUsed' | 'timesCorrect'>,
  quality: RecallQuality,
): SpacedRepetitionUpdate {
  const now = new Date()
  let { easeFactor, intervalDays } = word
  const wasCorrect = quality >= 3

  if (!wasCorrect) {
    intervalDays = 1
  } else if (intervalDays <= 0) {
    intervalDays = 1
  } else if (intervalDays === 1) {
    intervalDays = 6
  } else {
    intervalDays = Math.round(intervalDays * easeFactor)
  }

  easeFactor = Math.max(
    MIN_EASE_FACTOR,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
  )

  const timesUsed = word.timesUsed + 1
  const timesCorrect = word.timesCorrect + (wasCorrect ? 1 : 0)

  let status: VocabStatus
  if (!wasCorrect) {
    status = quality === 0 ? 'forgotten' : 'needs_revision'
  } else if (intervalDays >= 21) {
    status = 'mastered'
  } else if (intervalDays >= 6) {
    status = 'practicing'
  } else {
    status = 'learning'
  }

  return {
    easeFactor: Math.round(easeFactor * 100) / 100,
    intervalDays,
    nextReviewDate: toDateKey(addDays(now, intervalDays)),
    lastReviewed: now.toISOString(),
    status,
    timesUsed,
    timesCorrect,
  }
}

export function createNewWordScheduling(): Pick<
  VocabularyWord,
  | 'easeFactor'
  | 'intervalDays'
  | 'nextReviewDate'
  | 'lastReviewed'
  | 'status'
  | 'timesUsed'
  | 'timesCorrect'
> {
  return {
    easeFactor: DEFAULT_EASE_FACTOR,
    intervalDays: 0,
    nextReviewDate: toDateKey(new Date()),
    lastReviewed: null,
    status: 'learning',
    timesUsed: 0,
    timesCorrect: 0,
  }
}

export function isDueForReview(word: Pick<VocabularyWord, 'nextReviewDate'>): boolean {
  return word.nextReviewDate <= toDateKey(new Date())
}
