import { useEffect } from 'react'
import { useOllamaStatusStore } from '@/store/useOllamaStatusStore'
import { useSettingsStore } from '@/store/useSettingsStore'

const POLL_INTERVAL_MS = 20_000

/**
 * Read-only selector — safe to call from any number of components. Does not
 * start any polling itself; see useOllamaStatusPoller for the single driver.
 */
export function useOllamaStatus() {
  const status = useOllamaStatusStore((s) => s.status)
  const models = useOllamaStatusStore((s) => s.models)
  const refresh = useOllamaStatusStore((s) => s.refresh)
  return { status, models, refresh }
}

/** Call exactly once (from AppShell) to drive the shared polling loop. */
export function useOllamaStatusPoller() {
  const refresh = useOllamaStatusStore((s) => s.refresh)
  const aiProvider = useSettingsStore((s) => s.aiProvider)
  const ollamaBaseUrl = useSettingsStore((s) => s.ollamaBaseUrl)
  const geminiApiKey = useSettingsStore((s) => s.geminiApiKey)

  useEffect(() => {
    void refresh()
    const interval = setInterval(() => void refresh(), POLL_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [refresh, aiProvider, ollamaBaseUrl, geminiApiKey])
}
