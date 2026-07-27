import { Mic2, Volume2 } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { useSettingsStore } from '@/store/useSettingsStore'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'

const LANGUAGES = [
  { value: 'en-US', label: 'English (US)' },
  { value: 'en-GB', label: 'English (UK)' },
  { value: 'en-IN', label: 'English (India)' },
  { value: 'en-AU', label: 'English (Australia)' },
]

export function SpeechSection() {
  const { speechRate, speechPitch, speechVoiceURI, speechLang, autoSpeak } = useSettingsStore()
  const setSpeechRate = useSettingsStore((s) => s.setSpeechRate)
  const setSpeechPitch = useSettingsStore((s) => s.setSpeechPitch)
  const setSpeechVoiceURI = useSettingsStore((s) => s.setSpeechVoiceURI)
  const setSpeechLang = useSettingsStore((s) => s.setSpeechLang)
  const setAutoSpeak = useSettingsStore((s) => s.setAutoSpeak)
  const { voices, speak } = useSpeechSynthesis()

  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-2">
        <Mic2 className="size-4.5 text-primary" />
        <h2 className="font-semibold text-foreground">Speech</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Controls for speech recognition (listening) and speech synthesis (the AI speaking back to
        you).
      </p>

      <div className="mt-4 space-y-5">
        <div className="space-y-2">
          <Label>Recognition language</Label>
          <Select value={speechLang} onValueChange={setSpeechLang}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((l) => (
                <SelectItem key={l.value} value={l.value}>
                  {l.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {voices.length > 0 && (
          <div className="space-y-2">
            <Label>Voice</Label>
            <div className="flex gap-2">
              <Select value={speechVoiceURI ?? ''} onValueChange={setSpeechVoiceURI}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Default voice" />
                </SelectTrigger>
                <SelectContent>
                  {voices.map((v) => (
                    <SelectItem key={v.voiceURI} value={v.voiceURI}>
                      {v.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="icon"
                aria-label="Preview voice"
                onClick={() => void speak('Hello! This is how I sound.')}
              >
                <Volume2 className="size-4" />
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Speech speed</Label>
            <span className="text-xs text-muted-foreground">{speechRate.toFixed(1)}x</span>
          </div>
          <Slider
            value={[speechRate]}
            min={0.5}
            max={1.5}
            step={0.1}
            onValueChange={([v]) => v !== undefined && setSpeechRate(v)}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Pitch</Label>
            <span className="text-xs text-muted-foreground">{speechPitch.toFixed(1)}</span>
          </div>
          <Slider
            value={[speechPitch]}
            min={0.5}
            max={1.5}
            step={0.1}
            onValueChange={([v]) => v !== undefined && setSpeechPitch(v)}
          />
        </div>

        <div className="flex items-center justify-between rounded-lg border border-border/60 p-3">
          <div>
            <p className="text-sm font-medium text-foreground">Auto-speak AI replies</p>
            <p className="text-xs text-muted-foreground">
              Hear roleplay and story replies read aloud automatically.
            </p>
          </div>
          <Switch checked={autoSpeak} onCheckedChange={setAutoSpeak} />
        </div>
      </div>
    </GlassCard>
  )
}
