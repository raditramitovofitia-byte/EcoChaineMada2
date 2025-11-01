import { Card } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Harilala RAKOTOMARO",
    role: "Waste Collector, Antananarivo",
    content:
      "EcoChainMada changed my life. I now earn a stable income while helping clean my community. My children can go to school because of this program.",
    avatar: "/har.jpg",
  },
  {
    name: "Alyssa Malino",
    role: "Community Leader",
    content:
      "We used our collective rewards to repair our local school. Seeing waste turn into education for our children is truly inspiring.",
    avatar: "/hal.jpg",
  },
  {
    name: "RADITRA Mitovo Fitia",
    role: "Recycling Partner",
    content:
      "The blockchain traceability gives us confidence in the supply chain. We know exactly where materials come from and can verify their quality.",
    avatar: "/mi.jpg",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Stories of Impact</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Hear from the people who are making EcoChainMada a success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
