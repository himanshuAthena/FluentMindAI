export type {
  GrammarMistake,
  VocabularySuggestion,
  SpeechEvaluation,
  ThinkInEnglishEvaluation,
  ScoreBreakdown,
  InterviewScore,
  QuizQuestion,
} from '@/utils/aiSchemas'

export interface OllamaModel {
  name: string
  size: number
  parameterSize: string
  family: string
  modifiedAt: string
}

export type ConnectionStatus = 'checking' | 'connected' | 'disconnected'

export type AIProvider = 'ollama' | 'gemini'
