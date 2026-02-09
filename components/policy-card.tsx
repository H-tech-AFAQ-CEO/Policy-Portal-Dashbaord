import Link from "next/link"
import type { Policy } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Calendar, MapPin, Building2, AlertTriangle } from "lucide-react"

interface PolicyCardProps {
  policy: Policy
}

const riskColors = {
  low: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  medium: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  high: "bg-chart-5/10 text-chart-5 border-chart-5/20",
  critical: "bg-destructive/10 text-destructive border-destructive/20",
}

const statusColors = {
  active: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  pending: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  draft: "bg-muted text-muted-foreground border-border",
  archived: "bg-muted text-muted-foreground border-border",
}

export function PolicyCard({ policy }: PolicyCardProps) {
  return (
    <Link href={`/policies/${policy.id}`}>
      <Card className="group h-full transition-all duration-200 hover:border-primary/30 hover:shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-2">
                {policy.title}
              </h3>
            </div>
            <Badge 
              variant="outline" 
              className={cn("shrink-0 text-xs font-medium", riskColors[policy.riskLevel])}
            >
              {policy.riskLevel === "critical" && <AlertTriangle className="mr-1 h-3 w-3" />}
              {policy.riskLevel.charAt(0).toUpperCase() + policy.riskLevel.slice(1)} Risk
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {policy.summary}
          </p>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">
              <MapPin className="mr-1 h-3 w-3" />
              {policy.country}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              <Building2 className="mr-1 h-3 w-3" />
              {policy.subIndustry}
            </Badge>
            <Badge variant="outline" className={cn("text-xs", statusColors[policy.status])}>
              {policy.status.charAt(0).toUpperCase() + policy.status.slice(1)}
            </Badge>
          </div>

          <div className="flex items-center gap-4 pt-2 border-t border-border text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Effective: {new Date(policy.effectiveDate).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
