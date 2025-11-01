import { MapPin, Sprout, Globe } from "lucide-react"

const phases = [
  {
    icon: MapPin,
    phase: "Phase 1",
    title: "Launch in Antananarivo",
    description: "Pilot program in Madagascar's capital city with 500+ collectors",
    status: "Current",
    color: "bg-primary",
  },
  {
    icon: Sprout,
    phase: "Phase 2",
    title: "Rural Expansion",
    description: "Extend to rural zones for agricultural waste valorization",
    status: "Q3 2025",
    color: "bg-accent",
  },
  {
    icon: Globe,
    phase: "Phase 3",
    title: "Regional Scale",
    description: "Expand model to other African countries and island nations",
    status: "Q1 2026",
    color: "bg-secondary",
  },
]

export function Roadmap() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Our Roadmap</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            From local impact to regional transformation—here's how we're scaling the waste-to-value revolution.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

            {phases.map((phase, index) => (
              <div key={index} className="relative mb-12 md:mb-16 last:mb-0">
                <div
                  className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-3">
                      {phase.status}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{phase.title}</h3>
                    <p className="text-muted-foreground mb-2">{phase.description}</p>
                    <div className="text-sm font-semibold text-primary">{phase.phase}</div>
                  </div>

                  {/* Icon */}
                  <div
                    className={`relative z-10 w-16 h-16 ${phase.color} rounded-full flex items-center justify-center`}
                  >
                    <phase.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
