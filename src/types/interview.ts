import type { LucideIcon } from 'lucide-react'

export interface InterviewTrack {
  id: string
  title: string
  icon: LucideIcon
  description: string
  systemPrompt: string
  sampleQuestions: string[]
}

export interface InterviewScoreResult {
  grammar: number
  confidence: number
  vocabulary: number
  professionalism: number
  overall: number
  feedback: string
}

export interface InterviewAnswer {
  question: string
  answer: string
  score: InterviewScoreResult | null
}

export interface InterviewSessionRecord {
  id: string
  track_id: string
  track_title: string
  questions_answered: Array<{
    question: string
    answer: string
    grammar: number
    confidence: number
    vocabulary: number
    professionalism: number
    overall: number
    feedback: string
  }>
  average_overall: number
  average_confidence: number
  created_at: string
}
