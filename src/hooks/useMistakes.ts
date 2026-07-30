import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as mistakesService from '@/services/mistakes'
import type { ListMistakesParams } from '@/services/mistakes'

const MISTAKES_KEY = ['mistakes'] as const

export function useAllMistakes(params?: ListMistakesParams) {
  const query = useQuery({
    queryKey: [...MISTAKES_KEY, params],
    queryFn: () => mistakesService.fetchMistakes(params),
  })
  return { mistakes: query.data?.results ?? [], ...query }
}

async function fetchWeeklyMistakes() {
  const { results } = await mistakesService.fetchMistakes()
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
  return results.filter((m) => new Date(m.created_at).getTime() >= weekAgo)
}

export function useWeeklyMistakes() {
  const query = useQuery({ queryKey: [...MISTAKES_KEY, 'weekly'], queryFn: fetchWeeklyMistakes })
  return { mistakes: query.data ?? [], ...query }
}

export function useMistakeStats() {
  return useQuery({ queryKey: [...MISTAKES_KEY, 'statistics'], queryFn: mistakesService.fetchStatistics })
}

export function useResolveMistake() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: mistakesService.resolveMistake,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: MISTAKES_KEY })
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}
