import { db } from './db'
import type { RoleplaySession } from '@/types'

export type SaveRoleplayInput = Omit<RoleplaySession, 'id' | 'createdAt'>

export async function saveSession(input: SaveRoleplayInput): Promise<number> {
  const id = await db.roleplays.add({ ...input, createdAt: new Date().toISOString() })
  return id as number
}

export function getSessions(personaId?: string): Promise<RoleplaySession[]> {
  if (personaId) {
    return db.roleplays.where('personaId').equals(personaId).reverse().sortBy('createdAt')
  }
  return db.roleplays.orderBy('createdAt').reverse().toArray()
}

export function getRecentSessions(limit = 5): Promise<RoleplaySession[]> {
  return db.roleplays.orderBy('createdAt').reverse().limit(limit).toArray()
}
