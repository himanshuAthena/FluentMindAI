import { db } from './db'
import type { StoryRecord, StoryTurn } from '@/types'

export async function createStory(title: string, openingTurn: StoryTurn): Promise<number> {
  const now = new Date().toISOString()
  const id = await db.stories.add({ title, turns: [openingTurn], createdAt: now, updatedAt: now })
  return id as number
}

export async function addTurn(id: number, turn: StoryTurn): Promise<void> {
  const story = await db.stories.get(id)
  if (!story) return
  await db.stories.update(id, {
    turns: [...story.turns, turn],
    updatedAt: new Date().toISOString(),
  } as Partial<StoryRecord>)
}

export function getStory(id: number): Promise<StoryRecord | undefined> {
  return db.stories.get(id)
}

export function getAllStories(): Promise<StoryRecord[]> {
  return db.stories.orderBy('updatedAt').reverse().toArray()
}

export function deleteStory(id: number): Promise<void> {
  return db.stories.delete(id)
}
