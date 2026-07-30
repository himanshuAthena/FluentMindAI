import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as thinkInEnglishService from '@/services/thinkInEnglish'

export function useEvaluateThinkInEnglish() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ hindiSentence, userAnswer }: { hindiSentence: string; userAnswer: string }) =>
      thinkInEnglishService.evaluate(hindiSentence, userAnswer),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['think-in-english'] })
      void queryClient.invalidateQueries({ queryKey: ['mistakes'] })
      void queryClient.invalidateQueries({ queryKey: ['progress'] })
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}

export function useThinkInEnglishHistory(pageSize = 5) {
  const query = useQuery({
    queryKey: ['think-in-english', 'history', pageSize],
    queryFn: () => thinkInEnglishService.fetchHistory(pageSize),
  })
  return { sessions: query.data?.results ?? [], ...query }
}
