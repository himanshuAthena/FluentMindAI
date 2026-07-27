import { useState } from 'react'
import { LogOut, Target, User } from 'lucide-react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { GlassCard } from '@/components/shared/GlassCard'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/useAuthStore'

export function AccountSection() {
  const user = useAuthStore((s) => s.user)
  const login = useAuthStore((s) => s.login)
  const updateGoal = useAuthStore((s) => s.updateGoal)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const [nameDraft, setNameDraft] = useState(user?.name ?? '')
  const [goalDraft, setGoalDraft] = useState(String(user?.goalMinutesPerDay ?? 10))

  const handleSaveName = () => {
    if (!nameDraft.trim() || !user) return
    login(nameDraft.trim(), user.avatarEmoji)
    toast.success('Name updated')
  }

  const handleSaveGoal = () => {
    const minutes = Number(goalDraft)
    if (!Number.isFinite(minutes) || minutes <= 0) return
    updateGoal(minutes)
    toast.success('Daily goal updated')
  }

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-2">
        <User className="size-4.5 text-primary" />
        <h2 className="font-semibold text-foreground">Account</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        This is a local demo profile — everything stays on your device.
      </p>

      <div className="mt-4 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Display name</Label>
          <div className="flex gap-2">
            <Input id="name" value={nameDraft} onChange={(e) => setNameDraft(e.target.value)} />
            <Button variant="outline" onClick={handleSaveName}>
              Save
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="goal" className="flex items-center gap-1.5">
            <Target className="size-3.5" /> Daily speaking goal (minutes)
          </Label>
          <div className="flex gap-2">
            <Input
              id="goal"
              type="number"
              min={1}
              value={goalDraft}
              onChange={(e) => setGoalDraft(e.target.value)}
            />
            <Button variant="outline" onClick={handleSaveGoal}>
              Save
            </Button>
          </div>
        </div>

        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full gap-2 text-status-critical hover:text-status-critical"
        >
          <LogOut className="size-4" /> Log out
        </Button>
      </div>
    </GlassCard>
  )
}
