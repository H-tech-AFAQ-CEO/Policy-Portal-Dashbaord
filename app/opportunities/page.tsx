"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { AIInsight, Policy } from "@/lib/types"
import { TrendingUp, Target, Lightbulb, DollarSign } from "lucide-react"

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<AIInsight[]>([])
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
          setOpportunities(insightsData.filter((i: AIInsight) => i.type === 'opportunity'))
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

  const activePolicies = policies.filter(p => p.status.toLowerCase() === 'active')
  const draftPolicies = policies.filter(p => p.status.toLowerCase() === 'draft')

  if (loading) {
    return (
      <DashboardLayout>
        <DashboardHeader title="Opportunities" description="Market opportunities and strategic advantages" />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading opportunities...</div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Opportunities"
        description="Market opportunities and strategic advantages for policy navigation"
      />

      <main className="flex-1 overflow-auto p-6">
        {/* Stats Cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Market Opportunities</p>
                  <p className="text-2xl font-bold text-chart-2">{opportunities.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/10">
                  <TrendingUp className="h-6 w-6 text-chart-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Policies</p>
                  <p className="text-2xl font-bold text-foreground">{activePolicies.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Draft Policies</p>
                  <p className="text-2xl font-bold text-muted-foreground">{draftPolicies.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted/50">
                  <Lightbulb className="h-6 w-6 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Confidence</p>
                  <p className="text-2xl font-bold text-chart-3">
                    {opportunities.length > 0
                      ? Math.round(opportunities.reduce((acc, opp) => acc + opp.confidence, 0) / opportunities.length)
                      : 0}%
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10">
                  <DollarSign className="h-6 w-6 text-chart-3" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Opportunities List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-chart-2" />
              Market Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {opportunities.map((opportunity) => (
                <div key={opportunity.id} className="flex gap-4 p-6 border border-border rounded-lg bg-gradient-to-r from-chart-2/5 to-transparent">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-chart-2/10">
                    <TrendingUp className="h-6 w-6 text-chart-2" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className="bg-chart-2/10 text-chart-2 border-chart-2/20">
                        Opportunity
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {opportunity.confidence}% confidence
                      </Badge>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {opportunity.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {opportunity.description}
                    </p>
                    {opportunity.relatedPolicies && opportunity.relatedPolicies.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="text-sm text-muted-foreground">Related policies:</span>
                        {opportunity.relatedPolicies.slice(0, 3).map((policyId) => {
                          const policy = policies.find(p => p.id === policyId)
                          return policy ? (
                            <Badge key={policyId} variant="secondary" className="text-xs">
                              {policy.title.length > 30 ? policy.title.substring(0, 30) + '...' : policy.title}
                            </Badge>
                          ) : null
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {opportunities.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">No opportunities identified</h3>
                  <p>AI analysis hasn't identified any market opportunities at this time.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </DashboardLayout>
  )
}