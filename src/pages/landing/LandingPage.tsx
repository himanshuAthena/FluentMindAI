import { lazy, Suspense } from 'react'
import { Navbar } from '@/features/landing/Navbar'
import { HeroSection } from '@/features/landing/HeroSection'
import { FeaturesSection } from '@/features/landing/FeaturesSection'

const PreviewSection = lazy(() =>
  import('@/features/landing/PreviewSection').then((m) => ({ default: m.PreviewSection })),
)
const TestimonialsSection = lazy(() =>
  import('@/features/landing/TestimonialsSection').then((m) => ({
    default: m.TestimonialsSection,
  })),
)
const PricingSection = lazy(() =>
  import('@/features/landing/PricingSection').then((m) => ({ default: m.PricingSection })),
)
const FAQSection = lazy(() =>
  import('@/features/landing/FAQSection').then((m) => ({ default: m.FAQSection })),
)
const FooterSection = lazy(() =>
  import('@/features/landing/FooterSection').then((m) => ({ default: m.FooterSection })),
)

export default function LandingPage() {
  return (
    <div className="min-h-svh bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <Suspense fallback={null}>
        <PreviewSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <FooterSection />
      </Suspense>
    </div>
  )
}
