import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ApiEnvironment = 'local' | 'live'

const DEFAULT_LOCAL_API_BASE_URL = 'http://localhost:8000/api/v1'
const DEFAULT_LIVE_API_BASE_URL = 'https://fluentmindai-backend-1.onrender.com/api/v1'

export interface SettingsState {
  speechRate: number
  speechPitch: number
  speechVoiceURI: string | null
  speechLang: string
  autoSpeak: boolean
  apiEnvironment: ApiEnvironment
  localApiBaseUrl: string
  liveApiBaseUrl: string
  setSpeechRate: (rate: number) => void
  setSpeechPitch: (pitch: number) => void
  setSpeechVoiceURI: (voiceURI: string | null) => void
  setSpeechLang: (lang: string) => void
  setAutoSpeak: (autoSpeak: boolean) => void
  setApiEnvironment: (env: ApiEnvironment) => void
  setLocalApiBaseUrl: (url: string) => void
  setLiveApiBaseUrl: (url: string) => void
  resetSettings: () => void
}

const DEFAULTS = {
  speechRate: 1,
  speechPitch: 1,
  speechVoiceURI: null as string | null,
  speechLang: 'en-US',
  autoSpeak: true,
  // Local dev (`npm run dev`) defaults to the local backend; any deployed build
  // (Vercel, etc.) defaults to the live backend, since visitors' machines won't
  // have a backend running on localhost.
  apiEnvironment: (import.meta.env.PROD ? 'live' : 'local') as ApiEnvironment,
  localApiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? DEFAULT_LOCAL_API_BASE_URL,
  liveApiBaseUrl: DEFAULT_LIVE_API_BASE_URL,
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      setSpeechRate: (speechRate) => set({ speechRate }),
      setSpeechPitch: (speechPitch) => set({ speechPitch }),
      setSpeechVoiceURI: (speechVoiceURI) => set({ speechVoiceURI }),
      setSpeechLang: (speechLang) => set({ speechLang }),
      setAutoSpeak: (autoSpeak) => set({ autoSpeak }),
      setApiEnvironment: (apiEnvironment) => set({ apiEnvironment }),
      setLocalApiBaseUrl: (localApiBaseUrl) => set({ localApiBaseUrl }),
      setLiveApiBaseUrl: (liveApiBaseUrl) => set({ liveApiBaseUrl }),
      resetSettings: () => set(DEFAULTS),
    }),
    { name: 'fluentmind-settings' },
  ),
)
