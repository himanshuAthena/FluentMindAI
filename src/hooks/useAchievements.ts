import { useLiveQuery } from 'dexie-react-hooks'
import { getAll } from '@/services/achievements'

export function useAchievements() {
  return useLiveQuery(() => getAll(), []) ?? []
}
