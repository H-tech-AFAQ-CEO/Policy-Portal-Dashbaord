"use client"

import type { AIInsight } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Lightbulb,
  Clock,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { policies } from "@/lib/data"

interface AIInsightsPanelProps {
  insights: AIInsight[]
}

const insightIcons = {
  risk: AlertTriangle,
  opportunity: TrendingUp,
  trend: BarChart3,
  recommendation: Lightbulb,
}

const insightColors = {
  risk: {
    bg: "bg-chart-5/10",
    text: "text-chart-5",
    border: "border-chart-5/20",
  },
  opportunity: {
    bg: "bg-chart-2/10",
    text: "text-chart-2",
    border: "border-chart-2/20",
  },
  trend: {
    bg: "bg-chart-1/10",
    text: "text-chart-1",
    border: "border-chart-1/20",
  },
  recommendation: {
    bg: "bg-chart-3/10",
    text: "text-chart-3",
    border: "border-chart-3/20",
  },
}

export function AIInsightsPanel({ insights }: AIInsightsPanelProps) {
  const sortedInsights = [...insights].sort((a, b) => b.confidence - a.confidence)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(["risk", "opportunity", "trend", "recommendation"] as const).map((type) => {
          const count = insights.filter((i) => i.type === type).length
          const Icon = insightIcons[type]
          const colors = insightColors[type]
          return (
            <Card key={type}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground capitalize">{type}s</p>
                    <p className="text-2xl font-bold text-foreground">{count}</p>
                  </div>
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", colors.bg)}>
                    <Icon className={cn("h-5 w-5", colors.text)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Insights List */}
      <div className="grid gap-4 lg:grid-cols-2">
        {sortedInsights.map((insight) => {
          const Icon = insightIcons[insight.type]
          const colors = insightColors[insight.type]
          const relatedPoliciesList = policies.filter((p) =>
            insight.relatedPolicies.includes(p.id)
          )

          return (
            <Card key={insight.id} className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", colors.bg)}>
                    <Icon className={cn("h-5 w-5", colors.text)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={cn("text-xs capitalize", colors.border, colors.text)}>
                        {insight.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(insight.generatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <CardTitle className="text-base leading-tight">{insight.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {insight.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Confidence Score</span>
                    <span className="font-medium text-foreground">{insight.confidence}%</span>
                  </div>
                  <Progress value={insight.confidence} className="h-2" />
                </div>

                {relatedPoliciesList.length > 0 && (
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs font-medium text-muted-foreground mb-2">Related Policies</p>
                    <div className="space-y-2">
                      {relatedPoliciesList.slice(0, 2).map((policy) => (
                        <Link key={policy.id} href={`/policies/${policy.id}`}>
                          <div className="flex items-center justify-between rounded-md border border-border p-2 text-sm transition-colors hover:bg-secondary">
                            <span className="text-foreground line-clamp-1">{policy.title}</span>
                            <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
