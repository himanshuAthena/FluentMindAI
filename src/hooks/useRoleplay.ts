import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as roleplayService from '@/services/roleplay'

function invalidateAfterMutation(queryClient: ReturnType<typeof useQueryClient>) {
  void queryClient.invalidateQueries({ queryKey: ['roleplay'] })
  void queryClient.invalidateQueries({ queryKey: ['progress'] })
  void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
}

export function useRoleplayScenarios() {
  const query = useQuery({ queryKey: ['roleplay', 'scenarios'], queryFn: roleplayService.fetchScenarios })
  return { scenarios: query.data?.results ?? [], ...query }
}

export function useStartRoleplay() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: roleplayService.startConversation,
    onSuccess: () => invalidateAfterMutation(queryClient),
  })
}

export function useContinueRoleplay() {
  return useMutation({
    mutationFn: ({ conversationId, message }: { conversationId: string; message: string }) =>
      roleplayService.continueConversation(conversationId, message),
  })
}

export function useEndRoleplay() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: roleplayService.endConversation,
    onSuccess: () => invalidateAfterMutation(queryClient),
  })
}
