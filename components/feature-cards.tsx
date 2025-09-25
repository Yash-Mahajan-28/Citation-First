import { Card, CardContent } from "@/components/ui/card"
import { Baseline as Timeline, MessageSquare, Calculator } from "lucide-react"

const features = [
  {
    icon: Timeline,
    title: "Corrigendum Timeline",
    description: "Track all document changes with visual diff highlighting and automated alerts.",
  },
  {
    icon: MessageSquare,
    title: "Citation-First Q&A",
    description: "Get precise answers with exact source references and confidence scoring.",
  },
  {
    icon: Calculator,
    title: "BoQ Pricing Sandbox",
    description: "Interactive spreadsheet for quantity and rate calculations with version control.",
  },
]

export function FeatureCards() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-3 lg:mx-0 lg:max-w-none">
          {features.map((feature, index) => (
            <Card key={index} className="hover-lift bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="rounded-lg bg-primary/10 p-3 border border-primary/20">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
