import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HeroIllustration } from './HeroIllustration'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
            Stop translating. Start thinking in English.
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Speak English like it's <span className="text-primary">already your language</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            FluentMind AI is a speaking-first coach for Hindi speakers — built to fix the real
            blocker: mentally translating word-by-word. Speak into your mic, get instant AI
            feedback, and build the habit daily.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild className="gap-2">
              <Link to="/login">
                Get started — it's free <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="gap-2">
              <a href="#features">
                <PlayCircle className="size-4" /> See how it works
              </a>
            </Button>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Free account, no credit card. Your progress syncs securely so you can pick up
            anywhere.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  )
}
