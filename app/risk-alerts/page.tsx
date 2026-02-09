"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { AIInsight, Policy } from "@/lib/types"
import { AlertTriangle, Shield, Clock, TrendingUp } from "lucide-react"

export default function RiskAlertsPage() {
  const [riskInsights, setRiskInsights] = useState<AIInsight[]>([])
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
          setRiskInsights(insightsData.filter((i: AIInsight) => i.type === 'risk'))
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

  const highRiskPolicies = policies.filter(p =>
    p.riskLevel === 'high' || p.riskLevel === 'critical'
  )

  const criticalPolicies = policies.filter(p => p.riskLevel === 'critical')

  if (loading) {
    return (
      <DashboardLayout>
        <DashboardHeader title="Risk Alerts" description="Critical policy risks and compliance alerts" />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading risk alerts...</div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Risk Alerts"
        description="Critical policy risks and compliance alerts requiring immediate attention"
      />

      <main className="flex-1 overflow-auto p-6">
        {/* Critical Alerts */}
        <div className="mb-6 space-y-4">
          {criticalPolicies.length > 0 && (
            <Alert className="border-destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Critical Risk Alert:</strong> {criticalPolicies.length} policy(ies) require immediate attention
              </AlertDescription>
            </Alert>
          )}
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Critical Policies</p>
                  <p className="text-2xl font-bold text-destructive">{criticalPolicies.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">High Risk Policies</p>
                  <p className="text-2xl font-bold text-chart-5">{highRiskPolicies.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-5/10">
                  <Shield className="h-6 w-6 text-chart-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Risk Alerts</p>
                  <p className="text-2xl font-bold text-foreground">{riskInsights.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Reviews</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {policies.filter(p => p.status.toLowerCase() === 'pending').length}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500/10">
                  <TrendingUp className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Risk Insights */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Risk Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {riskInsights.map((insight) => (
                  <div key={insight.id} className="flex gap-3 p-4 border border-border rounded-lg">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="destructive" className="text-xs">
                          Risk Alert
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {insight.confidence}% confidence
                        </span>
                      </div>
                      <h4 className="text-sm font-medium text-foreground">
                        {insight.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {insight.description}
                      </p>
                    </div>
                  </div>
                ))}
                {riskInsights.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No active risk alerts at this time.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-chart-5" />
                High Risk Policies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {highRiskPolicies.map((policy) => (
                  <div key={policy.id} className="flex gap-3 p-4 border border-border rounded-lg">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-5/10">
                      <Shield className="h-5 w-5 text-chart-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="bg-chart-5/10 text-chart-5 border-chart-5/20">
                          {policy.riskLevel === 'critical' ? 'Critical' : 'High'} Risk
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {policy.country}
                        </Badge>
                      </div>
                      <h4 className="text-sm font-medium text-foreground">
                        {policy.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {policy.summary}
                      </p>
                    </div>
                  </div>
                ))}
                {highRiskPolicies.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No high-risk policies identified.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </DashboardLayout>
  )
}