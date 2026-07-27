import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonials } from '@/data/landingContent'
import { GlassCard } from '@/components/shared/GlassCard'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Learners who stopped translating
        </h2>
        <p className="mt-3 text-muted-foreground">
          Early feedback from people building the daily speaking habit.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: (i % 2) * 0.08 }}
          >
            <GlassCard className="h-full p-6">
              <div className="flex gap-0.5 text-status-warning">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} className="size-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-sm text-foreground/90">"{t.quote}"</p>
              <div className="mt-4 flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-base">
                    {t.avatarEmoji}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
