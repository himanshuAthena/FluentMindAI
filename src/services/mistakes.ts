import { db } from './db'
import type { FeatureKey, Mistake, MistakeType } from '@/types'
import { daysBetween, todayKey } from '@/utils/date'

export type AddMistakeInput = Omit<Mistake, 'id' | 'createdAt' | 'reviewed'>

export async function addMistake(input: AddMistakeInput): Promise<number> {
  const id = await db.mistakes.add({
    ...input,
    createdAt: new Date().toISOString(),
    reviewed: false,
  })
  return id as number
}

export async function addMistakes(inputs: AddMistakeInput[]): Promise<void> {
  if (inputs.length === 0) return
  await db.mistakes.bulkAdd(
    inputs.map((input) => ({
      ...input,
      createdAt: new Date().toISOString(),
      reviewed: false,
    })),
  )
}

export function getAllMistakes(): Promise<Mistake[]> {
  return db.mistakes.orderBy('createdAt').reverse().toArray()
}

export function getMistakesByType(type: MistakeType): Promise<Mistake[]> {
  return db.mistakes.where('type').equals(type).reverse().toArray()
}

export function getMistakesBySource(source: FeatureKey): Promise<Mistake[]> {
  return db.mistakes.where('sourceFeature').equals(source).toArray()
}

export async function getWeeklyMistakes(): Promise<Mistake[]> {
  const all = await getAllMistakes()
  const today = todayKey()
  return all.filter((m) => Math.abs(daysBetween(m.createdAt.slice(0, 10), today)) <= 7)
}

export function markReviewed(id: number): Promise<number> {
  return db.mistakes.update(id, { reviewed: true })
}

export async function groupByType(): Promise<Record<MistakeType, Mistake[]>> {
  const all = await getAllMistakes()
  const grouped: Record<MistakeType, Mistake[]> = {
    grammar: [],
    vocabulary: [],
    pronunciation: [],
    confidence: [],
  }
  for (const mistake of all) {
    grouped[mistake.type].push(mistake)
  }
  return grouped
}

export async function getMistakeStats() {
  const all = await getAllMistakes()
  const unreviewed = all.filter((m) => !m.reviewed).length
  const byType = all.reduce(
    (acc, m) => {
      acc[m.type] = (acc[m.type] ?? 0) + 1
      return acc
    },
    {} as Partial<Record<MistakeType, number>>,
  )
  return { total: all.length, unreviewed, byType }
}
