import { useState } from 'react'
import { Check, Plus, Volume2 } from 'lucide-react'
import type { VocabularySuggestion } from '@/utils/aiSchemas'
import { Button } from '@/components/ui/button'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import * as vocabularyService from '@/services/vocabulary'
import * as progressService from '@/services/progress'
import type { FeatureKey } from '@/types'
import { toast } from 'sonner'

interface VocabSuggestionCardProps {
  suggestion: VocabularySuggestion
  sourceFeature: FeatureKey
}

export function VocabSuggestionCard({ suggestion, sourceFeature }: VocabSuggestionCardProps) {
  const { speak } = useSpeechSynthesis()
  const [added, setAdded] = useState(false)

  const handleAdd = async () => {
    await vocabularyService.addWord({
      word: suggestion.word,
      hindiMeaning: suggestion.hindiMeaning,
      englishMeaning: suggestion.meaning,
      exampleSentence: suggestion.example,
      sourceFeature,
    })
    await progressService.incrementWordsLearned(1)
    setAdded(true)
    toast.success(`"${suggestion.word}" added to your vocabulary`)
  }

  return (
    <div className="rounded-lg border border-border/60 bg-muted/30 p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <p className="font-medium text-foreground">{suggestion.word}</p>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-6"
            aria-label={`Hear "${suggestion.word}"`}
            onClick={() => void speak(suggestion.word)}
          >
            <Volume2 className="size-3.5" />
          </Button>
        </div>
        <Button
          type="button"
          size="sm"
          variant={added ? 'secondary' : 'outline'}
          className="h-7 gap-1 px-2 text-xs"
          disabled={added}
          onClick={() => void handleAdd()}
        >
          {added ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
          {added ? 'Added' : 'Add'}
        </Button>
      </div>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {suggestion.meaning} · {suggestion.hindiMeaning}
      </p>
      <p className="mt-1.5 text-sm italic text-muted-foreground">"{suggestion.example}"</p>
    </div>
  )
}
