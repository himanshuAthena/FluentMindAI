import type { LucideIcon } from 'lucide-react'
import type { InterviewScore } from '@/utils/aiSchemas'

export interface InterviewTrack {
  id: string
  title: string
  icon: LucideIcon
  description: string
  systemPrompt: string
  sampleQuestions: string[]
}

export interface InterviewAnswer {
  question: string
  answer: string
  score: InterviewScore | null
}
