import { get, post, type Paginated } from '@/services/apiClient'
import type { Mistake, MistakeSeverity, MistakeType } from '@/types'

export interface ListMistakesParams {
  resolved?: boolean
  mistake_type?: MistakeType
  severity?: MistakeSeverity
}

export function fetchMistakes(params?: ListMistakesParams): Promise<Paginated<Mistake>> {
  return get<Paginated<Mistake>>('/mistakes/', { params: { ...params, page_size: 100 } })
}

export function resolveMistake(id: string): Promise<Mistake> {
  return post<Mistake>(`/mistakes/${id}/resolve/`)
}

export interface MistakeStatistics {
  total: number
  resolved: number
  unresolved: number
  by_type: Partial<Record<string, number>>
  most_common: { id: string; original_text: string; corrected_text: string; review_count: number }[]
}

export function fetchStatistics(): Promise<MistakeStatistics> {
  return get<MistakeStatistics>('/mistakes/statistics/')
}
