"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Download,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Search,
  Copy,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  FileText,
  Calculator,
  Baseline as Timeline,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

interface TenderViewerProps {
  tenderId: string
}

const mockTenderData = {
  "TND-2025-001": {
    title: "City Metro Extension — Station Works (2026)",
    source: "Municipal Corporation",
    sourceUrl: "https://municipal.gov.in/tenders/metro-extension",
    versions: ["v2.1", "v2.0", "v1.3", "v1.0"],
    currentVersion: "v2.1",
    totalPages: 156,
    extractedFields: {
      submissionDeadline: {
        value: "January 22, 2025, 3:00 PM",
        source: "doc123|p8|char:245-280",
        confidence: "high",
      },
      emdRequired: {
        value: "Yes - ₹2,50,000",
        source: "doc123|p12|char:120-180",
        confidence: "high",
      },
      eligibilityCriteria: {
        value: "Class A contractor with 5+ years experience",
        source: "doc123|p15|char:340-395",
        confidence: "medium",
      },
      estimatedCost: {
        value: "₹45,67,89,000",
        source: "doc123|p22|char:156-175",
        confidence: "high",
      },
    },
    boqSummary: [
      { item: "Excavation work", qty: "2500", unit: "cum", rate: "₹450", amount: "₹11,25,000" },
      { item: "Concrete work", qty: "1200", unit: "cum", rate: "₹3,200", amount: "₹38,40,000" },
      { item: "Steel reinforcement", qty: "150", unit: "MT", rate: "₹65,000", amount: "₹97,50,000" },
      { item: "Finishing work", qty: "3500", unit: "sqm", rate: "₹850", amount: "₹29,75,000" },
    ],
    corrigendumHistory: [
      {
        version: "v2.1",
        date: "Jan 10, 2025",
        changes: "Deadline extended from Jan 15 to Jan 22",
        type: "deadline",
      },
      {
        version: "v2.0",
        date: "Jan 5, 2025",
        changes: "Technical specifications updated in section 4.2",
        type: "technical",
      },
      {
        version: "v1.3",
        date: "Dec 28, 2024",
        changes: "EMD amount revised from ₹2,00,000 to ₹2,50,000",
        type: "financial",
      },
    ],
  },
}

