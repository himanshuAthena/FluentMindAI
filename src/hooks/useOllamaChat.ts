import { useCallback, useState } from 'react'
import type { z } from 'zod'
import * as ollamaService from '@/services/ollama'
import * as geminiService from '@/services/gemini'
import type { ChatMessage } from '@/types'
import { useSettingsStore } from '@/store/useSettingsStore'

export interface ChatOptions {
  temperature?: number
  signal?: AbortSignal
}

export interface UseOllamaChatResult {
  isLoading: boolean
  error: string | null
  model: string
  sendMessage: (messages: ChatMessage[], options?: ChatOptions) => Promise<string>
  sendJson: <T>(schema: z.ZodType<T>, messages: ChatMessage[], options?: ChatOptions) => Promise<T>
  streamMessage: (
    messages: ChatMessage[],
    onChunk: (chunk: string, full: string) => void,
    options?: ChatOptions,
  ) => Promise<string>
  clearError: () => void
}

/**
 * Thin stateful wrapper that dispatches to whichever AI provider is active in
 * Settings (Ollama or Gemini), resolving model/credentials automatically so
 * pages never need to know which backend is in use.
 */
export function useOllamaChat(): UseOllamaChatResult {
  const aiProvider = useSettingsStore((s) => s.aiProvider)
  const ollamaBaseUrl = useSettingsStore((s) => s.ollamaBaseUrl)
  const ollamaModel = useSettingsStore((s) => s.ollamaModel)
  const geminiApiKey = useSettingsStore((s) => s.geminiApiKey)
  const geminiModel = useSettingsStore((s) => s.geminiModel)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const activeModel = aiProvider === 'gemini' ? geminiModel : ollamaModel

  const withLoading = useCallback(async <T>(fn: () => Promise<T>): Promise<T> => {
    setIsLoading(true)
    setError(null)
    try {
      return await fn()
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong talking to the AI model.'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const sendMessage = useCallback(
    (messages: ChatMessage[], options?: ChatOptions) =>
      withLoading(() =>
        aiProvider === 'gemini'
          ? geminiService.chat(messages, geminiModel, geminiApiKey, options)
          : ollamaService.chat(messages, ollamaModel, ollamaBaseUrl, options),
      ),
    [aiProvider, ollamaModel, ollamaBaseUrl, geminiModel, geminiApiKey, withLoading],
  )

  const sendJson = useCallback(
    <T>(schema: z.ZodType<T>, messages: ChatMessage[], options?: ChatOptions) =>
      withLoading(() =>
        aiProvider === 'gemini'
          ? geminiService.chatJson(schema, messages, geminiModel, geminiApiKey, options)
          : ollamaService.chatJson(schema, messages, ollamaModel, ollamaBaseUrl, options),
      ),
    [aiProvider, ollamaModel, ollamaBaseUrl, geminiModel, geminiApiKey, withLoading],
  )

  const streamMessage = useCallback(
    (
      messages: ChatMessage[],
      onChunk: (chunk: string, full: string) => void,
      options?: ChatOptions,
    ) =>
      withLoading(async () => {
        if (aiProvider === 'gemini') {
          // Gemini path doesn't stream (unused by any page today) — fall back to a single response.
          const full = await geminiService.chat(messages, geminiModel, geminiApiKey, options)
          onChunk(full, full)
          return full
        }
        let full = ''
        for await (const chunk of ollamaService.chatStream(
          messages,
          ollamaModel,
          ollamaBaseUrl,
          options,
        )) {
          full += chunk
          onChunk(chunk, full)
        }
        return full
      }),
    [aiProvider, ollamaModel, ollamaBaseUrl, geminiModel, geminiApiKey, withLoading],
  )

  const clearError = useCallback(() => setError(null), [])

  return { isLoading, error, model: activeModel, sendMessage, sendJson, streamMessage, clearError }
}
