import type { z } from 'zod'
import type { ChatMessage } from '@/types'
import { extractJson } from '@/utils/json-parse-safe'

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta'

export const DEFAULT_GEMINI_MODEL = 'gemini-flash-lite-latest'

/** Curated, verified-working model aliases — Google keeps these pointed at current models. */
export const GEMINI_MODEL_OPTIONS = [
  { value: 'gemini-flash-lite-latest', label: 'Flash Lite (fastest)' },
  { value: 'gemini-flash-latest', label: 'Flash (balanced)' },
  { value: 'gemini-pro-latest', label: 'Pro (highest quality)' },
]

export class GeminiError extends Error {
  readonly detail?: unknown

  constructor(message: string, detail?: unknown) {
    super(message)
    this.name = 'GeminiError'
    this.detail = detail
  }
}

interface GeminiPart {
  text: string
}

interface GeminiContent {
  role: 'user' | 'model'
  parts: GeminiPart[]
}

function toGeminiRequestParts(messages: ChatMessage[]): {
  systemInstruction?: { parts: GeminiPart[] }
  contents: GeminiContent[]
} {
  const systemText = messages
    .filter((m) => m.role === 'system')
    .map((m) => m.content)
    .join('\n\n')
  const contents: GeminiContent[] = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }))

  return {
    systemInstruction: systemText ? { parts: [{ text: systemText }] } : undefined,
    contents,
  }
}

export interface GeminiChatOptions {
  temperature?: number
  json?: boolean
  signal?: AbortSignal
}

interface GeminiResponse {
  candidates?: { content?: { parts?: { text?: string }[] } }[]
  error?: { message?: string }
}

export async function chat(
  messages: ChatMessage[],
  model: string,
  apiKey: string,
  options: GeminiChatOptions = {},
): Promise<string> {
  if (!apiKey.trim()) {
    throw new GeminiError('No Gemini API key set. Add one in Settings → AI Model.')
  }

  const { systemInstruction, contents } = toGeminiRequestParts(messages)

  const res = await fetch(`${GEMINI_BASE_URL}/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    signal: options.signal,
    body: JSON.stringify({
      systemInstruction,
      contents,
      generationConfig: {
        temperature: options.temperature ?? 0.7,
        responseMimeType: options.json ? 'application/json' : undefined,
      },
    }),
  })

  const data = (await res.json().catch(() => null)) as GeminiResponse | null

  if (!res.ok) {
    throw new GeminiError(data?.error?.message ?? `Gemini request failed (${res.status})`, data)
  }

  const parts = data?.candidates?.[0]?.content?.parts ?? []
  return parts.map((p) => p.text ?? '').join('')
}

export async function chatJson<T>(
  schema: z.ZodType<T>,
  messages: ChatMessage[],
  model: string,
  apiKey: string,
  options: GeminiChatOptions = {},
): Promise<T> {
  const attempt = async (attemptMessages: ChatMessage[]): Promise<T> => {
    const raw = await chat(attemptMessages, model, apiKey, { ...options, json: true })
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
      throw new GeminiError('The AI model returned a response we could not parse. Try again.', {
        firstError,
        secondError,
      })
    }
  }
}
