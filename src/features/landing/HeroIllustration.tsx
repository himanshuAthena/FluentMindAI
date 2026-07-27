import { motion } from 'framer-motion'
import { Mic, Sparkles, TrendingUp } from 'lucide-react'

const WAVE_BARS = [8, 16, 24, 14, 28, 18, 10, 22, 12, 26, 16, 9]

export function HeroIllustration() {
  return (
    <div className="relative mx-auto flex h-80 w-full max-w-md items-center justify-center sm:h-96">
      <motion.div
        className="absolute size-64 rounded-full bg-primary/25 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="relative flex size-44 items-center justify-center rounded-full border border-primary/30 bg-gradient-to-br from-primary/20 to-primary/5 shadow-2xl shadow-primary/20 backdrop-blur-sm"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex size-24 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
          <Sparkles className="size-10" />
        </div>

        <div className="absolute -bottom-2 flex items-end gap-1 rounded-full bg-card px-3 py-2 shadow-lg ring-1 ring-border/60">
          {WAVE_BARS.map((h, i) => (
            <motion.span
              key={i}
              className="w-1 rounded-full bg-primary"
              style={{ height: h }}
              animate={{ scaleY: [0.4, 1, 0.4] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        className="absolute left-2 top-6 flex items-center gap-2 rounded-2xl border border-border/60 bg-card/90 px-3 py-2 text-xs font-medium shadow-lg backdrop-blur-sm sm:left-4"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      >
        <Mic className="size-3.5 text-primary" /> "Actually, I think..."
      </motion.div>

      <motion.div
        className="absolute right-0 top-16 flex items-center gap-2 rounded-2xl border border-border/60 bg-card/90 px-3 py-2 text-xs font-medium shadow-lg backdrop-blur-sm sm:right-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      >
        Fluency <span className="font-semibold text-success-text">87</span>
      </motion.div>

      <motion.div
        className="absolute bottom-6 right-4 flex items-center gap-2 rounded-2xl border border-border/60 bg-card/90 px-3 py-2 text-xs font-medium shadow-lg backdrop-blur-sm sm:right-8"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
      >
        <TrendingUp className="size-3.5 text-status-good" /> 12-day streak
      </motion.div>
    </div>
  )
}
