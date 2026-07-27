import type { VocabularyWord } from '@/types'

export const vocabStatusStyles: Record<VocabularyWord['status'], string> = {
  known: 'bg-status-good/10 text-success-text border-status-good/20',
  learning: 'bg-primary/10 text-primary border-primary/20',
  practicing:
    'bg-status-warning/10 text-amber-700 dark:text-status-warning border-status-warning/20',
  mastered: 'bg-status-good/15 text-success-text border-status-good/30',
  forgotten: 'bg-status-critical/10 text-status-critical border-status-critical/20',
  needs_revision: 'bg-status-serious/10 text-status-serious border-status-serious/20',
}

export const vocabStatusLabels: Record<VocabularyWord['status'], string> = {
  known: 'Known',
  learning: 'Learning',
  practicing: 'Practicing',
  mastered: 'Mastered',
  forgotten: 'Forgotten',
  needs_revision: 'Needs revision',
}
