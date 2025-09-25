import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, FileText, AlertTriangle, CheckCircle, Search } from "lucide-react"

export default function TimelinePage() {
  const timelineEvents = [
    {
      id: 1,
      type: "original",
      title: "Original Tender Published",
      tender: "Highway Construction Project - Phase 2",
      date: "2024-01-15",
      time: "09:30 AM",
      description: "Initial tender document published with BoQ and specifications",
      status: "published",
      changes: 0,
      impact: "none",
    },
    {
      id: 2,
      type: "corrigendum",
      title: "Corrigendum #1 - Technical Specifications",
      tender: "Highway Construction Project - Phase 2",
      date: "2024-01-22",
      time: "02:15 PM",
      description: "Updated concrete grade requirements from M25 to M30",
      status: "active",
      changes: 3,
      impact: "medium",
    },
    {
      id: 3,
      type: "corrigendum",
      title: "Corrigendum #2 - Submission Deadline",
      tender: "Highway Construction Project - Phase 2",
      date: "2024-01-28",
      time: "11:45 AM",
      description: "Extended submission deadline by 7 days due to technical clarifications",
      status: "active",
      changes: 1,
      impact: "high",
    },
    {
      id: 4,
      type: "clarification",
      title: "Pre-bid Meeting Minutes",
      tender: "Highway Construction Project - Phase 2",
      date: "2024-02-02",
      time: "10:00 AM",
      description: "Clarifications on environmental compliance requirements",
      status: "published",
      changes: 5,
      impact: "low",
    },
  ]

  const getEventIcon = (type: string) => {
    switch (type) {
      case "original":
        return <FileText className="h-4 w-4" />
      case "corrigendum":
        return <AlertTriangle className="h-4 w-4" />
      case "clarification":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case "original":
        return "bg-blue-500"
      case "corrigendum":
        return "bg-orange-500"
      case "clarification":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case "high":
        return <Badge variant="destructive">High Impact</Badge>
      case "medium":
        return (
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            Medium Impact
          </Badge>
        )
      case "low":
        return <Badge variant="outline">Low Impact</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Corrigendum Timeline</h1>
        <p className="text-muted-foreground mt-2">
          Track document changes and corrigenda over time with impact analysis.
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search timeline events..." className="pl-10" />
              </div>
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Events</SelectItem>
                <SelectItem value="original">Original</SelectItem>
                <SelectItem value="corrigendum">Corrigendum</SelectItem>
                <SelectItem value="clarification">Clarification</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Impact level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Impact</SelectItem>
                <SelectItem value="high">High Impact</SelectItem>
                <SelectItem value="medium">Medium Impact</SelectItem>
                <SelectItem value="low">Low Impact</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

        <div className="space-y-6">
          {timelineEvents.map((event, index) => (
            <div key={event.id} className="relative flex items-start space-x-6">
              {/* Timeline dot */}
              <div
                className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full ${getEventColor(event.type)} text-white shadow-lg`}
              >
                {getEventIcon(event.type)}
              </div>

              {/* Event card */}
              <Card className="flex-1 hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{event.tender}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getImpactBadge(event.impact)}
                      <Badge variant="outline" className="text-xs">
                        {event.changes} changes
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>{event.date}</span>
                      <span>{event.time}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        View Changes
                      </Button>
                      <Button variant="outline" size="sm">
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-primary">4</div>
            <p className="text-xs text-muted-foreground">Total Events</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-500">2</div>
            <p className="text-xs text-muted-foreground">Corrigenda</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-500">9</div>
            <p className="text-xs text-muted-foreground">Total Changes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-500">1</div>
            <p className="text-xs text-muted-foreground">High Impact</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
