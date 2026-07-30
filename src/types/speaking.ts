export interface SpeakingGrammarMistake {
  original: string
  corrected: string
  explanation: string
}

export interface SpeakingVocabularySuggestion {
  word: string
  meaning: string
  hindi_meaning: string
  example: string
}

export interface SpeakingSession {
  id: string
  transcript: string
  corrected_transcript: string
  natural_version: string
  duration_seconds: number
  word_count: number
  grammar_score: number
  vocabulary_score: number
  confidence_score: number
  pronunciation_score: number
  fluency_score: number
  overall_score: number
  grammar_mistakes: SpeakingGrammarMistake[]
  vocabulary_suggestions: SpeakingVocabularySuggestion[]
  filler_words_used: string[]
  pronunciation_tips: string[]
  overall_feedback: string
  created_at: string
}

export interface SpeakingStatistics {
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

export interface ThinkInEnglishSession {
  id: string
  hindi_sentence: string
  user_answer: string
  is_correct: boolean
  correction: string
  natural_version: string
  native_version: string
  score: number
  difficulty: string
  vocabulary_suggestions: SpeakingVocabularySuggestion[]
  created_at: string
}
