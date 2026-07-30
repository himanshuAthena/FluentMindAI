import { get, post, type Paginated } from '@/services/apiClient'
import type { InterviewAnswer, InterviewScoreResult, InterviewSessionRecord } from '@/types'

export function scoreAnswer(
  trackTitle: string,
  question: string,
  answer: string,
): Promise<InterviewScoreResult> {
  return post<InterviewScoreResult>('/interview/score-answer/', {
    track_title: trackTitle,
    question,
    answer,
  })
}

export function completeSession(
  trackId: string,
  trackTitle: string,
  answers: InterviewAnswer[],
): Promise<InterviewSessionRecord> {
  return post<InterviewSessionRecord>('/interview/complete/', {
    track_id: trackId,
    track_title: trackTitle,
    answers: answers.map((a) => ({
      question: a.question,
      answer: a.answer,
      grammar: a.score?.grammar ?? 0,
      confidence: a.score?.confidence ?? 0,
      vocabulary: a.score?.vocabulary ?? 0,
      professionalism: a.score?.professionalism ?? 0,
      overall: a.score?.overall ?? 0,
      feedback: a.score?.feedback ?? '',
    })),
  })
}

export function fetchHistory(pageSize = 1): Promise<Paginated<InterviewSessionRecord>> {
  return get<Paginated<InterviewSessionRecord>>('/interview/history/', {
    params: { page_size: pageSize },
  })
}
