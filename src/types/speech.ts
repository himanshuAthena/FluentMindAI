export interface VoiceOption {
  voiceURI: string
  name: string
  lang: string
}

export interface SpeechRecognitionHookState {
  isListening: boolean
  transcript: string
  interimTranscript: string
  error: string | null
  isSupported: boolean
}
