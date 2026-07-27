import { db } from './db'
import type { ConversationRecord, FeatureKey } from '@/types'

export type AddConversationInput = Omit<ConversationRecord, 'id' | 'createdAt'>

export async function saveConversation(input: AddConversationInput): Promise<number> {
  const id = await db.conversations.add({ ...input, createdAt: new Date().toISOString() })
  return id as number
}

export function getConversations(feature?: FeatureKey): Promise<ConversationRecord[]> {
  if (feature) {
    return db.conversations.where('feature').equals(feature).reverse().sortBy('createdAt')
  }
  return db.conversations.orderBy('createdAt').reverse().toArray()
}
