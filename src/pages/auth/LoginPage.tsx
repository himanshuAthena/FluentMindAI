import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLocation, useNavigate } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/useAuthStore'

const AVATAR_OPTIONS = ['🙂', '🚀', '🌟', '🦁', '🌸', '🎯', '🔥', '🎓']

const loginSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Enter at least 2 characters')
    .max(30, 'Keep it under 30 characters'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()
  const location = useLocation()
  const [avatarEmoji, setAvatarEmoji] = useState(AVATAR_OPTIONS[0]!)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) })

  const onSubmit = handleSubmit((values) => {
    login(values.name.trim(), avatarEmoji)
    const from = (location.state as { from?: string } | null)?.from ?? '/app'
    navigate(from, { replace: true })
  })

  return (
    <GlassCard className="p-0">
      <CardHeader className="pb-2 text-center">
        <CardTitle className="text-xl">Welcome to FluentMind AI</CardTitle>
        <CardDescription>
          This is a local demo login — everything stays on your device. No password needed.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">What should we call you?</Label>
            <Input id="name" placeholder="e.g. Priya" autoFocus {...register('name')} />
            {errors.name && <p className="text-xs text-status-critical">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Pick an avatar</Label>
            <div className="flex flex-wrap gap-2">
              {AVATAR_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setAvatarEmoji(emoji)}
                  className={cn(
                    'flex size-10 items-center justify-center rounded-xl border text-lg transition-colors',
                    avatarEmoji === emoji
                      ? 'border-primary bg-primary/10'
                      : 'border-border/60 bg-muted/30 hover:bg-muted',
                  )}
                  aria-pressed={avatarEmoji === emoji}
                  aria-label={`Choose avatar ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
            Start learning <ArrowRight className="size-4" />
          </Button>
        </form>
      </CardContent>
    </GlassCard>
  )
}
