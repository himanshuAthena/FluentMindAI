import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { AlertTriangle, Database, Download, Trash2, Upload } from 'lucide-react'
import { toast } from 'sonner'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useAuthStore } from '@/store/useAuthStore'
import * as dataManagement from '@/services/dataManagement'

export function DataSection() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const logout = useAuthStore((s) => s.logout)
  const [resetOpen, setResetOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  const handleExport = async () => {
    const json = await dataManagement.exportAllData()
    dataManagement.downloadExport(json)
    toast.success('Backup downloaded')
  }

  const handleImportFile = async (file: File) => {
    setBusy(true)
    try {
      const text = await file.text()
      await dataManagement.importAllData(text)
      toast.success('Data imported — reloading…')
      setTimeout(() => window.location.reload(), 800)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not import that file.')
    } finally {
      setBusy(false)
    }
  }

  const handleReset = async () => {
    setBusy(true)
    await dataManagement.resetAllData()
    logout()
    setResetOpen(false)
    setBusy(false)
    navigate('/', { replace: true })
  }

  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-2">
        <Database className="size-4.5 text-primary" />
        <h2 className="font-semibold text-foreground">Your data</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Your account progress is stored securely on our server. This backs up what's still local
        to this browser — Story Builder, Interview Practice, and achievement badges.
      </p>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button variant="outline" className="flex-1 gap-2" onClick={() => void handleExport()}>
          <Download className="size-4" /> Export data
        </Button>
        <Button
          variant="outline"
          className="flex-1 gap-2"
          onClick={() => fileInputRef.current?.click()}
          disabled={busy}
        >
          <Upload className="size-4" /> Import data
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) void handleImportFile(file)
            e.target.value = ''
          }}
        />
      </div>

      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="mt-2 w-full gap-2 text-status-critical hover:text-status-critical"
          >
            <Trash2 className="size-4" /> Reset all data
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="size-4.5 text-status-critical" /> Reset all data?
            </DialogTitle>
            <DialogDescription>
              This permanently deletes your vocabulary, mistakes, conversations, progress,
              achievements, roleplays, and stories from this device, and logs you out. This cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setResetOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => void handleReset()} disabled={busy}>
              {busy ? 'Resetting…' : 'Yes, reset everything'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </GlassCard>
  )
}
