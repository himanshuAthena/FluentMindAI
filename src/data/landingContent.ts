import type { LucideIcon } from 'lucide-react'
import {
  Award,
  BookOpenText,
  Brain,
  Briefcase,
  Drama,
  Library,
  Mic,
  NotebookPen,
  Target,
  TrendingUp,
} from 'lucide-react'

export interface LandingFeature {
  icon: LucideIcon
  title: string
  description: string
}

export const landingFeatures: LandingFeature[] = [
  {
    icon: Mic,
    title: 'AI Speaking Coach',
    description:
      'Speak into your mic and get instant feedback on grammar, fluency, vocabulary, and confidence — no typing required.',
  },
  {
    icon: Library,
    title: 'Vocabulary Retrieval Engine',
    description:
      "Spaced repetition brings back the words you learned last week, right when you're about to forget them.",
  },
  {
    icon: Brain,
    title: 'Think in English',
    description:
      'Practice responding directly in English to everyday Hindi prompts — no more translating word-by-word in your head.',
  },
  {
    icon: Drama,
    title: 'Roleplay Scenarios',
    description:
      'Order coffee, handle an HR call, check in at a hotel — practice real conversations with an AI that stays in character.',
  },
  {
    icon: Briefcase,
    title: 'Interview Practice',
    description:
      'Mock interviews for tech, HR, government, and sales roles, scored on grammar, confidence, and professionalism.',
  },
  {
    icon: BookOpenText,
    title: 'Story Builder',
    description:
      'Co-write an endless story with AI, one turn at a time — a fun way to practice reading and thinking in English.',
  },
  {
    icon: NotebookPen,
    title: 'Mistake Journal',
    description:
      'Every mistake you make is saved automatically and grouped by type, so you always know what to review.',
  },
  {
    icon: TrendingUp,
    title: 'Progress Analytics',
    description:
      'Speaking minutes, vocabulary growth, streaks, and confidence — all visualized so you can see yourself improve.',
  },
  {
    icon: Target,
    title: 'Daily Challenges',
    description:
      'A new 2-minute speaking challenge every day keeps the habit alive — describe an image, debate, or tell a story.',
  },
  {
    icon: Award,
    title: 'Achievements',
    description:
      'Unlock badges as you build streaks, master words, and complete sessions — small wins that add up to fluency.',
  },
]

export interface Testimonial {
  name: string
  role: string
  quote: string
  avatarEmoji: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Ananya Sharma',
    role: 'Software Engineer, Pune',
    quote:
      'I stopped translating in my head somewhere around week three. The Think in English drills actually rewired how I form sentences.',
    avatarEmoji: '👩‍💻',
  },
  {
    name: 'Rohit Verma',
    role: 'MBA Student, Delhi',
    quote:
      'The interview practice feature alone was worth it — I walked into my placement interviews far more confident.',
    avatarEmoji: '🧑‍🎓',
  },
  {
    name: 'Fatima Khan',
    role: 'Customer Support Lead, Lucknow',
    quote:
      'My mistake journal showed me I kept messing up the same three grammar patterns. Once I saw it in writing, I fixed it fast.',
    avatarEmoji: '👩‍💼',
  },
  {
    name: 'Karan Mehta',
    role: 'Final-year Student, Jaipur',
    quote:
      'Roleplaying the airport and hotel scenarios before my first trip abroad made me way less nervous.',
    avatarEmoji: '🧑',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    question: 'Is my data private?',
    answer:
      "Your account data (progress, vocabulary, mistakes, session history) is stored securely on FluentMind's servers so it syncs across devices. We never sell your data. All AI features run through our server — no API key ever touches your browser.",
  },
  {
    question: 'Do I need the internet to use FluentMind AI?',
    answer:
      'Yes — every AI feature (Speaking Coach, Think in English, Roleplay, Story Builder, Interview Practice, and vocabulary lookups/quizzes) runs through our server for fast, reliable AI feedback, so an internet connection is required.',
  },
  {
    question: 'Is it really free?',
    answer:
      "Yes. FluentMind AI has no subscriptions or hidden tiers for its core features. Creating an account and practicing daily costs nothing.",
  },
  {
    question: 'Will this work on mobile?',
    answer:
      'The interface is fully responsive. Speech recognition works best in Chrome or Edge; some mobile browsers have limited Web Speech API support.',
  },
]
