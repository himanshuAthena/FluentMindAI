import { useCallback, useEffect, useState } from 'react'
import {
  cancelSpeech,
  getEnglishVoices,
  isSpeechSynthesisSupported,
  speak as speakText,
  type SpeakOptions,
} from '@/services/speechSynthesis'
import { useSettingsStore } from '@/store/useSettingsStore'

export interface UseSpeechSynthesisResult {
  voices: SpeechSynthesisVoice[]
  isSpeaking: boolean
  isSupported: boolean
  speak: (text: string, overrides?: Partial<SpeakOptions>) => Promise<void>
  cancel: () => void
}

export function useSpeechSynthesis(): UseSpeechSynthesisResult {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [isSpeaking, setIsSpeaking] = useState(false)
  const isSupported = isSpeechSynthesisSupported()
  const { speechRate, speechPitch, speechVoiceURI, speechLang } = useSettingsStore()

  useEffect(() => {
    if (!isSupported) return
    const loadVoices = () => setVoices(getEnglishVoices())
    loadVoices()
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices)
  }, [isSupported])

  const speak = useCallback(
    async (text: string, overrides: Partial<SpeakOptions> = {}) => {
      setIsSpeaking(true)
      try {
        await speakText(text, {
          rate: speechRate,
          pitch: speechPitch,
          voiceURI: speechVoiceURI,
          lang: speechLang,
          ...overrides,
        })
      } finally {
        setIsSpeaking(false)
      }
    },
    [speechRate, speechPitch, speechVoiceURI, speechLang],
  )

  const cancel = useCallback(() => {
    cancelSpeech()
    setIsSpeaking(false)
  }, [])

  return { voices, isSpeaking, isSupported, speak, cancel }
}
