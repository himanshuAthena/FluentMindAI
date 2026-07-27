import { useCallback, useEffect, useRef, useState } from 'react'
import { createSpeechRecognizer, isSpeechRecognitionSupported } from '@/services/speechRecognition'

export interface UseSpeechRecognitionOptions {
  lang?: string
  continuous?: boolean
}

export interface UseSpeechRecognitionResult {
  isListening: boolean
  transcript: string
  interimTranscript: string
  error: string | null
  isSupported: boolean
  start: () => void
  stop: () => void
  reset: () => void
}

/** Wraps the browser SpeechRecognition API with React state and no external deps. */
export function useSpeechRecognition(
  options: UseSpeechRecognitionOptions = {},
): UseSpeechRecognitionResult {
  const { lang = 'en-US', continuous = true } = options
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const recognizerRef = useRef<SpeechRecognition | null>(null)
  const isSupported = isSpeechRecognitionSupported()

  const stop = useCallback(() => {
    recognizerRef.current?.stop()
  }, [])

  const start = useCallback(() => {
    if (!isSupported) {
      setError('Speech recognition is not supported in this browser. Try Chrome or Edge.')
      return
    }
    setError(null)
    setTranscript('')
    setInterimTranscript('')

    const recognizer = createSpeechRecognizer({ lang, continuous, interimResults: true })
    if (!recognizer) return
    recognizerRef.current = recognizer

    recognizer.onresult = (event: SpeechRecognitionEvent) => {
      let finalChunk = ''
      let interimChunk = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        if (!result) continue
        const text = result[0]?.transcript ?? ''
        if (result.isFinal) {
          finalChunk += text
        } else {
          interimChunk += text
        }
      }
      if (finalChunk) setTranscript((prev) => `${prev}${prev ? ' ' : ''}${finalChunk.trim()}`)
      setInterimTranscript(interimChunk)
    }

    recognizer.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error === 'no-speech' || event.error === 'aborted') return
      setError(event.error)
      setIsListening(false)
    }

    recognizer.onend = () => {
      setIsListening(false)
      setInterimTranscript('')
    }

    recognizer.start()
    setIsListening(true)
  }, [isSupported, lang, continuous])

  const reset = useCallback(() => {
    setTranscript('')
    setInterimTranscript('')
    setError(null)
  }, [])

  useEffect(() => {
    return () => {
      recognizerRef.current?.stop()
    }
  }, [])

  return { isListening, transcript, interimTranscript, error, isSupported, start, stop, reset }
}
