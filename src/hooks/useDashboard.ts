import { useQuery } from '@tanstack/react-query'
import * as dashboardService from '@/services/dashboard'

export function useDashboardOverview() {
  return useQuery({ queryKey: ['dashboard'], queryFn: dashboardService.fetchOverview })
}
