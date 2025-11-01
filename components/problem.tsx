import { AlertTriangle, Droplets, Trash2, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"

const problems = [
  {
    icon: Trash2,
    title: "Urban Waste Crisis",
    description: "Overflowing landfills and unmanaged waste in cities across Madagascar",
  },
  {
    icon: Zap,
    title: "E-Waste Pollution",
    description: "Electronic waste contaminating soil and water sources",
  },
  {
    icon: Droplets,
    title: "Public Health Impact",
    description: "Waste-related diseases affecting communities and children",
  },
  {
    icon: AlertTriangle,
    title: "Agricultural Waste",
    description: "Valuable organic and agricultural waste going unused",
  },
]

export function Problem() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">The Challenge We Face</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Madagascar generates thousands of tons of waste daily, creating environmental and health crises that demand
            innovative solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4 p-3 bg-destructive/10 rounded-lg w-fit">
                <problem.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{problem.title}</h3>
              <p className="text-muted-foreground">{problem.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
