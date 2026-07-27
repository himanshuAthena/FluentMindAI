import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ScoreRingProps {
  value: number
  label?: string
  size?: number
  strokeWidth?: number
  className?: string
  colorClassName?: string
}

function scoreColor(value: number): string {
  if (value >= 80) return 'stroke-status-good'
  if (value >= 60) return 'stroke-primary'
  if (value >= 40) return 'stroke-status-warning'
  return 'stroke-status-critical'
}

export function ScoreRing({
  value,
  label,
  size = 96,
  strokeWidth = 8,
  className,
  colorClassName,
}: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, value))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - clamped / 100)

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label ?? 'Score'}: ${Math.round(clamped)} out of 100`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          className="fill-none stroke-muted"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className={cn('fill-none', colorClassName ?? scoreColor(clamped))}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-semibold tabular-nums text-foreground">
          {Math.round(clamped)}
        </span>
        {label && <span className="text-[11px] text-muted-foreground">{label}</span>}
      </div>
    </div>
  )
}
