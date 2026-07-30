import { get, post, type Paginated } from '@/services/apiClient'
import type { SpeakingSession, SpeakingStatistics } from '@/types'

export function analyzeSpeaking(transcript: string, durationSeconds: number): Promise<SpeakingSession> {
  return post<SpeakingSession>('/speaking/analyze/', {
    transcript,
    duration_seconds: Math.round(durationSeconds),
  })
}

export function fetchSpeakingHistory(pageSize = 5): Promise<Paginated<SpeakingSession>> {
  return get<Paginated<SpeakingSession>>('/speaking/history/', { params: { page_size: pageSize } })
}

export function fetchSpeakingStatistics(): Promise<SpeakingStatistics> {
  return get<SpeakingStatistics>('/speaking/statistics/')
}
