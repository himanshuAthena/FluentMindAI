import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as storyService from '@/services/story'

const STORY_KEY = ['story'] as const

function invalidateAfterMutation(queryClient: ReturnType<typeof useQueryClient>) {
  void queryClient.invalidateQueries({ queryKey: STORY_KEY })
  void queryClient.invalidateQueries({ queryKey: ['progress'] })
  void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
}

export function useStories() {
  const query = useQuery({ queryKey: STORY_KEY, queryFn: () => storyService.fetchStories() })
  return { stories: query.data?.results ?? [], ...query }
}

export function useStartStory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: storyService.startStory,
    onSuccess: () => invalidateAfterMutation(queryClient),
  })
}

export function useContinueStory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ storyId, message }: { storyId: string; message: string }) =>
      storyService.continueStory(storyId, message),
    onSuccess: (story) => {
      queryClient.setQueryData([...STORY_KEY, story.id], story)
      void queryClient.invalidateQueries({ queryKey: STORY_KEY })
    },
  })
}

export function useStory(storyId: string | null) {
  return useQuery({
    queryKey: [...STORY_KEY, storyId],
    queryFn: () => storyService.fetchStory(storyId as string),
    enabled: storyId !== null,
  })
}
