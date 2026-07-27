import { Loader2 } from 'lucide-react'

export function PageLoadingFallback() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-muted-foreground">
      <Loader2 className="size-6 animate-spin" />
      <p className="text-sm">Loading…</p>
    </div>
  )
}
