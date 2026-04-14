import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { Metrics } from "@/components/landing/metrics"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Enterprise } from "@/components/landing/enterprise"
import { Vision } from "@/components/landing/vision"
import { WaitlistCTA } from "@/components/landing/waitlist-cta"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Metrics />
      <Features />
      <HowItWorks />
      <Enterprise />
      <Vision />
      <WaitlistCTA />
      <Footer />
    </main>
  )
}
