import { useEffect, useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Sparkles } from 'lucide-react'
import { MicButton } from '@/components/shared/MicButton'
import { GlassCard } from '@/components/shared/GlassCard'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'

interface SpeechInputCardProps {
  onSubmit: (transcript: string, elapsedSeconds: number) => void
  aiDisabled?: boolean
  isEvaluating?: boolean
  placeholder?: string
  submitLabel?: string
  submitIcon?: LucideIcon
  disabledHint?: string
}

/** Mic → live transcript → editable textarea → submit. Shared by any feature that turns speech into an AI request. */
export function SpeechInputCard({
  onSubmit,
  aiDisabled,
  isEvaluating,
  placeholder = 'Your speech will appear here — or just type to practice with.',
  submitLabel = 'Get AI feedback',
  submitIcon: SubmitIcon = Sparkles,
  disabledHint = 'Waiting for the AI to connect.',
}: SpeechInputCardProps) {
  const { isListening, transcript, interimTranscript, error, isSupported, start, stop } =
    useSpeechRecognition({ continuous: true })
  const [draft, setDraft] = useState('')
  const startedAtRef = useRef<number | null>(null)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const wasListeningRef = useRef(false)

  useEffect(() => {
    if (isListening) {
      wasListeningRef.current = true
      return
    }
    if (wasListeningRef.current) {
      wasListeningRef.current = false
      setDraft(transcript)
      if (startedAtRef.current) {
        setElapsedSeconds(Math.round((Date.now() - startedAtRef.current) / 1000))
      }
    }
  }, [isListening, transcript])

  const handleMicClick = () => {
    if (isListening) {
      stop()
    } else {
      setDraft('')
      startedAtRef.current = Date.now()
      start()
    }
  }

  const handleSubmit = () => {
    if (!draft.trim()) return
    onSubmit(draft.trim(), elapsedSeconds || 20)
  }

  return (
    <GlassCard className="flex flex-col items-center gap-5 p-8 text-center">
      {isSupported ? (
        <MicButton
          isListening={isListening}
          onClick={handleMicClick}
          size="lg"
          label={isListening ? 'Listening… tap to stop' : 'Tap to speak'}
        />
      ) : (
        <p className="max-w-sm text-sm text-muted-foreground">
          Speech recognition isn't supported in this browser. Try Chrome or Edge, or type below
          instead.
        </p>
      )}

      {error && <p className="text-xs text-status-critical">{error}</p>}

      <div className="w-full space-y-2 text-left">
        <Textarea
          value={isListening ? `${transcript} ${interimTranscript}`.trim() : draft}
          onChange={(e) => setDraft(e.target.value)}
          readOnly={isListening}
          placeholder={placeholder}
          className="min-h-24 resize-none"
        />
        {!isListening && (
          <>
            <Button
              onClick={handleSubmit}
              disabled={aiDisabled || isEvaluating || !draft.trim()}
              className="w-full gap-2"
            >
              <SubmitIcon className="size-4" />
              {isEvaluating ? 'Thinking…' : submitLabel}
            </Button>
            {aiDisabled && (
              <p className="text-center text-xs text-muted-foreground">{disabledHint}</p>
            )}
          </>
        )}
      </div>
    </GlassCard>
  )
}
