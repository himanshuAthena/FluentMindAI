import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as interviewService from '@/services/interview'
import type { InterviewAnswer } from '@/types'

export function useScoreAnswer() {
  return useMutation({
    mutationFn: ({
      trackTitle,
      question,
      answer,
    }: {
      trackTitle: string
      question: string
      answer: string
    }) => interviewService.scoreAnswer(trackTitle, question, answer),
  })
}

export function useCompleteInterview() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      trackId,
      trackTitle,
      answers,
    }: {
      trackId: string
      trackTitle: string
      answers: InterviewAnswer[]
    }) => interviewService.completeSession(trackId, trackTitle, answers),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['interview'] })
      void queryClient.invalidateQueries({ queryKey: ['progress'] })
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}

export function useInterviewHistory(pageSize = 1) {
  return useQuery({
    queryKey: ['interview', 'history', pageSize],
    queryFn: () => interviewService.fetchHistory(pageSize),
  })
}
