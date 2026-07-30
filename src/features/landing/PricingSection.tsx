import { Link } from 'react-router'
import { Check } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'

const INCLUDED = [
  'All 10 speaking & learning features',
  'AI-scored feedback on every session',
  'Unlimited vocabulary & spaced repetition',
  'Progress analytics & achievements',
  'Your progress syncs across devices',
  'Free account, no credit card',
]

export function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Simple pricing: it's free
        </h2>
        <p className="mt-3 text-muted-foreground">
          Create a free account and start speaking — no credit card required.
        </p>
      </div>

      <GlassCard hoverLift className="mx-auto mt-10 max-w-md p-8 text-center">
        <p className="text-sm font-medium text-primary">Free, forever</p>
        <p className="mt-2 text-5xl font-semibold tracking-tight text-foreground">
          ₹0<span className="text-lg font-normal text-muted-foreground">/month</span>
        </p>
        <ul className="mt-6 space-y-3 text-left">
          {INCLUDED.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-status-good" />
              {item}
            </li>
          ))}
        </ul>
        <Button size="lg" asChild className="mt-8 w-full">
          <Link to="/login">Get started free</Link>
        </Button>
      </GlassCard>
    </section>
  )
}
