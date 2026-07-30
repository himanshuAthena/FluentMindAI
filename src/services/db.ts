import Dexie, { type EntityTable } from 'dexie'
import type {
  AchievementRecord,
  ConversationRecord,
  LegacyDailyProgress,
  LegacyMistake,
  LegacyRoleplaySession,
  LegacyStoryRecord,
  LegacyVocabularyWord,
} from '@/types'

class FluentMindDB extends Dexie {
  /** Orphaned — vocabulary now lives on the backend. Kept for old export/import compatibility. */
  vocabulary!: EntityTable<LegacyVocabularyWord, 'id'>
  /** Orphaned — mistakes are now auto-logged server-side. Kept for old export/import compatibility. */
  mistakes!: EntityTable<LegacyMistake, 'id'>
  conversations!: EntityTable<ConversationRecord, 'id'>
  /** Orphaned — progress now lives on the backend. Kept for old export/import compatibility. */
  dailyProgress!: EntityTable<LegacyDailyProgress, 'date'>
  achievements!: EntityTable<AchievementRecord, 'id'>
  /** Orphaned — roleplay conversations now live on the backend. Kept for old export/import compatibility. */
  roleplays!: EntityTable<LegacyRoleplaySession, 'id'>
  /** Orphaned — stories now live on the backend. Kept for old export/import compatibility. */
  stories!: EntityTable<LegacyStoryRecord, 'id'>

  constructor() {
    super('fluentmind-db')
    this.version(1).stores({
      vocabulary: '++id, word, status, nextReviewDate, sourceFeature, createdAt',
      mistakes: '++id, type, sourceFeature, reviewed, createdAt',
      conversations: '++id, feature, createdAt',
      dailyProgress: 'date',
      achievements: '++id, &key, unlockedAt',
      roleplays: '++id, personaId, createdAt',
      stories: '++id, createdAt, updatedAt',
    })
  }
}

export const db = new FluentMindDB()
