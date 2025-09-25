import { Hero } from "@/components/hero"
import { FeatureCards } from "@/components/feature-cards"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorks } from "@/components/how-it-works"
import { PricingSection } from "@/components/pricing-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <FeatureCards />
      <FeaturesSection />
      <HowItWorks />
      <PricingSection />
      <Footer />
    </main>
  )
}
