import type { LucideIcon } from 'lucide-react'
import type { ConversationMessage } from './common'
import type { ScoreBreakdown } from '@/utils/aiSchemas'

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface RoleplayPersona {
  id: string
  name: string
  role: string
  icon: LucideIcon
  description: string
  systemPrompt: string
  openingLine: string
  difficulty: Difficulty
}

export interface RoleplaySession {
  id?: number
  personaId: string
  transcript: ConversationMessage[]
  score: ScoreBreakdown | null
  createdAt: string
}
