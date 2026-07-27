import { create } from 'zustand'
import { checkConnection, listModels } from '@/services/ollama'
import type { ConnectionStatus, OllamaModel } from '@/types'
import { useSettingsStore } from '@/store/useSettingsStore'

interface OllamaStatusState {
  status: ConnectionStatus
  models: OllamaModel[]
  refresh: () => Promise<void>
}

/**
 * Single shared source of truth for AI provider connectivity. Only one poller
 * should ever be running (started once from AppShell) — pages just read from
 * this store instead of each starting their own interval.
 *
 * Ollama needs an actual network probe (it's a local server that may or may not
 * be running). Gemini just needs a key present — pinging Google on a 20s
 * interval would burn free-tier rate limits for no benefit, so that path is
 * purely local/synchronous.
 */
export const useOllamaStatusStore = create<OllamaStatusState>()((set) => ({
  status: 'checking',
  models: [],
  refresh: async () => {
    const { aiProvider, ollamaBaseUrl, ollamaModel, setOllamaModel, geminiApiKey } =
      useSettingsStore.getState()

    if (aiProvider === 'gemini') {
      set({ status: geminiApiKey.trim() ? 'connected' : 'disconnected', models: [] })
      return
    }

    const nextStatus = await checkConnection(ollamaBaseUrl)
    set({ status: nextStatus })

    if (nextStatus !== 'connected') {
      set({ models: [] })
      return
    }

    try {
      const fetched = await listModels(ollamaBaseUrl)
      set({ models: fetched })
      if (!ollamaModel && fetched.length > 0 && fetched[0]) {
        setOllamaModel(fetched[0].name)
      }
    } catch {
      set({ models: [] })
    }
  },
}))
