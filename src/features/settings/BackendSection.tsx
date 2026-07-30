import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Cloud, HardDrive, Loader2, Server } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useSettingsStore, type ApiEnvironment } from '@/store/useSettingsStore'
import { useAuthStore } from '@/store/useAuthStore'
import { cn } from '@/lib/utils'

const ENV_OPTIONS: { value: ApiEnvironment; label: string; hint: string; icon: typeof HardDrive }[] = [
  { value: 'local', label: 'Local', hint: 'Backend running on your machine', icon: HardDrive },
  { value: 'live', label: 'Live', hint: 'Deployed backend on Render', icon: Cloud },
]

export function BackendSection() {
  const apiEnvironment = useSettingsStore((s) => s.apiEnvironment)
  const setApiEnvironment = useSettingsStore((s) => s.setApiEnvironment)
  const localApiBaseUrl = useSettingsStore((s) => s.localApiBaseUrl)
  const setLocalApiBaseUrl = useSettingsStore((s) => s.setLocalApiBaseUrl)
  const liveApiBaseUrl = useSettingsStore((s) => s.liveApiBaseUrl)
  const setLiveApiBaseUrl = useSettingsStore((s) => s.setLiveApiBaseUrl)
  const logout = useAuthStore((s) => s.logout)
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const [localDraft, setLocalDraft] = useState(localApiBaseUrl)
  const [liveDraft, setLiveDraft] = useState(liveApiBaseUrl)
  const [testing, setTesting] = useState(false)

  const activeUrl = apiEnvironment === 'live' ? liveApiBaseUrl : localApiBaseUrl

  const handleSwitch = (env: ApiEnvironment) => {
    if (env === apiEnvironment) return
    setApiEnvironment(env)
    logout()
    queryClient.clear()
    toast.info(`Switched to the ${env} backend — please log in again.`)
    navigate('/login', { replace: true })
  }

  const handleTestConnection = async () => {
    setTesting(true)
    try {
      await fetch(activeUrl)
      toast.success('Backend is reachable.')
    } catch {
      toast.error('Could not reach the backend. Is it running?')
    } finally {
      setTesting(false)
    }
  }

  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-2">
        <Server className="size-4.5 text-primary" />
        <h2 className="font-semibold text-foreground">Backend Connection</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Choose whether the app talks to your local backend (for development) or the deployed
        server (for everyday use, from anywhere). Switching logs you out — accounts live on
        separate databases per backend.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {ENV_OPTIONS.map((opt) => {
          const Icon = opt.icon
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleSwitch(opt.value)}
              className={cn(
                'rounded-lg border px-3 py-2.5 text-left transition-colors',
                apiEnvironment === opt.value
                  ? 'border-primary bg-primary/5'
                  : 'border-border/60 hover:bg-muted',
              )}
            >
              <p
                className={cn(
                  'flex items-center gap-1.5 text-sm font-medium',
                  apiEnvironment === opt.value ? 'text-primary' : 'text-foreground',
                )}
              >
                <Icon className="size-3.5" /> {opt.label}
              </p>
              <p className="text-xs text-muted-foreground">{opt.hint}</p>
            </button>
          )
        })}
      </div>

      <div className="mt-4 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="local-url">Local backend URL</Label>
          <Input
            id="local-url"
            value={localDraft}
            onChange={(e) => setLocalDraft(e.target.value)}
            onBlur={() => setLocalApiBaseUrl(localDraft.trim() || localApiBaseUrl)}
            placeholder="http://localhost:8000/api/v1"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="live-url">Live backend URL</Label>
          <Input
            id="live-url"
            value={liveDraft}
            onChange={(e) => setLiveDraft(e.target.value)}
            onBlur={() => setLiveApiBaseUrl(liveDraft.trim() || liveApiBaseUrl)}
            placeholder="https://your-app.onrender.com/api/v1"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => void handleTestConnection()}
          disabled={testing}
          className="w-full gap-2"
        >
          {testing ? <Loader2 className="size-4 animate-spin" /> : <Server className="size-4" />}
          Test connection
        </Button>
      </div>
    </GlassCard>
  )
}
