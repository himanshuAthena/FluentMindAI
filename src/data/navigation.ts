import type { LucideIcon } from 'lucide-react'
import {
  Award,
  BookOpenText,
  Brain,
  Briefcase,
  Drama,
  LayoutDashboard,
  Library,
  Mic,
  NotebookPen,
  Settings,
  TrendingUp,
} from 'lucide-react'

export interface NavItem {
  path: string
  label: string
  icon: LucideIcon
  description: string
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      {
        path: '/app',
        label: 'Dashboard',
        icon: LayoutDashboard,
        description: 'Your daily snapshot',
      },
      {
        path: '/app/progress',
        label: 'Progress',
        icon: TrendingUp,
        description: 'Analytics & trends',
      },
      {
        path: '/app/achievements',
        label: 'Achievements',
        icon: Award,
        description: 'Badges & milestones',
      },
    ],
  },
  {
    label: 'Practice',
    items: [
      {
        path: '/app/coach',
        label: 'AI Speaking Coach',
        icon: Mic,
        description: 'Speak, get instant feedback',
      },
      {
        path: '/app/think-in-english',
        label: 'Think in English',
        icon: Brain,
        description: 'Stop translating from Hindi',
      },
      {
        path: '/app/roleplay',
        label: 'Roleplay',
        icon: Drama,
        description: 'Real-life conversations',
      },
      {
        path: '/app/interview',
        label: 'Interview Practice',
        icon: Briefcase,
        description: 'Ace your next interview',
      },
      {
        path: '/app/story-builder',
        label: 'Story Builder',
        icon: BookOpenText,
        description: 'Co-write with AI',
      },
    ],
  },
  {
    label: 'Learn',
    items: [
      {
        path: '/app/vocabulary',
        label: 'Vocabulary Lab',
        icon: Library,
        description: 'Spaced-repetition words',
      },
      {
        path: '/app/mistakes',
        label: 'Mistake Journal',
        icon: NotebookPen,
        description: 'Review & improve',
      },
    ],
  },
  {
    label: 'Account',
    items: [
      {
        path: '/app/settings',
        label: 'Settings',
        icon: Settings,
        description: 'Model, voice, theme',
      },
    ],
  },
]

export const allNavItems: NavItem[] = navGroups.flatMap((g) => g.items)
