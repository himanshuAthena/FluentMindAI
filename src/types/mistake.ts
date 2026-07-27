import type { FeatureKey } from './common'

export type MistakeType = 'grammar' | 'vocabulary' | 'pronunciation' | 'confidence'

export interface Mistake {
  id?: number
  type: MistakeType
  original: string
  corrected: string
  explanation: string
  sourceFeature: FeatureKey
  createdAt: string
  reviewed: boolean
}
