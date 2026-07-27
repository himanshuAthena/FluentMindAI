import { Link } from 'react-router'
import { Check } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'

const INCLUDED = [
  'All 10 speaking & learning features',
  "AI conversations via Gemini's free tier, or fully local with Ollama",
  'Unlimited vocabulary & spaced repetition',
  'Progress analytics & achievements',
  'Your practice data never leaves your device',
  'No account, no credit card, ever',
]

export function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Simple pricing: it's free
        </h2>
        <p className="mt-3 text-muted-foreground">
          FluentMind AI runs on your device. Bring your own free Gemini API key, or run a model
          fully locally with Ollama — either way, there's no server to pay for.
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
