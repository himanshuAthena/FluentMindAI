/**
 * Legacy local-only shape. The `stories` Dexie table is no longer written to
 * (stories now live on the backend) but is kept around so old export/import
 * backups via dataManagement.ts still type-check.
 */
export interface LegacyStoryTurn {
  author: 'ai' | 'user'
  text: string
  timestamp: string
}

export interface LegacyStoryRecord {
  id?: number
  title: string
  turns: LegacyStoryTurn[]
  createdAt: string
  updatedAt: string
}

/** Backend-shaped story types (apps.story). */
export interface StoryTurn {
  role: 'user' | 'assistant'
  content: string
}

export interface StorySession {
  id: string
  title: string
  turns: StoryTurn[]
  turn_count: number
  created_at: string
  updated_at: string
}
