import { useSettingsStore } from '@/store/useSettingsStore'

/** Provider-appropriate copy for the "AI isn't reachable" states, used across every AI feature page. */
export function useAiProviderMessages() {
  const isGemini = useSettingsStore((s) => s.aiProvider === 'gemini')

  return {
    isGemini,
    connectHint: isGemini
      ? 'Add a Gemini API key in Settings → AI Model to continue.'
      : 'Waiting for Ollama to connect — start it locally to continue.',
    troubleshoot: isGemini
      ? 'Check your Gemini API key in Settings → AI Model.'
      : 'Check that Ollama is running with a model pulled.',
  }
}
