import { CircleAlert, Loader2, Sparkles } from 'lucide-react'
import { useOllamaStatus } from '@/hooks/useOllamaStatus'
import { useSettingsStore } from '@/store/useSettingsStore'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

const STATUS_CONFIG = {
  checking: { label: 'Checking AI…', dot: 'bg-muted-foreground', icon: Loader2, spin: true },
  connected: { label: 'AI connected', dot: 'bg-status-good', icon: Sparkles, spin: false },
  disconnected: { label: 'AI offline', dot: 'bg-status-critical', icon: CircleAlert, spin: false },
} as const

export function ConnectionStatusBadge() {
  const { status, models } = useOllamaStatus()
  const aiProvider = useSettingsStore((s) => s.aiProvider)
  const config = STATUS_CONFIG[status]
  const Icon = config.icon
  const isGemini = aiProvider === 'gemini'

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">
          <span className={cn('size-1.5 rounded-full', config.dot)} />
          <Icon className={cn('size-3', config.spin && 'animate-spin')} />
          <span className="hidden sm:inline">
            {isGemini ? config.label.replace('AI', 'Gemini') : config.label.replace('AI', 'Ollama')}
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent className="max-w-64 text-center">
        {status === 'connected' ? (
          isGemini ? (
            <p>Using Google Gemini for AI features.</p>
          ) : (
            <p>
              {models.length} model{models.length === 1 ? '' : 's'} available from your local Ollama
              server.
            </p>
          )
        ) : status === 'disconnected' ? (
          isGemini ? (
            <p>
              Add a Gemini API key in <strong>Settings → AI Model</strong> to enable AI features.
            </p>
          ) : (
            <p>
              AI features need Ollama running locally. Start it with{' '}
              <code className="rounded bg-black/20 px-1">ollama serve</code>, then pull a model like{' '}
              <code className="rounded bg-black/20 px-1">ollama pull llama3.2</code>.
            </p>
          )
        ) : (
          <p>Checking AI connection…</p>
        )}
      </TooltipContent>
    </Tooltip>
  )
}
