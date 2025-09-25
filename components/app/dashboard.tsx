import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  FileText,
  AlertTriangle,
  Clock,
  CheckCircle,
  Upload,
  Calculator,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Eye,
  Baseline as Timeline,
  MoreHorizontal,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const kpiCards = [
  {
    title: "Tenders Watched",
    value: "24",
    icon: FileText,
    trend: "+12%",
    trendUp: true,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
  },
  {
    title: "Alerts This Week",
    value: "3",
    icon: AlertTriangle,
    trend: "-25%",
    trendUp: false,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
  },
  {
    title: "Avg. Time to Triage",
    value: "2.4h",
    icon: Clock,
    trend: "-18%",
    trendUp: false,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    borderColor: "border-secondary/20",
  },
  {
    title: "Extraction Accuracy",
    value: "98%",
    icon: CheckCircle,
    trend: "+2%",
    trendUp: true,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
  },
]

const recentActivity = [
  {
    id: 1,
    type: "ingest",
    title: "City Metro Extension — Station Works (2026)",
    description: "Document processing completed successfully",
    time: "2 hours ago",
    status: "completed",
    tenderId: "TND-2025-001",
  },
  {
    id: 2,
    type: "alert",
    title: "Deadline changed for Highway Expansion Project",
    description: "Submission deadline moved from Jan 15 to Jan 22",
    time: "4 hours ago",
    status: "warning",
    tenderId: "TND-2025-002",
  },
  {
    id: 3,
    type: "qa",
    title: "Q&A session: EMD requirements clarification",
    description: "3 questions answered with citations",
    time: "6 hours ago",
    status: "completed",
    tenderId: "TND-2025-001",
  },
  {
    id: 4,
    type: "corrigendum",
    title: "New corrigendum flagged for Port Development",
    description: "Technical specifications updated in section 4.2",
    time: "1 day ago",
    status: "alert",
    tenderId: "TND-2025-003",
  },
  {
    id: 5,
    type: "extraction",
    title: "BoQ extraction completed for Water Treatment Plant",
    description: "156 line items extracted with 97% confidence",
    time: "1 day ago",
    status: "completed",
    tenderId: "TND-2025-005",
  },
]

const quickActions = [
  {
    title: "Upload Tender",
    description: "Add new tender documents",
    icon: Upload,
    href: "/app/upload",
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
  },
  {
    title: "Open BoQ Sandbox",
    description: "Work on quantity calculations",
    icon: Calculator,
    href: "/app/boq",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    borderColor: "border-secondary/20",
  },
  {
    title: "Ask a Question",
    description: "Get instant answers with citations",
    icon: MessageSquare,
    href: "/app/qa",
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
  },
]

const processingStats = [
  { label: "Documents Processed", value: 156, total: 200, color: "bg-primary" },
  { label: "Extraction Accuracy", value: 98, total: 100, color: "bg-green-500" },
  { label: "Active Alerts", value: 8, total: 50, color: "bg-accent" },
]

export function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome back! Here's what's happening with your tenders.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <TrendingUp className="h-4 w-4 mr-2" />
            View Reports
          </Button>
          <Button className="gradient-primary text-white hover-lift" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Upload Tender
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi, index) => (
          <Card key={index} className="hover-lift bg-card border-border/50 transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                  <p className="text-2xl font-bold text-foreground mt-2">{kpi.value}</p>
                </div>
                <div className={`rounded-lg ${kpi.bgColor} p-3 border ${kpi.borderColor}`}>
                  <kpi.icon className={`h-6 w-6 ${kpi.color}`} />
                </div>
              </div>
              <div className="flex items-center mt-4">
                {kpi.trendUp ? (
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-green-500 mr-1" />
                )}
                <span className="text-sm text-green-500 font-medium">{kpi.trend}</span>
                <span className="text-sm text-muted-foreground ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-foreground">Recent Activity</CardTitle>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          activity.status === "completed"
                            ? "bg-green-500"
                            : activity.status === "warning"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-medium text-foreground">{activity.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{activity.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {activity.tenderId}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{activity.time}</span>
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Timeline className="mr-2 h-4 w-4" />
                              View Timeline
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="bg-card border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start h-auto p-4 hover:bg-muted/50 hover-lift"
                    asChild
                  >
                    <a href={action.href}>
                      <div className="flex items-center gap-3">
                        <div className={`rounded-lg ${action.bgColor} p-2 border ${action.borderColor}`}>
                          <action.icon className={`h-4 w-4 ${action.color}`} />
                        </div>
                        <div className="text-left">
                          <div className="font-medium text-foreground">{action.title}</div>
                          <div className="text-xs text-muted-foreground">{action.description}</div>
                        </div>
                      </div>
                    </a>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Processing Stats */}
          <Card className="bg-card border-border/50">
            <CardHeader>
              <CardTitle className="text-foreground">Processing Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {processingStats.map((stat, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">{stat.label}</span>
                      <span className="font-medium text-foreground">
                        {stat.value}
                        {stat.total === 100 ? "%" : `/${stat.total}`}
                      </span>
                    </div>
                    <Progress value={(stat.value / stat.total) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
