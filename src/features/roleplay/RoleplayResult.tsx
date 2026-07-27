import { RotateCcw } from 'lucide-react'
import type { ScoreBreakdown } from '@/utils/aiSchemas'
import { GlassCard } from '@/components/shared/GlassCard'
import { ScoreRing } from '@/components/shared/ScoreRing'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface RoleplayResultProps {
  personaName: string
  score: ScoreBreakdown
  onRestart: () => void
}

export function RoleplayResult({ personaName, score, onRestart }: RoleplayResultProps) {
  return (
    <GlassCard className="p-6">
      <div className="text-center">
        <ScoreRing
          value={score.overall}
          label="Overall"
          size={120}
          strokeWidth={10}
          className="mx-auto"
        />
        <p className="mt-3 text-sm text-muted-foreground">Your conversation with {personaName}</p>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 text-center sm:grid-cols-3">
        <ScoreRing
          value={score.fluency}
          label="Fluency"
          size={72}
          strokeWidth={6}
          className="mx-auto"
        />
        <ScoreRing
          value={score.grammar}
          label="Grammar"
          size={72}
          strokeWidth={6}
          className="mx-auto"
        />
        <ScoreRing
          value={score.vocabulary}
          label="Vocabulary"
          size={72}
          strokeWidth={6}
          className="mx-auto"
        />
      </div>

      <Separator className="my-5" />

      <p className="text-sm text-muted-foreground">{score.feedback}</p>

      <Button onClick={onRestart} variant="outline" className="mt-6 w-full gap-2">
        <RotateCcw className="size-4" /> Try another roleplay
      </Button>
    </GlassCard>
  )
}
