import { db } from './db'
import type { FeatureKey, VocabStatus, VocabularyWord } from '@/types'
import {
  createNewWordScheduling,
  scheduleNextReview,
  type RecallQuality,
} from '@/utils/spacedRepetition'
import { todayKey } from '@/utils/date'

export interface AddWordInput {
  word: string
  hindiMeaning: string
  englishMeaning: string
  exampleSentence: string
  sourceFeature: FeatureKey | 'manual'
  tags?: string[]
}

export async function addWord(input: AddWordInput): Promise<number> {
  const existing = await findByWord(input.word)
  if (existing?.id !== undefined) {
    return existing.id
  }

  const record: VocabularyWord = {
    word: input.word.trim(),
    hindiMeaning: input.hindiMeaning.trim(),
    englishMeaning: input.englishMeaning.trim(),
    exampleSentence: input.exampleSentence.trim(),
    sourceFeature: input.sourceFeature,
    tags: input.tags ?? [],
    createdAt: new Date().toISOString(),
    ...createNewWordScheduling(),
  }
  const id = await db.vocabulary.add(record)
  return id as number
}

export function findByWord(word: string): Promise<VocabularyWord | undefined> {
  return db.vocabulary.where('word').equalsIgnoreCase(word.trim()).first()
}

export function getAllWords(): Promise<VocabularyWord[]> {
  return db.vocabulary.orderBy('createdAt').reverse().toArray()
}

export function getWordsByStatus(status: VocabStatus): Promise<VocabularyWord[]> {
  return db.vocabulary.where('status').equals(status).toArray()
}

export async function getDueWords(limit = 20): Promise<VocabularyWord[]> {
  const today = todayKey()
  const due = await db.vocabulary.where('nextReviewDate').belowOrEqual(today).toArray()
  return due.slice(0, limit)
}

export async function reviewWord(id: number, quality: RecallQuality): Promise<void> {
  const word = await db.vocabulary.get(id)
  if (!word) return
  const update = scheduleNextReview(word, quality)
  await db.vocabulary.update(id, update as Partial<VocabularyWord>)
}

export function updateWord(id: number, changes: Partial<VocabularyWord>): Promise<number> {
  return db.vocabulary.update(id, changes)
}

export function deleteWord(id: number): Promise<void> {
  return db.vocabulary.delete(id)
}

/** Bumps usage count when the AI coach detects the word was actively used in speech. */
export async function recordUsage(word: string): Promise<void> {
  const existing = await findByWord(word)
  if (existing?.id === undefined) return
  await db.vocabulary.update(existing.id, { timesUsed: existing.timesUsed + 1 })
}

export async function getVocabularyStats() {
  const all = await getAllWords()
  const byStatus = all.reduce(
    (acc, w) => {
      acc[w.status] = (acc[w.status] ?? 0) + 1
      return acc
    },
    {} as Partial<Record<VocabStatus, number>>,
  )
  return {
    total: all.length,
    byStatus,
    dueToday: all.filter((w) => w.nextReviewDate <= todayKey()).length,
  }
}
