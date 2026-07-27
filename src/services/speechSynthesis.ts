export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function getVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSynthesisSupported()) return []
  return window.speechSynthesis.getVoices()
}

export function getEnglishVoices(): SpeechSynthesisVoice[] {
  return getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'))
}

export interface SpeakOptions {
  voiceURI?: string | null
  rate?: number
  pitch?: number
  lang?: string
  onBoundary?: (charIndex: number) => void
}

export function speak(text: string, options: SpeakOptions = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!isSpeechSynthesisSupported()) {
      reject(new Error('Speech synthesis is not supported in this browser.'))
      return
    }
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = options.rate ?? 1
    utterance.pitch = options.pitch ?? 1
    utterance.lang = options.lang ?? 'en-US'

    if (options.voiceURI) {
      const voice = getVoices().find((v) => v.voiceURI === options.voiceURI)
      if (voice) utterance.voice = voice
    }

    utterance.onend = () => resolve()
    utterance.onerror = (event) => reject(new Error(event.error))
    if (options.onBoundary) {
      utterance.onboundary = (event) => options.onBoundary?.(event.charIndex)
    }

    window.speechSynthesis.speak(utterance)
  })
}

export function cancelSpeech(): void {
  if (isSpeechSynthesisSupported()) window.speechSynthesis.cancel()
}

export function isSpeaking(): boolean {
  return isSpeechSynthesisSupported() && window.speechSynthesis.speaking
}
