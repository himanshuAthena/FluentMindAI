import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as coachService from '@/services/coach'

function invalidateAfterAnalyze(queryClient: ReturnType<typeof useQueryClient>) {
  void queryClient.invalidateQueries({ queryKey: ['speaking'] })
  void queryClient.invalidateQueries({ queryKey: ['mistakes'] })
  void queryClient.invalidateQueries({ queryKey: ['progress'] })
  void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
}

export function useAnalyzeSpeaking() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ transcript, durationSeconds }: { transcript: string; durationSeconds: number }) =>
      coachService.analyzeSpeaking(transcript, durationSeconds),
    onSuccess: () => invalidateAfterAnalyze(queryClient),
  })
}

export function useSpeakingHistory(pageSize = 5) {
  const query = useQuery({
    queryKey: ['speaking', 'history', pageSize],
    queryFn: () => coachService.fetchSpeakingHistory(pageSize),
  })
  return { sessions: query.data?.results ?? [], ...query }
}

export function useSpeakingStatistics() {
  return useQuery({ queryKey: ['speaking', 'statistics'], queryFn: coachService.fetchSpeakingStatistics })
}
