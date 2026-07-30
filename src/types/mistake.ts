import type { FeatureKey } from './common'

/**
 * Legacy local-only shape. The `mistakes` Dexie table is no longer written
 * to (mistakes are now auto-logged server-side) but is kept around so old
 * export/import backups via dataManagement.ts still type-check.
 */
export interface LegacyMistake {
  id?: number
  type: 'grammar' | 'vocabulary' | 'pronunciation' | 'confidence'
  original: string
  corrected: string
  explanation: string
  sourceFeature: FeatureKey
  createdAt: string
  reviewed: boolean
}

/** Backend-shaped mistake types (apps.mistakes). */
export type MistakeType = 'grammar' | 'vocabulary' | 'pronunciation' | 'expression' | 'other'
export type MistakeSeverity = 'low' | 'medium' | 'high'
export type MistakeSource = 'speaking' | 'roleplay' | 'think_in_english'

export interface Mistake {
  id: string
  original_text: string
  corrected_text: string
  mistake_type: MistakeType
  reason: string
  category: string
  severity: MistakeSeverity
  source: MistakeSource
  resolved: boolean
  resolved_at: string | null
  review_count: number
  created_at: string
}
