import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How do I become a waste collector?",
    answer:
      "Simply download our mobile app, complete the registration process, and attend a brief orientation session. You'll receive your starter kit with QR-coded bags and can begin collecting immediately.",
  },
  {
    question: "How does the blockchain verification work?",
    answer:
      "Each waste bag has a unique QR code that's scanned when collected and verified at recycling centers. This creates an immutable record on the blockchain, ensuring transparency and preventing fraud.",
  },
  {
    question: "When do I receive payment?",
    answer:
      "Payments are processed instantly via mobile money once your collected waste is verified at a recycling center. You can track all your earnings in real-time through the app.",
  },
  {
    question: "What types of waste can I collect?",
    answer:
      "We accept plastic, paper, metal, e-waste, and organic materials. Each type has different reward rates based on recyclability and market value. Check the app for current rates.",
  },
  {
    question: "How are community rewards distributed?",
    answer:
      "A percentage of all collections goes to a community fund. Local leaders and collectors vote on projects like school repairs, water wells, or infrastructure improvements.",
  },
  {
    question: "Can recycling companies partner with EcoChainMada?",
    answer:
      "Yes! We welcome partnerships with recycling facilities, waste management companies, and social enterprises. Contact us to discuss integration opportunities.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to know about joining the EcoChainMada movement.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
