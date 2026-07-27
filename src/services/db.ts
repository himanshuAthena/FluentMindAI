import Dexie, { type EntityTable } from 'dexie'
import type {
  AchievementRecord,
  ConversationRecord,
  DailyProgress,
  Mistake,
  RoleplaySession,
  StoryRecord,
  VocabularyWord,
} from '@/types'

class FluentMindDB extends Dexie {
  vocabulary!: EntityTable<VocabularyWord, 'id'>
  mistakes!: EntityTable<Mistake, 'id'>
  conversations!: EntityTable<ConversationRecord, 'id'>
  dailyProgress!: EntityTable<DailyProgress, 'date'>
  achievements!: EntityTable<AchievementRecord, 'id'>
  roleplays!: EntityTable<RoleplaySession, 'id'>
  stories!: EntityTable<StoryRecord, 'id'>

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
