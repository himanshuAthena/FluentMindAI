import { get, post, type Paginated } from '@/services/apiClient'
import type { RoleplayConversation, RoleplayScenario } from '@/types'

export function fetchScenarios(): Promise<Paginated<RoleplayScenario>> {
  return get<Paginated<RoleplayScenario>>('/roleplay/scenarios/', { params: { page_size: 100 } })
}

export function startConversation(scenarioId: string): Promise<RoleplayConversation> {
  return post<RoleplayConversation>('/roleplay/start/', { scenario_id: scenarioId })
}

export function continueConversation(
  conversationId: string,
  message: string,
): Promise<RoleplayConversation> {
  return post<RoleplayConversation>(`/roleplay/${conversationId}/continue/`, { message })
}

export function endConversation(conversationId: string): Promise<RoleplayConversation> {
  return post<RoleplayConversation>(`/roleplay/${conversationId}/end/`)
}

export function fetchHistory(pageSize = 10): Promise<Paginated<RoleplayConversation>> {
  return get<Paginated<RoleplayConversation>>('/roleplay/history/', { params: { page_size: pageSize } })
}
