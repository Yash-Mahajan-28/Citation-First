"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Baseline as Timeline,
  Calculator,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  RefreshCw,
} from "lucide-react"

const mockTenders = [
  {
    id: "TND-2025-001",
    title: "City Metro Extension — Station Works (2026)",
    source: "Municipal Corp",
    version: "v2.1",
    status: "parsed",
    alerts: 2,
    lastUpdated: "2 hours ago",
    tags: ["infrastructure", "metro"],
  },
  {
    id: "TND-2025-002",
    title: "Highway Expansion Project Phase II",
    source: "State PWD",
    version: "v1.3",
    status: "needs-review",
    alerts: 1,
    lastUpdated: "4 hours ago",
    tags: ["highway", "expansion"],
  },
  {
    id: "TND-2025-003",
    title: "Port Development & Modernization",
    source: "Port Authority",
    version: "v3.0",
    status: "parsed",
    alerts: 0,
    lastUpdated: "1 day ago",
    tags: ["port", "modernization"],
  },
  {
    id: "TND-2025-004",
    title: "Smart City Infrastructure - Phase I",
    source: "Smart City Mission",
    version: "v1.0",
    status: "processing",
    alerts: 0,
    lastUpdated: "2 days ago",
    tags: ["smart-city", "infrastructure"],
  },
  {
    id: "TND-2025-005",
    title: "Water Treatment Plant Upgrade",
    source: "Water Board",
    version: "v2.0",
    status: "parsed",
    alerts: 3,
    lastUpdated: "3 days ago",
    tags: ["water", "treatment"],
  },
]

export function TendersList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedTenders, setSelectedTenders] = useState<string[]>([])

  const filteredTenders = mockTenders.filter((tender) => {
    const matchesSearch =
      tender.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tender.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || tender.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedTenders(filteredTenders.map((t) => t.id))
    } else {
      setSelectedTenders([])
    }
  }

  const handleSelectTender = (tenderId: string, checked: boolean) => {
    if (checked) {
      setSelectedTenders([...selectedTenders, tenderId])
    } else {
      setSelectedTenders(selectedTenders.filter((id) => id !== tenderId))
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "parsed":
        return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Parsed</Badge>
      case "needs-review":
        return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Needs Review</Badge>
      case "processing":
        return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">Processing</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tenders</h1>
          <p className="text-muted-foreground mt-2">Manage and track all your tender documents</p>
        </div>
        <Button className="gradient-primary text-white hover-lift">
          <Download className="h-4 w-4 mr-2" />
          Export Selected
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="bg-card border-border/50">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tenders by title or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="parsed">Parsed</SelectItem>
                <SelectItem value="needs-review">Needs Review</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="w-full sm:w-auto bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>

          {selectedTenders.length > 0 && (
            <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-primary font-medium">
                  {selectedTenders.length} tender{selectedTenders.length > 1 ? "s" : ""} selected
                </span>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Reprocess
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tenders Table */}
      <Card className="bg-card border-border/50">
        <CardHeader>
          <CardTitle className="text-foreground">
            {filteredTenders.length} Tender{filteredTenders.length !== 1 ? "s" : ""}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50">
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedTenders.length === filteredTenders.length && filteredTenders.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Tender ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Alerts</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTenders.map((tender) => (
                <TableRow key={tender.id} className="border-border/50 hover:bg-muted/50">
                  <TableCell>
                    <Checkbox
                      checked={selectedTenders.includes(tender.id)}
                      onCheckedChange={(checked) => handleSelectTender(tender.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell className="font-mono text-sm">{tender.id}</TableCell>
                  <TableCell>
                    <div>
                      <button
                        className="text-left hover:text-primary transition-colors"
                        onClick={() => (window.location.href = `/app/tenders/${tender.id}`)}
                      >
                        <div className="font-medium text-foreground">{tender.title}</div>
                        <div className="flex gap-1 mt-1">
                          {tender.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </button>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{tender.source}</TableCell>
                  <TableCell className="font-mono text-sm">{tender.version}</TableCell>
                  <TableCell>{getStatusBadge(tender.status)}</TableCell>
                  <TableCell>
                    {tender.alerts > 0 ? (
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium text-accent">{tender.alerts}</span>
                      </div>
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{tender.lastUpdated}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => (window.location.href = `/app/tenders/${tender.id}`)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Preview
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Timeline className="mr-2 h-4 w-4" />
                          View Timeline
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Calculator className="mr-2 h-4 w-4" />
                          Open BoQ
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Open Q&A
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {filteredTenders.length === 0 && (
        <Card className="bg-card border-border/50">
          <CardContent className="p-12 text-center">
            <div className="rounded-lg bg-muted/50 p-6 max-w-md mx-auto">
              <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No tenders found</h3>
              <p className="text-muted-foreground text-sm">
                {searchQuery || statusFilter !== "all"
                  ? "Try adjusting your search or filters"
                  : "Upload your first tender to get started"}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
