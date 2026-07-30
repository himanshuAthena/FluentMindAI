import type { VocabStatus } from '@/types'

export const vocabStatusStyles: Record<VocabStatus, string> = {
  learning: 'bg-primary/10 text-primary border-primary/20',
  reviewing:
    'bg-status-warning/10 text-amber-700 dark:text-status-warning border-status-warning/20',
  mastered: 'bg-status-good/15 text-success-text border-status-good/30',
}

export const vocabStatusLabels: Record<VocabStatus, string> = {
  learning: 'Learning',
  reviewing: 'Reviewing',
  mastered: 'Mastered',
}
