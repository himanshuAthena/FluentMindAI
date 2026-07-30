import type { ConversationMessage } from './common'
import type { ScoreBreakdown } from '@/utils/aiSchemas'

/**
 * Legacy local-only shape. The `roleplays` Dexie table is no longer written
 * to (roleplay conversations now live on the backend) but is kept around so
 * old export/import backups via dataManagement.ts still type-check.
 */
export interface LegacyRoleplaySession {
  id?: number
  personaId: string
  transcript: ConversationMessage[]
  score: ScoreBreakdown | null
  createdAt: string
}

/** Backend-shaped roleplay types (apps.roleplay). */
export type RoleplayDifficulty = 'easy' | 'medium' | 'hard'

export interface RoleplayScenario {
  id: string
  name: string
  role: string
  learner_role: string
  description: string
  category: string
  difficulty: RoleplayDifficulty
  icon: string
}

export interface RoleplayMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface RoleplayConversation {
  id: string
  scenario: RoleplayScenario
  status: 'active' | 'completed'
  messages: RoleplayMessage[]
  turn_count: number
  ended_at: string | null
  fluency_score: number
  grammar_score: number
  vocabulary_score: number
  confidence_score: number
  overall_score: number
  feedback: string
  created_at: string
}
