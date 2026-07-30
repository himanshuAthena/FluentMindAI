import { get } from '@/services/apiClient'

export interface DashboardOverview {
  profile: {
    name: string
    english_level: string
    subscription_type: string
    daily_goal: number
    streak: number
    xp: number
  }
  today: {
    date: string
    minutes_practiced: number
    sessions_completed: number
    vocabulary_learned: number
    xp_earned: number
    goal_met: boolean
  }
  streak: {
    current_streak: number
    longest_streak: number
    daily_goal_minutes: number
    goal_met_today: boolean
  }
  vocabulary: { total_words: number; mastered: number; weak_words: number }
  speaking: {
    total_sessions: number
    total_duration_seconds: number
    average_overall_score: number
    average_grammar_score: number
    average_vocabulary_score: number
    average_confidence_score: number
    average_pronunciation_score: number
    average_fluency_score: number
    best_overall_score: number
    sessions_this_week: number
  }
  mistakes: {
    total: number
    unresolved: number
    most_common: { id: string; original_text: string; corrected_text: string; review_count: number }[]
  }
}

export function fetchOverview(): Promise<DashboardOverview> {
  return get<DashboardOverview>('/dashboard/')
}
