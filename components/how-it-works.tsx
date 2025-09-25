import { Card, CardContent } from "@/components/ui/card"
import { Upload, Cpu, Database, MessageSquare } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Upload",
    description: "Drop tender PDFs or paste URLs",
    step: "01",
  },
  {
    icon: Cpu,
    title: "Parse",
    description: "AI extracts BoQ, dates, and eligibility",
    step: "02",
  },
  {
    icon: Database,
    title: "Index",
    description: "Content indexed for fast retrieval",
    step: "03",
  },
  {
    icon: MessageSquare,
    title: "Answer",
    description: "Get responses with exact citations",
    step: "04",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance">
            How it works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            From document upload to intelligent answers in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="hover-lift bg-card/50 backdrop-blur-sm border-border/50 transition-all duration-200">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="relative">
                      <div className="rounded-full bg-primary/10 p-4 border border-primary/20">
                        <step.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="absolute -top-2 -right-2 rounded-full bg-accent text-accent-foreground text-xs font-bold px-2 py-1">
                        {step.step}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>

              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-border transform -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
