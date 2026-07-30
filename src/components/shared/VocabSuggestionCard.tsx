import { useState } from 'react'
import { Check, Plus, Volume2 } from 'lucide-react'
import type { VocabularySuggestion } from '@/utils/aiSchemas'
import { Button } from '@/components/ui/button'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { useAddWord } from '@/hooks/useVocabulary'
import { ApiError } from '@/services/apiClient'
import { toast } from 'sonner'

interface VocabSuggestionCardProps {
  suggestion: VocabularySuggestion
}

export function VocabSuggestionCard({ suggestion }: VocabSuggestionCardProps) {
  const { speak } = useSpeechSynthesis()
  const addWord = useAddWord()
  const [added, setAdded] = useState(false)

  const handleAdd = async () => {
    try {
      await addWord.mutateAsync(suggestion.word)
      setAdded(true)
      toast.success(`"${suggestion.word}" added to your vocabulary`)
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setAdded(true)
        toast.info(`"${suggestion.word}" is already in your vocabulary`)
      } else {
        toast.error(err instanceof ApiError ? err.message : 'Could not add that word right now.')
      }
    }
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
          disabled={added || addWord.isPending}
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
