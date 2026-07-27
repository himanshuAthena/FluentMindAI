import type { ConversationMessage, FeatureKey } from './common'

export interface ConversationRecord {
  id?: number
  feature: FeatureKey
  messages: ConversationMessage[]
  metadata?: Record<string, unknown>
  createdAt: string
}
