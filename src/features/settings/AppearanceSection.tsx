import { useTheme } from 'next-themes'
import { Monitor, Moon, Palette, Sun } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const

export function AppearanceSection() {
  const { theme, setTheme } = useTheme()

  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-2">
        <Palette className="size-4.5 text-primary" />
        <h2 className="font-semibold text-foreground">Appearance</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Choose how FluentMind AI looks on your device.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {OPTIONS.map((opt) => (
          <Button
            key={opt.value}
            variant="outline"
            className={cn(
              'flex-col gap-1.5 py-4',
              theme === opt.value && 'border-primary bg-primary/5 text-primary',
            )}
            onClick={() => setTheme(opt.value)}
          >
            <opt.icon className="size-4" />
            {opt.label}
          </Button>
        ))}
      </div>
    </GlassCard>
  )
}
