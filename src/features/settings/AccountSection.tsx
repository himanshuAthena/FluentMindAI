import { useState } from 'react'
import { LogOut, Target, User } from 'lucide-react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { GlassCard } from '@/components/shared/GlassCard'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/useAuthStore'
import * as authApi from '@/services/auth'
import { ApiError } from '@/services/apiClient'

export function AccountSection() {
  const user = useAuthStore((s) => s.user)
  const navigate = useNavigate()
  const [nameDraft, setNameDraft] = useState(user?.name ?? '')
  const [goalDraft, setGoalDraft] = useState(String(user?.daily_goal ?? 10))
  const [savingName, setSavingName] = useState(false)
  const [savingGoal, setSavingGoal] = useState(false)

  const handleSaveName = async () => {
    if (!nameDraft.trim()) return
    setSavingName(true)
    try {
      await authApi.updateProfile({ name: nameDraft.trim() })
      toast.success('Name updated')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Failed to update name')
    } finally {
      setSavingName(false)
    }
  }

  const handleSaveGoal = async () => {
    const minutes = Number(goalDraft)
    if (!Number.isFinite(minutes) || minutes <= 0) return
    setSavingGoal(true)
    try {
      await authApi.updateProfile({ daily_goal: minutes })
      toast.success('Daily goal updated')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Failed to update goal')
    } finally {
      setSavingGoal(false)
    }
  }

  const handleLogout = async () => {
    await authApi.logout()
    navigate('/', { replace: true })
  }

  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-2">
        <User className="size-4.5 text-primary" />
        <h2 className="font-semibold text-foreground">Account</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{user?.email}</p>

      <div className="mt-4 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Display name</Label>
          <div className="flex gap-2">
            <Input id="name" value={nameDraft} onChange={(e) => setNameDraft(e.target.value)} />
            <Button variant="outline" onClick={handleSaveName} disabled={savingName}>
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
            <Button variant="outline" onClick={handleSaveGoal} disabled={savingGoal}>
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