export function TenderViewer({ tenderId }: TenderViewerProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedVersion, setSelectedVersion] = useState("v2.1")
  const [zoomLevel, setZoomLevel] = useState(100)
  const [highlightedCitation, setHighlightedCitation] = useState<string | null>(null)

  const tenderData = mockTenderData[tenderId as keyof typeof mockTenderData]

  if (!tenderData) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Tender not found</h3>
          <p className="text-muted-foreground">The requested tender could not be loaded.</p>
        </div>
      </div>
    )
  }

  const handleJumpToCitation = (citation: string) => {
    setHighlightedCitation(citation)
    // Parse citation to extract page number
    const pageMatch = citation.match(/p(\d+)/)
    if (pageMatch) {
      setCurrentPage(Number.parseInt(pageMatch[1]))
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="h-screen flex bg-background">
      {/* Left Panel - PDF Viewer */}
      <div className="flex-1 flex">
        {/* Page Thumbnails */}
        <div className="w-48 border-r border-border bg-muted/30">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-sm text-foreground">Pages</h3>
          </div>
          <ScrollArea className="h-full">
            <div className="p-2 space-y-2">
              {Array.from({ length: Math.min(tenderData.totalPages, 20) }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-full p-2 rounded border-2 transition-colors ${
                    currentPage === page
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50 bg-card"
                  }`}
                >
                  <div className="aspect-[3/4] bg-white rounded border flex items-center justify-center text-xs text-muted-foreground">
                    {page}
                  </div>
                  <div className="text-xs mt-1 text-center">Page {page}</div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Main PDF Viewer */}
        <div className="flex-1 flex flex-col">
          {/* PDF Toolbar */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-card">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {tenderData.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.min(tenderData.totalPages, currentPage + 1))}
                disabled={currentPage === tenderData.totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))}>
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm text-muted-foreground min-w-16 text-center">{zoomLevel}%</span>
              <Button variant="outline" size="sm" onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}>
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <RotateCw className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </div>

          {/* PDF Content Area */}
          <div className="flex-1 overflow-auto bg-muted/20 p-8">
            <div
              className="mx-auto bg-white shadow-lg border border-border rounded-lg overflow-hidden"
              style={{ width: `${(595 * zoomLevel) / 100}px`, height: `${(842 * zoomLevel) / 100}px` }}
            >
              <div className="p-8 h-full relative">
                {/* Simulated PDF content */}
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{tenderData.title}</h1>
                  <p className="text-gray-600">Tender Document - Page {currentPage}</p>
                </div>

                {/* Simulated content with highlights */}
                <div className="space-y-4 text-sm text-gray-800">
                  <p>
                    This is a simulated PDF viewer showing page {currentPage} of the tender document. In a real
                    implementation, this would use PDF.js to render the actual PDF content.
                  </p>

                  {currentPage === 8 && (
                    <div
                      className={`p-2 rounded ${
                        highlightedCitation === "doc123|p8|char:245-280" ? "bg-accent/20 pulse-highlight" : "bg-gray-50"
                      }`}
                    >
                      <p>
                        <strong>Submission Deadline:</strong> All bids must be submitted by{" "}
                        <span className="bg-yellow-200">January 22, 2025, 3:00 PM</span> through the online portal.
                      </p>
                    </div>
                  )}

                  {currentPage === 12 && (
                    <div
                      className={`p-2 rounded ${
                        highlightedCitation === "doc123|p12|char:120-180"
                          ? "bg-accent/20 pulse-highlight"
                          : "bg-gray-50"
                      }`}
                    >
                      <p>
                        <strong>Earnest Money Deposit (EMD):</strong> Bidders must submit{" "}
                        <span className="bg-yellow-200">EMD of ₹2,50,000</span> along with their technical bid.
                      </p>
                    </div>
                  )}

                  <p>Additional content would appear here based on the actual PDF page being viewed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Metadata & Evidence */}
      <div className="w-96 border-l border-border bg-card overflow-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-foreground">{tenderData.title}</h2>
              <Button variant="ghost" size="sm" asChild>
                <a href={tenderData.sourceUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{tenderData.source}</p>

            <Select value={selectedVersion} onValueChange={setSelectedVersion}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {tenderData.versions.map((version) => (
                  <SelectItem key={version} value={version}>
                    Version {version}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Extracted Fields */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Search className="h-4 w-4" />
              Extracted Fields
            </h3>

            <div className="space-y-4">
              {Object.entries(tenderData.extractedFields).map(([key, field]) => (
                <Card key={key} className="bg-muted/30 border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </span>
                        {field.confidence === "high" ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        )}
                      </div>
                      <Badge variant={field.confidence === "high" ? "default" : "secondary"} className="text-xs">
                        {field.confidence}
                      </Badge>
                    </div>

                    <p className="text-sm text-foreground mb-3 font-medium">{field.value}</p>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs font-mono"
                        onClick={() => handleJumpToCitation(field.source)}
                      >
                        {field.source}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={() => copyToClipboard(field.source)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          {/* BoQ Summary */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                BoQ Summary
              </h3>
              <Button size="sm" className="gradient-primary text-white hover-lift">
                Open in Sandbox
              </Button>
            </div>

            <Card className="bg-muted/30 border-border/50">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50">
                      <TableHead className="text-xs">Item</TableHead>
                      <TableHead className="text-xs">Qty</TableHead>
                      <TableHead className="text-xs">Rate</TableHead>
                      <TableHead className="text-xs">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tenderData.boqSummary.map((item, index) => (
                      <TableRow key={index} className="border-border/50">
                        <TableCell className="text-xs font-medium">{item.item}</TableCell>
                        <TableCell className="text-xs">
                          {item.qty} {item.unit}
                        </TableCell>
                        <TableCell className="text-xs">{item.rate}</TableCell>
                        <TableCell className="text-xs font-medium">{item.amount}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Corrigendum History */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Timeline className="h-4 w-4" />
              Corrigendum History
            </h3>

            <div className="space-y-3">
              {tenderData.corrigendumHistory.map((corrigendum, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-3 h-3 rounded-full border-2 ${
                        corrigendum.type === "deadline"
                          ? "bg-accent border-accent"
                          : corrigendum.type === "technical"
                            ? "bg-primary border-primary"
                            : "bg-secondary border-secondary"
                      }`}
                    />
                    {index < tenderData.corrigendumHistory.length - 1 && <div className="w-px h-8 bg-border mt-2" />}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">
                        {corrigendum.version}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{corrigendum.date}</span>
                    </div>
                    <p className="text-sm text-foreground">{corrigendum.changes}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
