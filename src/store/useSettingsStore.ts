import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEFAULT_OLLAMA_BASE_URL } from '@/services/ollama'
import { DEFAULT_GEMINI_MODEL } from '@/services/gemini'
import type { AIProvider } from '@/types'

export interface SettingsState {
  aiProvider: AIProvider
  ollamaBaseUrl: string
  ollamaModel: string
  geminiApiKey: string
  geminiModel: string
  speechRate: number
  speechPitch: number
  speechVoiceURI: string | null
  speechLang: string
  autoSpeak: boolean
  setAiProvider: (provider: AIProvider) => void
  setOllamaBaseUrl: (url: string) => void
  setOllamaModel: (model: string) => void
  setGeminiApiKey: (key: string) => void
  setGeminiModel: (model: string) => void
  setSpeechRate: (rate: number) => void
  setSpeechPitch: (pitch: number) => void
  setSpeechVoiceURI: (voiceURI: string | null) => void
  setSpeechLang: (lang: string) => void
  setAutoSpeak: (autoSpeak: boolean) => void
  resetSettings: () => void
}

const DEFAULTS = {
  aiProvider: 'gemini' as AIProvider,
  ollamaBaseUrl: DEFAULT_OLLAMA_BASE_URL,
  ollamaModel: '',
  geminiApiKey: '',
  geminiModel: DEFAULT_GEMINI_MODEL,
  speechRate: 1,
  speechPitch: 1,
  speechVoiceURI: null as string | null,
  speechLang: 'en-US',
  autoSpeak: true,
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      setAiProvider: (aiProvider) => set({ aiProvider }),
      setOllamaBaseUrl: (ollamaBaseUrl) => set({ ollamaBaseUrl }),
      setOllamaModel: (ollamaModel) => set({ ollamaModel }),
      setGeminiApiKey: (geminiApiKey) => set({ geminiApiKey }),
      setGeminiModel: (geminiModel) => set({ geminiModel }),
      setSpeechRate: (speechRate) => set({ speechRate }),
      setSpeechPitch: (speechPitch) => set({ speechPitch }),
      setSpeechVoiceURI: (speechVoiceURI) => set({ speechVoiceURI }),
      setSpeechLang: (speechLang) => set({ speechLang }),
      setAutoSpeak: (autoSpeak) => set({ autoSpeak }),
      resetSettings: () => set(DEFAULTS),
    }),
    { name: 'fluentmind-settings' },
  ),
)
