import { useState } from 'react'
import { Bot, Eye, EyeOff, RefreshCw } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { ConnectionStatusBadge } from '@/components/shared/ConnectionStatusBadge'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useSettingsStore } from '@/store/useSettingsStore'
import { useOllamaStatus } from '@/hooks/useOllamaStatus'
import { GEMINI_MODEL_OPTIONS } from '@/services/gemini'
import { cn } from '@/lib/utils'
import type { AIProvider } from '@/types'

const PROVIDER_OPTIONS: { value: AIProvider; label: string; hint: string }[] = [
  { value: 'gemini', label: 'Gemini', hint: 'Fast, needs an API key' },
  { value: 'ollama', label: 'Ollama', hint: 'Fully local, needs the app running' },
]

export function AIModelSection() {
  const aiProvider = useSettingsStore((s) => s.aiProvider)
  const setAiProvider = useSettingsStore((s) => s.setAiProvider)

  const ollamaBaseUrl = useSettingsStore((s) => s.ollamaBaseUrl)
  const setOllamaBaseUrl = useSettingsStore((s) => s.setOllamaBaseUrl)
  const ollamaModel = useSettingsStore((s) => s.ollamaModel)
  const setOllamaModel = useSettingsStore((s) => s.setOllamaModel)

  const geminiApiKey = useSettingsStore((s) => s.geminiApiKey)
  const setGeminiApiKey = useSettingsStore((s) => s.setGeminiApiKey)
  const geminiModel = useSettingsStore((s) => s.geminiModel)
  const setGeminiModel = useSettingsStore((s) => s.setGeminiModel)

  const { models, refresh } = useOllamaStatus()
  const [urlDraft, setUrlDraft] = useState(ollamaBaseUrl)
  const [keyDraft, setKeyDraft] = useState(geminiApiKey)
  const [showKey, setShowKey] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = async () => {
    setRefreshing(true)
    await refresh()
    setRefreshing(false)
  }

  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="size-4.5 text-primary" />
          <h2 className="font-semibold text-foreground">AI Model</h2>
        </div>
        <ConnectionStatusBadge />
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        This only powers Story Builder, Interview Practice, and the Vocabulary Quiz — Speaking
        Coach, Think in English, Roleplay, and vocabulary lookups now run through the FluentMind
        server and aren't affected by this setting. Choose between Google's Gemini API (fast,
        needs a free API key) or a fully local Ollama server (private, no key, but only as fast as
        your machine).
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {PROVIDER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setAiProvider(opt.value)}
            className={cn(
              'rounded-lg border px-3 py-2.5 text-left transition-colors',
              aiProvider === opt.value
                ? 'border-primary bg-primary/5'
                : 'border-border/60 hover:bg-muted',
            )}
          >
            <p
              className={cn(
                'text-sm font-medium',
                aiProvider === opt.value ? 'text-primary' : 'text-foreground',
              )}
            >
              {opt.label}
            </p>
            <p className="text-xs text-muted-foreground">{opt.hint}</p>
          </button>
        ))}
      </div>

      {aiProvider === 'gemini' ? (
        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="gemini-key">Gemini API key</Label>
            <div className="flex gap-2">
              <Input
                id="gemini-key"
                type={showKey ? 'text' : 'password'}
                value={keyDraft}
                onChange={(e) => setKeyDraft(e.target.value)}
                onBlur={() => setGeminiApiKey(keyDraft.trim())}
                placeholder="AIza…"
                autoComplete="off"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => setShowKey((s) => !s)}
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
              >
                {showKey ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Get a free key from{' '}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-foreground"
              >
                Google AI Studio
              </a>
              . Stored only on this device — it's sent directly from your browser to Google with
              every request, since there's no backend server here.
            </p>
          </div>

          <div className="space-y-2">
            <Label>Model</Label>
            <Select value={geminiModel} onValueChange={setGeminiModel}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {GEMINI_MODEL_OPTIONS.map((m) => (
                  <SelectItem key={m.value} value={m.value}>
                    {m.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ollama-url">Ollama server URL</Label>
            <div className="flex gap-2">
              <Input
                id="ollama-url"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                onBlur={() => setOllamaBaseUrl(urlDraft.trim() || ollamaBaseUrl)}
                placeholder="http://localhost:11434"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => void handleRefresh()}
                aria-label="Refresh connection"
              >
                <RefreshCw className={refreshing ? 'size-4 animate-spin' : 'size-4'} />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Active model</Label>
            {models.length > 0 ? (
              <Select value={ollamaModel} onValueChange={setOllamaModel}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Choose a model" />
                </SelectTrigger>
                <SelectContent>
                  {models.map((m) => (
                    <SelectItem key={m.name} value={m.name}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <p className="rounded-lg border border-dashed border-border/60 p-3 text-xs text-muted-foreground">
                No models found. Install Ollama, then run{' '}
                <code className="rounded bg-muted px-1">ollama pull llama3.2</code> and refresh.
              </p>
            )}
          </div>
        </div>
      )}
    </GlassCard>
  )
}
