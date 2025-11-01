import { Users, TrendingUp, Heart } from "lucide-react"
import { Card } from "@/components/ui/card"

const impacts = [
  {
    icon: Users,
    title: "Collectors Earn Income",
    description: "Direct mobile money payments create sustainable livelihoods for waste collectors",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: TrendingUp,
    title: "Optimized Logistics",
    description: "Smart routing and blockchain tracking maximize recycling efficiency",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Heart,
    title: "Community Benefits",
    description: "Cleaner environments and funded local projects improve quality of life",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
]

export function ImpactLoop() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">The Impact Loop</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Creating value at every step—from individual collectors to entire communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {impacts.map((impact, index) => (
            <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className={`mb-6 mx-auto w-16 h-16 ${impact.bgColor} rounded-xl flex items-center justify-center`}>
                <impact.icon className={`w-8 h-8 ${impact.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{impact.title}</h3>
              <p className="text-muted-foreground">{impact.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
