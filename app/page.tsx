"use client"

import Link from "next/link"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useState, useEffect } from "react"
import type { Policy, AIInsight, CountryMetrics } from "@/lib/types"
import {
  Database,
  BarChart3,
  FileText,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Globe,
  Shield,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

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

export default function HomePage() {
  const [policies, setPolicies] = useState<Policy[]>([])
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([])
  const [countryMetrics, setCountryMetrics] = useState<CountryMetrics[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [policiesRes, insightsRes] = await Promise.all([
          fetch('/api/policies'),
          fetch('/api/ai-insights')
        ])

        if (policiesRes.ok) {
          const policiesData = await policiesRes.json()
          setPolicies(policiesData)
        }

        if (insightsRes.ok) {
          const insightsData = await insightsRes.json()
          setAiInsights(insightsData)
        }

        // Set static country metrics for now
        setCountryMetrics([
          {
            id: "1",
            country: "United States",
            countryCode: "US",
            opennessScore: 85,
            regulatoryBurden: 70,
            policyStability: 80,
            totalPolicies: 0, // Will be updated after policies load
            highRiskPolicies: 0
          },
          {
            id: "2",
            country: "European Union",
            countryCode: "EU",
            opennessScore: 90,
            regulatoryBurden: 75,
            policyStability: 85,
            totalPolicies: 0,
            highRiskPolicies: 0
          }
        ])
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Update country metrics when policies change
  useEffect(() => {
    setCountryMetrics(prev => prev.map(metric => ({
      ...metric,
      totalPolicies: policies.length,
      highRiskPolicies: policies.filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical').length
    })))
  }, [policies])

  const recentPolicies = policies.slice(0, 4)
  const topInsights = aiInsights.slice(0, 4)
  const highRiskCount = policies.filter((p) => p.riskLevel === "high" || p.riskLevel === "critical").length
  const activeCount = policies.filter((p) => p.status.toLowerCase() === "active").length
  const pendingCount = policies.filter((p) => p.status.toLowerCase() === "pending").length

  if (loading) {
    return (
      <DashboardLayout>
        <DashboardHeader
          title="Dashboard"
          description="Overview of policy intelligence and insights"
        />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading dashboard...</div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <DashboardHeader 
        title="Dashboard" 
        description="Overview of policy intelligence and insights"
      />
      
      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Policies
                </CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{policies.length}</div>
                <div className="flex items-center gap-1 text-xs text-chart-2">
                  <ArrowUpRight className="h-3 w-3" />
                  <span>+2 this month</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Markets Covered
                </CardTitle>
                <Globe className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{countryMetrics.length}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <span>Active monitoring</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Policies
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-2">{activeCount}</div>
                <Progress value={(activeCount / policies.length) * 100} className="mt-2 h-1" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  High Risk Alerts
                </CardTitle>
                <AlertTriangle className="h-4 w-4 text-chart-5" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-5">{highRiskCount}</div>
                <div className="flex items-center gap-1 text-xs text-chart-5">
                  <ArrowDownRight className="h-3 w-3" />
                  <span>-1 from last week</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-7">
            {/* Recent Policies */}
            <Card className="lg:col-span-4">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Policies</CardTitle>
                <Link href="/policies">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View all <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPolicies.map((policy) => (
                    <Link key={policy.id} href={`/policies/${policy.id}`} className="block">
                      <div className="flex items-start justify-between gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="secondary" className="text-xs">
                              {policy.country}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {policy.subIndustry}
                            </Badge>
                          </div>
                          <h3 className="font-medium text-foreground line-clamp-1">
                            {policy.title}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                            {policy.summary}
                          </p>
                        </div>
                        {(policy.riskLevel === "high" || policy.riskLevel === "critical") && (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chart-5/10">
                            <Shield className="h-4 w-4 text-chart-5" />
                          </div>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="lg:col-span-3">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>AI Insights</CardTitle>
                <Link href="/analysis">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View all <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topInsights.map((insight) => {
                    const Icon = insightIcons[insight.type]
                    return (
                      <div key={insight.id} className="flex gap-3">
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary ${insightColors[insight.type]}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <Badge variant="outline" className="text-xs capitalize">
                              {insight.type}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {insight.confidence}%
                            </span>
                          </div>
                          <h4 className="text-sm font-medium text-foreground line-clamp-1">
                            {insight.title}
                          </h4>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Market Overview */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Market Snapshot</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {countryMetrics.slice(0, 5).map((metric) => (
                    <div key={metric.country} className="flex items-center gap-4">
                      <div className="w-24 text-sm font-medium">{metric.country}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">Market Openness</span>
                          <span className="text-xs font-medium">{metric.marketOpenness}%</span>
                        </div>
                        <Progress value={metric.marketOpenness} className="h-2" />
                      </div>
                      <Badge 
                        variant={metric.regulatoryBurden > 70 ? "destructive" : metric.regulatoryBurden > 40 ? "secondary" : "default"}
                        className="w-20 justify-center"
                      >
                        {metric.regulatoryBurden > 70 ? "High" : metric.regulatoryBurden > 40 ? "Medium" : "Low"} Risk
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/policies" className="block">
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <Database className="h-4 w-4" />
                    Browse Policy Database
                  </Button>
                </Link>
                <Link href="/analysis" className="block">
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <BarChart3 className="h-4 w-4" />
                    View AI Analysis
                  </Button>
                </Link>
                <Link href="/case-studies" className="block">
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <FileText className="h-4 w-4" />
                    Read Case Studies
                  </Button>
                </Link>
                <Link href="/admin?action=new" className="block">
                  <Button className="w-full justify-start gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Add New Policy
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </DashboardLayout>
  )
}
