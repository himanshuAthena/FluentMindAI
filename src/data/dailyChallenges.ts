import type { LucideIcon } from 'lucide-react'
import {
  Image,
  Lightbulb,
  MessageCircleQuestion,
  Mic2,
  ScrollText,
  Swords,
  Timer,
} from 'lucide-react'

export interface DailyChallenge {
  id: string
  icon: LucideIcon
  title: string
  prompt: string
  minutes: number
  linkTo: string
}

export const dailyChallenges: DailyChallenge[] = [
  {
    id: 'speak-2-min',
    icon: Timer,
    title: 'Speak for 2 minutes',
    prompt: 'Talk about your day so far, without stopping, for a full 2 minutes.',
    minutes: 2,
    linkTo: '/app/coach',
  },
  {
    id: 'describe-image',
    icon: Image,
    title: 'Describe a scene',
    prompt: 'Picture your favorite place. Describe it out loud in as much detail as you can.',
    minutes: 2,
    linkTo: '/app/coach',
  },
  {
    id: 'tell-story',
    icon: ScrollText,
    title: 'Tell a short story',
    prompt: 'Make up a short story about a person who finds an unexpected letter.',
    minutes: 3,
    linkTo: '/app/story-builder',
  },
  {
    id: 'explain-concept',
    icon: Lightbulb,
    title: 'Explain a concept',
    prompt: 'Explain how the internet works to someone who has never used it.',
    minutes: 3,
    linkTo: '/app/coach',
  },
  {
    id: 'mock-interview',
    icon: Mic2,
    title: 'Mini interview',
    prompt: '"Tell me about yourself." Answer like you are in a real interview.',
    minutes: 2,
    linkTo: '/app/interview',
  },
  {
    id: 'debate',
    icon: Swords,
    title: 'Take a side',
    prompt: 'Should students be allowed to use phones in class? Argue one side.',
    minutes: 3,
    linkTo: '/app/coach',
  },
  {
    id: 'opinion',
    icon: MessageCircleQuestion,
    title: 'Share an opinion',
    prompt: 'What is one habit that changed your life? Explain why.',
    minutes: 2,
    linkTo: '/app/coach',
  },
]

export function getTodaysChallenge(): DailyChallenge {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86_400_000,
  )
  const challenge = dailyChallenges[dayOfYear % dailyChallenges.length]
  return challenge ?? dailyChallenges[0]!
}
