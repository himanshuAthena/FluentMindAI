import type { z } from 'zod'
import type { ChatMessage, ConnectionStatus, OllamaModel } from '@/types'
import { extractJson } from '@/utils/json-parse-safe'

export const DEFAULT_OLLAMA_BASE_URL = 'http://localhost:11434'

export class OllamaError extends Error {
  readonly detail?: unknown

  constructor(message: string, detail?: unknown) {
    super(message)
    this.name = 'OllamaError'
    this.detail = detail
  }
}

interface RawOllamaModel {
  name: string
  size: number
  modified_at: string
  details?: { parameter_size?: string; family?: string }
}

export async function listModels(
  baseUrl: string = DEFAULT_OLLAMA_BASE_URL,
): Promise<OllamaModel[]> {
  const res = await fetch(`${baseUrl}/api/tags`)
  if (!res.ok) throw new OllamaError(`Failed to list models (${res.status})`)
  const data = (await res.json()) as { models?: RawOllamaModel[] }
  return (data.models ?? []).map((m) => ({
    name: m.name,
    size: m.size,
    parameterSize: m.details?.parameter_size ?? '',
    family: m.details?.family ?? '',
    modifiedAt: m.modified_at,
  }))
}

export async function checkConnection(
  baseUrl: string = DEFAULT_OLLAMA_BASE_URL,
  timeoutMs = 3000,
): Promise<ConnectionStatus> {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), timeoutMs)
    const res = await fetch(`${baseUrl}/api/tags`, { signal: controller.signal })
    clearTimeout(timeout)
    return res.ok ? 'connected' : 'disconnected'
  } catch {
    return 'disconnected'
  }
}

export interface ChatOptions {
  temperature?: number
  json?: boolean
  signal?: AbortSignal
}

export async function chat(
  messages: ChatMessage[],
  model: string,
  baseUrl: string = DEFAULT_OLLAMA_BASE_URL,
  options: ChatOptions = {},
): Promise<string> {
  const res = await fetch(`${baseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: options.signal,
    body: JSON.stringify({
      model,
      messages,
      stream: false,
      format: options.json ? 'json' : undefined,
      options: { temperature: options.temperature ?? 0.7 },
    }),
  })
  if (!res.ok) {
    throw new OllamaError(`Ollama request failed (${res.status}). Is the "${model}" model pulled?`)
  }
  const data = (await res.json()) as { message?: { content?: string } }
  return data.message?.content ?? ''
}

export async function* chatStream(
  messages: ChatMessage[],
  model: string,
  baseUrl: string = DEFAULT_OLLAMA_BASE_URL,
  options: ChatOptions = {},
): AsyncGenerator<string, void, unknown> {
  const res = await fetch(`${baseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: options.signal,
    body: JSON.stringify({
      model,
      messages,
      stream: true,
      options: { temperature: options.temperature ?? 0.7 },
    }),
  })
  if (!res.ok || !res.body) {
    throw new OllamaError(`Ollama request failed (${res.status}). Is the "${model}" model pulled?`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      if (!line.trim()) continue
      const parsed = JSON.parse(line) as { message?: { content?: string }; done?: boolean }
      if (parsed.message?.content) yield parsed.message.content
      if (parsed.done) return
    }
  }
}

/**
 * Requests strict JSON matching `schema`. Local models sometimes emit malformed
 * JSON on the first try, so this retries once with the bad output attached and
 * an explicit instruction to fix it, before giving up.
 */
export async function chatJson<T>(
  schema: z.ZodType<T>,
  messages: ChatMessage[],
  model: string,
  baseUrl: string = DEFAULT_OLLAMA_BASE_URL,
  options: ChatOptions = {},
): Promise<T> {
  const attempt = async (attemptMessages: ChatMessage[]): Promise<T> => {
    const raw = await chat(attemptMessages, model, baseUrl, { ...options, json: true })
    const parsed = extractJson(raw)
    return schema.parse(parsed)
  }

  try {
    return await attempt(messages)
  } catch (firstError) {
    try {
      const repairMessages: ChatMessage[] = [
        ...messages,
        {
          role: 'user',
          content:
            'Your previous response was not valid JSON matching the required schema. Reply again with ONLY valid JSON, no prose, no markdown fences.',
        },
      ]
      return await attempt(repairMessages)
    } catch (secondError) {
      throw new OllamaError('The AI model returned a response we could not parse. Try again.', {
        firstError,
        secondError,
      })
    }
  }
}
