import { School, Droplet, Lightbulb } from "lucide-react"
import { Card } from "@/components/ui/card"

const initiatives = [
  {
    icon: School,
    title: "School Repairs",
    description: "Community rewards fund classroom renovations and educational materials",
    image: "/school-classroom-in-madagascar.jpg",
  },
  {
    icon: Droplet,
    title: "Clean Water Wells",
    description: "Collective earnings help build water infrastructure in rural areas",
    image: "/water-well-in-african-village.jpg",
  },
  {
    icon: Lightbulb,
    title: "Community Projects",
    description: "Local initiatives powered by waste-to-value transformation",
    image: "/community-gathering-in-madagascar.jpg",
  },
]

export function SocialInnovation() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Beyond Individual Rewards</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            EcoChainMada doesn't just reward collectors—we invest in entire communities to create lasting social impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {initiatives.map((initiative, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={initiative.image || "/placeholder.svg"}
                  alt={initiative.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                  <initiative.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{initiative.title}</h3>
                <p className="text-muted-foreground">{initiative.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
