import { Scan, Coins, Shield } from "lucide-react"

const steps = [
  {
    icon: Scan,
    number: "01",
    title: "Collect & Scan",
    description: "Citizens and collectors gather waste and scan unique QR codes on each bag",
  },
  {
    icon: Shield,
    title: "Blockchain Verification",
    number: "02",
    description: "Every bag is tracked and verified on the blockchain for complete traceability",
  },
  {
    icon: Coins,
    title: "Earn Rewards",
    number: "03",
    description: "Collectors receive instant mobile money payments for verified waste collection",
  },
]

export function Solution() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
            How <span className="text-primary">EcoChainMada</span> Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            A simple three-step process that transforms waste into income and creates a transparent, traceable circular
            economy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-border" />
              )}

              <div className="relative z-10 text-center">
                <div className="mb-6 mx-auto w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <step.icon className="w-12 h-12 text-primary" />
                </div>
                <div className="text-6xl font-bold text-primary/20 mb-2">{step.number}</div>
                <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
