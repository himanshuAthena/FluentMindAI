export function getSpeechRecognitionCtor(): typeof window.SpeechRecognition | null {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null
}

export interface RecognizerOptions {
  lang?: string
  continuous?: boolean
  interimResults?: boolean
}

export function createSpeechRecognizer(options: RecognizerOptions = {}): SpeechRecognition | null {
  const Ctor = getSpeechRecognitionCtor()
  if (!Ctor) return null
  const recognizer = new Ctor()
  recognizer.lang = options.lang ?? 'en-US'
  recognizer.continuous = options.continuous ?? true
  recognizer.interimResults = options.interimResults ?? true
  recognizer.maxAlternatives = 1
  return recognizer
}
