"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { AIInsight, Policy } from "@/lib/types"
import { BarChart3, TrendingUp, Globe, Activity } from "lucide-react"

export default function MarketTrendsPage() {
  const [trends, setTrends] = useState<AIInsight[]>([])
  const [policies, setPolicies] = useState<Policy[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [insightsRes, policiesRes] = await Promise.all([
          fetch('/api/ai-insights'),
          fetch('/api/policies')
        ])

        if (insightsRes.ok) {
          const insightsData = await insightsRes.json()
          setTrends(insightsData.filter((i: AIInsight) => i.type === 'trend'))
        }

        if (policiesRes.ok) {
          const policiesData = await policiesRes.json()
          setPolicies(policiesData)
        }
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Calculate trend metrics
  const sectors = [...new Set(policies.map(p => p.sector))]
  const countries = [...new Set(policies.map(p => p.country))]
  const recentPolicies = policies.filter(p => {
    const policyDate = new Date(p.lastUpdated)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    return policyDate > thirtyDaysAgo
  })

  if (loading) {
    return (
      <DashboardLayout>
        <DashboardHeader title="Market Trends" description="Policy trends and market analysis" />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading market trends...</div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Market Trends"
        description="Policy trends and market analysis insights"
      />

      <main className="flex-1 overflow-auto p-6">
        {/* Stats Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Trends</p>
                  <p className="text-2xl font-bold text-chart-1">{trends.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-1/10">
                  <BarChart3 className="h-6 w-6 text-chart-1" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Sectors Tracked</p>
                  <p className="text-2xl font-bold text-foreground">{sectors.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Markets Covered</p>
                  <p className="text-2xl font-bold text-foreground">{countries.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10">
                  <Globe className="h-6 w-6 text-chart-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Recent Updates</p>
                  <p className="text-2xl font-bold text-chart-3">{recentPolicies.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10">
                  <TrendingUp className="h-6 w-6 text-chart-3" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trends Analysis */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-chart-1" />
                Policy Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trends.map((trend) => (
                  <div key={trend.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="bg-chart-1/10 text-chart-1 border-chart-1/20">
                        Trend Analysis
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {trend.confidence}% confidence
                      </Badge>
                    </div>
                    <h4 className="font-medium text-foreground mb-2">
                      {trend.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {trend.description}
                    </p>
                  </div>
                ))}
                {trends.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No trend analysis available at this time.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Sector Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sectors.map((sector) => {
                  const sectorPolicies = policies.filter(p => p.sector === sector)
                  const percentage = (sectorPolicies.length / policies.length) * 100
                  return (
                    <div key={sector} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{sector}</span>
                        <span className="text-muted-foreground">
                          {sectorPolicies.length} policies ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-chart-3" />
              Recent Policy Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPolicies.slice(0, 5).map((policy) => (
                <div key={policy.id} className="flex items-center gap-4 p-3 border border-border rounded-lg">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-3/10">
                    <Activity className="h-5 w-5 text-chart-3" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {policy.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {policy.country} • {policy.sector} • Updated {new Date(policy.lastUpdated).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {policy.status}
                  </Badge>
                </div>
              ))}
              {recentPolicies.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No recent policy activity.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </DashboardLayout>
  )
}