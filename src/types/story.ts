export interface StoryTurn {
  author: 'ai' | 'user'
  text: string
  timestamp: string
}

export interface StoryRecord {
  id?: number
  title: string
  turns: StoryTurn[]
  createdAt: string
  updatedAt: string
}
