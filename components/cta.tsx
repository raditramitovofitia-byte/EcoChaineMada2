import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTA() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Ready to Turn Waste Into Value?</h2>
          <p className="text-lg text-muted-foreground mb-12 text-balance">
            Join thousands of collectors, partners, and communities building a cleaner, more sustainable Madagascar.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 border border-border rounded-xl hover:border-primary transition-colors">
              <h3 className="text-xl font-semibold mb-2">Become a Collector</h3>
              <p className="text-muted-foreground mb-4">Start earning income by collecting waste in your community</p>
              <Button className="w-full" asChild>
                <Link href="/register">
                  Download App
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>

            <div className="p-6 border border-border rounded-xl hover:border-primary transition-colors">
              <h3 className="text-xl font-semibold mb-2">Partner With Us</h3>
              <p className="text-muted-foreground mb-4">Integrate EcoChainMada into your recycling operations</p>
              <Button variant="outline" className="w-full bg-transparent">
                Contact Sales
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="p-6 border border-border rounded-xl hover:border-primary transition-colors">
              <h3 className="text-xl font-semibold mb-2">Support the Mission</h3>
              <p className="text-muted-foreground mb-4">Invest in sustainable impact and circular economy</p>
              <Button variant="outline" className="w-full bg-transparent">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="max-w-md mx-auto">
            <p className="text-sm text-muted-foreground mb-4">Stay updated on our progress and impact</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Enter your email" className="flex-1" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
