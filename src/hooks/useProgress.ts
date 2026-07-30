import { useQuery } from '@tanstack/react-query'
import * as progressApi from '@/services/progressApi'

export function useDailyProgress(date?: string) {
  return useQuery({ queryKey: ['progress', 'daily', date], queryFn: () => progressApi.fetchDaily(date) })
}

export function useWeeklyProgress() {
  return useQuery({ queryKey: ['progress', 'weekly'], queryFn: progressApi.fetchWeekly })
}

export function useMonthlyProgress() {
  return useQuery({ queryKey: ['progress', 'monthly'], queryFn: progressApi.fetchMonthly })
}

export function useStreak() {
  return useQuery({ queryKey: ['progress', 'streak'], queryFn: progressApi.fetchStreak })
}
