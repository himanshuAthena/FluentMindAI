import { useQueryClient } from '@tanstack/react-query'
import * as dashboardService from '@/services/dashboard'
import * as roleplayService from '@/services/roleplay'
import * as thinkInEnglishService from '@/services/thinkInEnglish'
import * as mistakesService from '@/services/mistakes'
import * as storyService from '@/services/story'
import * as interviewService from '@/services/interview'
import { evaluateAchievements, type AchievementInputs, type AchievementView } from '@/services/achievements'

/**
 * Assembles achievement inputs from backend data (via the shared React
 * Query cache, so it reuses whatever's already fetched instead of
 * duplicating requests), then applies them. Returns a stable callback so
 * callers can keep doing `await evaluateAchievements()` exactly like before.
 */
export function useEvaluateAchievements(): () => Promise<AchievementView[]> {
  const queryClient = useQueryClient()

  return async () => {
    const [dashboard, roleplayHistory, thinkHistory, mistakeStats, stories, interviewHistory] =
      await Promise.all([
        queryClient.fetchQuery({ queryKey: ['dashboard'], queryFn: dashboardService.fetchOverview }),
        roleplayService.fetchHistory(1),
        thinkInEnglishService.fetchHistory(1),
        mistakesService.fetchStatistics(),
        storyService.fetchStories(1),
        interviewService.fetchHistory(1),
      ])

    const inputs: AchievementInputs = {
      streak: dashboard.streak.current_streak,
      totalWords: dashboard.vocabulary.total_words,
      masteredWords: dashboard.vocabulary.mastered,
      totalSpeakingMinutes: Math.round(dashboard.speaking.total_duration_seconds / 60),
      totalSessions:
        dashboard.speaking.total_sessions + roleplayHistory.pagination.count + thinkHistory.pagination.count,
      roleplayCount: roleplayHistory.pagination.count,
      resolvedMistakes: mistakeStats.resolved,
      averageConfidence: dashboard.speaking.average_confidence_score,
      storyCount: stories.pagination.count,
      interviewCount: interviewHistory.pagination.count,
    }

    return evaluateAchievements(inputs)
  }
}
