import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Mic, TrendingUp } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'

function BrowserFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <GlassCard hoverLift className="overflow-hidden p-0">
      <div className="flex items-center gap-1.5 border-b border-border/60 bg-muted/30 px-3 py-2">
        <span className="size-2.5 rounded-full bg-status-critical/70" />
        <span className="size-2.5 rounded-full bg-status-warning/70" />
        <span className="size-2.5 rounded-full bg-status-good/70" />
        <span className="ml-2 text-[11px] text-muted-foreground">{title}</span>
      </div>
      <div className="p-4">{children}</div>
    </GlassCard>
  )
}

export function PreviewSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          A product that feels this good to use
        </h2>
        <p className="mt-3 text-muted-foreground">
          Clean, focused, and built to keep you speaking — not scrolling menus.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <BrowserFrame title="fluentmind.ai — Dashboard">
            <div className="grid grid-cols-2 gap-2">
              {[
                {
                  label: 'Streak',
                  value: '12 days',
                  color: 'bg-status-warning/15 text-status-warning',
                },
                { label: 'Confidence', value: '84', color: 'bg-status-good/15 text-success-text' },
                { label: 'Words', value: '312', color: 'bg-primary/15 text-primary' },
                { label: 'Speaking', value: '42m', color: 'bg-[#1baf7a]/15 text-[#1baf7a]' },
              ].map((stat) => (
                <div key={stat.label} className={`rounded-lg p-2.5 ${stat.color}`}>
                  <p className="text-[10px] opacity-80">{stat.label}</p>
                  <p className="text-sm font-semibold">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-2 h-16 rounded-lg bg-muted/50" />
          </BrowserFrame>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <BrowserFrame title="fluentmind.ai — Speaking Coach">
            <div className="flex flex-col items-center gap-3 py-3">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Mic className="size-6" />
              </div>
              <div className="w-full space-y-1.5">
                <div className="h-2 w-4/5 rounded-full bg-muted/70" />
                <div className="h-2 w-3/5 rounded-full bg-muted/70" />
              </div>
              <div className="w-full rounded-lg bg-status-good/10 p-2 text-[11px] text-success-text">
                Fluency 87 · Confidence 79
              </div>
            </div>
          </BrowserFrame>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <BrowserFrame title="fluentmind.ai — Progress">
            <div className="flex items-end gap-1.5 py-3">
              {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-primary/70"
                  style={{ height: h * 0.6 }}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-success-text">
              <TrendingUp className="size-3.5" /> +18% this week
            </div>
          </BrowserFrame>
        </motion.div>
      </div>
    </section>
  )
}
