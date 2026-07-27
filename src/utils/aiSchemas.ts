import { z } from 'zod'

export const grammarMistakeSchema = z.object({
  original: z.string(),
  corrected: z.string(),
  explanation: z.string(),
})
export type GrammarMistake = z.infer<typeof grammarMistakeSchema>

export const vocabularySuggestionSchema = z.object({
  word: z.string(),
  meaning: z.string(),
  hindiMeaning: z.string(),
  example: z.string(),
})
export type VocabularySuggestion = z.infer<typeof vocabularySuggestionSchema>

export const speechEvaluationSchema = z.object({
  correctedText: z.string(),
  naturalVersion: z.string(),
  fluencyScore: z.number().min(0).max(100),
  confidenceScore: z.number().min(0).max(100),
  grammarMistakes: z.array(grammarMistakeSchema),
  vocabularySuggestions: z.array(vocabularySuggestionSchema),
  fillerWordsUsed: z.array(z.string()),
  pronunciationTips: z.array(z.string()),
  overallFeedback: z.string(),
})
export type SpeechEvaluation = z.infer<typeof speechEvaluationSchema>

export const thinkInEnglishEvaluationSchema = z.object({
  isCorrect: z.boolean(),
  correction: z.string(),
  naturalVersion: z.string(),
  nativeVersion: z.string(),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  vocabularySuggestions: z.array(vocabularySuggestionSchema),
})
export type ThinkInEnglishEvaluation = z.infer<typeof thinkInEnglishEvaluationSchema>

export const scoreBreakdownSchema = z.object({
  fluency: z.number().min(0).max(100),
  grammar: z.number().min(0).max(100),
  vocabulary: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  overall: z.number().min(0).max(100),
  feedback: z.string(),
})
export type ScoreBreakdown = z.infer<typeof scoreBreakdownSchema>

export const interviewScoreSchema = z.object({
  grammar: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  vocabulary: z.number().min(0).max(100),
  professionalism: z.number().min(0).max(100),
  overall: z.number().min(0).max(100),
  feedback: z.string(),
})
export type InterviewScore = z.infer<typeof interviewScoreSchema>

export const quizQuestionSchema = z.object({
  word: z.string(),
  prompt: z.string(),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().min(0).max(3),
})
export const quizQuestionListSchema = z.object({ questions: z.array(quizQuestionSchema) })
export type QuizQuestion = z.infer<typeof quizQuestionSchema>
