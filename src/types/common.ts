export type FeatureKey = 'coach' | 'think_in_english' | 'roleplay' | 'interview' | 'story_builder'

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface ConversationMessage extends ChatMessage {
  timestamp: string
}
