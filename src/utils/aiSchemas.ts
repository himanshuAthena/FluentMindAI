import { z } from 'zod'

export const vocabularySuggestionSchema = z.object({
  word: z.string(),
  meaning: z.string(),
  hindiMeaning: z.string(),
  example: z.string(),
})
export type VocabularySuggestion = z.infer<typeof vocabularySuggestionSchema>

export const scoreBreakdownSchema = z.object({
  fluency: z.number().min(0).max(100),
  grammar: z.number().min(0).max(100),
  vocabulary: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  overall: z.number().min(0).max(100),
  feedback: z.string(),
})
export type ScoreBreakdown = z.infer<typeof scoreBreakdownSchema>
