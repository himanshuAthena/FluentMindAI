import { get, post, type Paginated } from '@/services/apiClient'
import type { ThinkInEnglishSession } from '@/types'

export function evaluate(hindiSentence: string, userAnswer: string): Promise<ThinkInEnglishSession> {
  return post<ThinkInEnglishSession>('/speaking/think-in-english/', {
    hindi_sentence: hindiSentence,
    user_answer: userAnswer,
  })
}

export function fetchHistory(pageSize = 5): Promise<Paginated<ThinkInEnglishSession>> {
  return get<Paginated<ThinkInEnglishSession>>('/speaking/think-in-english/history/', {
    params: { page_size: pageSize },
  })
}
