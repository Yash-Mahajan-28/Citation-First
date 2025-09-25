import { Card, CardContent } from "@/components/ui/card"
import { Upload, Table, Search, GitCompare, Bell, Shield } from "lucide-react"

const features = [
  {
    icon: Upload,
    title: "Ingest & OCR",
    description: "Upload PDFs or paste URLs — intelligent parsing with multiple OCR engines.",
    benefit: "Automated document processing",
  },
  {
    icon: Table,
    title: "Table Extraction (BoQ)",
    description: "Precise extraction of Bill of Quantities with confidence scoring.",
    benefit: "Accurate cost estimation",
  },
  {
    icon: Search,
    title: "Retriever + Citation QA",
    description: "Ask questions and get answers with exact source references.",
    benefit: "Instant clause verification",
  },
  {
    icon: GitCompare,
    title: "Corrigendum Diffing",
    description: "Visual comparison of document versions with highlighted changes.",
    benefit: "Never miss critical updates",
  },
  {
    icon: Bell,
    title: "Alerts & Integrations",
    description: "Automated notifications for deadlines and document changes.",
    benefit: "Proactive tender management",
  },
  {
    icon: Shield,
    title: "Security & On-prem",
    description: "Enterprise-grade security with on-premises deployment options.",
    benefit: "Complete data control",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl text-balance">
            Everything you need for{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              tender management
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Comprehensive tools to streamline your tender workflow from ingestion to submission.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="hover-lift bg-card border-border/50 transition-all duration-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="rounded-lg bg-primary/10 p-3 border border-primary/20">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">{feature.description}</p>
                <div className="text-xs font-medium text-accent">{feature.benefit}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
