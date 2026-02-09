"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { AIInsightsPanel } from "@/components/ai-insights-panel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { AIInsight } from "@/lib/types"
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb, BarChart3 } from "lucide-react"

const insightIcons = {
  risk: AlertTriangle,
  opportunity: TrendingUp,
  trend: BarChart3,
  recommendation: Lightbulb,
} as const

const insightColors = {
  risk: "text-chart-5",
  opportunity: "text-chart-2",
  trend: "text-chart-1",
  recommendation: "text-chart-3",
} as const

export default function InsightsPage() {
  const [insights, setInsights] = useState<AIInsight[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const response = await fetch('/api/ai-insights')
        if (response.ok) {
          const data = await response.json()
          setInsights(data)
        }
      } catch (error) {
        console.error('Failed to fetch insights:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchInsights()
  }, [])

  const insightsByType = {
    risk: insights.filter(i => i.type === 'risk'),
    opportunity: insights.filter(i => i.type === 'opportunity'),
    trend: insights.filter(i => i.type === 'trend'),
    recommendation: insights.filter(i => i.type === 'recommendation')
  }

  if (loading) {
    return (
      <DashboardLayout>
        <DashboardHeader title="AI Insights" description="Comprehensive AI-powered policy intelligence" />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading insights...</div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <DashboardHeader
        title="AI Insights"
        description="Comprehensive AI-powered policy intelligence and analysis"
      />

      <main className="flex-1 overflow-auto p-6">
        {/* Stats Overview */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(insightsByType).map(([type, typeInsights]) => {
            const Icon = insightIcons[type as keyof typeof insightIcons]
            const color = insightColors[type as keyof typeof insightColors]
            return (
              <Card key={type}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground capitalize">{type} Insights</p>
                      <p className="text-2xl font-bold text-foreground">{typeInsights.length}</p>
                    </div>
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-secondary ${color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* All Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              All AI Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AIInsightsPanel insights={insights} />
          </CardContent>
        </Card>
      </main>
    </DashboardLayout>
  )
}