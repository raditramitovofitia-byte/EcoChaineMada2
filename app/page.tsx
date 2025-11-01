import { Hero } from "@/components/hero"
import { Problem } from "@/components/problem"
import { Solution } from "@/components/solution"
import { ImpactLoop } from "@/components/impact-loop"
import { SocialInnovation } from "@/components/social-innovation"
import { ImpactMetrics } from "@/components/impact-metrics"
import { Roadmap } from "@/components/roadmap"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      <Solution />
      <ImpactLoop />
      <ImpactMetrics />
      <SocialInnovation />
      <Roadmap />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
