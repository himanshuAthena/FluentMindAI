import { get, post, type Paginated } from '@/services/apiClient'
import type { StorySession } from '@/types'

export function fetchStories(pageSize = 20): Promise<Paginated<StorySession>> {
  return get<Paginated<StorySession>>('/story/', { params: { page_size: pageSize } })
}

export function startStory(): Promise<StorySession> {
  return post<StorySession>('/story/start/')
}

export function continueStory(storyId: string, message: string): Promise<StorySession> {
  return post<StorySession>(`/story/${storyId}/continue/`, { message })
}

export function fetchStory(storyId: string): Promise<StorySession> {
  return get<StorySession>(`/story/${storyId}/`)
}
