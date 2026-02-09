"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { CountryComparisonChart } from "@/components/country-comparison-chart"
import { RiskDistributionChart } from "@/components/risk-distribution-chart"
import { AIInsightsPanel } from "@/components/ai-insights-panel"
import { AIAssistant } from "@/components/ai-assistant"
import { aiInsights, countryMetrics, policies } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Globe,
  Activity,
  Sparkles,
} from "lucide-react"

export default function AnalysisPage() {
  const [activeTab, setActiveTab] = useState("overview")

  const highRiskPolicies = policies.filter(
    (p) => p.riskLevel === "high" || p.riskLevel === "critical"
  )
  const avgOpenness =
    countryMetrics.reduce((acc, m) => acc + m.opennessScore, 0) / countryMetrics.length
  const totalRiskAlerts = aiInsights.filter((i) => i.type === "risk").length

  return (
    <DashboardLayout>
      <DashboardHeader 
        title="AI Analysis" 
        description="AI-powered insights and cross-country comparisons"
      />
      
      <main className="flex-1 overflow-auto p-6">
        {/* Key Metrics */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Markets Analyzed</p>
                  <p className="text-2xl font-bold text-foreground">{countryMetrics.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Market Openness</p>
                  <p className="text-2xl font-bold text-foreground">{avgOpenness.toFixed(0)}%</p>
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
                  <p className="text-sm text-muted-foreground">High Risk Policies</p>
                  <p className="text-2xl font-bold text-chart-5">{highRiskPolicies.length}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-5/10">
                  <AlertTriangle className="h-6 w-6 text-chart-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active AI Alerts</p>
                  <p className="text-2xl font-bold text-foreground">{totalRiskAlerts}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Activity className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">AI Insights</span>
            </TabsTrigger>
            <TabsTrigger value="assistant" className="gap-2">
              <Activity className="h-4 w-4" />
              <span className="hidden sm:inline">AI Assistant</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Charts Row */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-primary" />
                    Market Openness Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CountryComparisonChart />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-chart-5" />
                    Risk Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RiskDistributionChart />
                </CardContent>
              </Card>
            </div>

            {/* Country Metrics Table */}
            <Card>
              <CardHeader>
                <CardTitle>Country Policy Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="pb-3 text-left font-medium text-muted-foreground">Country</th>
                        <th className="pb-3 text-center font-medium text-muted-foreground">Openness</th>
                        <th className="pb-3 text-center font-medium text-muted-foreground">Reg. Burden</th>
                        <th className="pb-3 text-center font-medium text-muted-foreground">Stability</th>
                        <th className="pb-3 text-center font-medium text-muted-foreground">Policies</th>
                        <th className="pb-3 text-center font-medium text-muted-foreground">High Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      {countryMetrics.map((metric) => (
                        <tr key={metric.country} className="border-b border-border last:border-0">
                          <td className="py-3 font-medium text-foreground">{metric.country}</td>
                          <td className="py-3 text-center">
                            <Badge
                              variant="outline"
                              className={
                                metric.opennessScore >= 80
                                  ? "bg-chart-2/10 text-chart-2 border-chart-2/20"
                                  : metric.opennessScore >= 60
                                    ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                                    : "bg-chart-5/10 text-chart-5 border-chart-5/20"
                              }
                            >
                              {metric.opennessScore}%
                            </Badge>
                          </td>
                          <td className="py-3 text-center">
                            <Badge
                              variant="outline"
                              className={
                                metric.regulatoryBurden <= 60
                                  ? "bg-chart-2/10 text-chart-2 border-chart-2/20"
                                  : metric.regulatoryBurden <= 70
                                    ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                                    : "bg-chart-5/10 text-chart-5 border-chart-5/20"
                              }
                            >
                              {metric.regulatoryBurden}%
                            </Badge>
                          </td>
                          <td className="py-3 text-center">
                            <Badge
                              variant="outline"
                              className={
                                metric.policyStability >= 80
                                  ? "bg-chart-2/10 text-chart-2 border-chart-2/20"
                                  : metric.policyStability >= 60
                                    ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                                    : "bg-chart-5/10 text-chart-5 border-chart-5/20"
                              }
                            >
                              {metric.policyStability}%
                            </Badge>
                          </td>
                          <td className="py-3 text-center text-foreground">{metric.totalPolicies}</td>
                          <td className="py-3 text-center">
                            {metric.highRiskPolicies > 0 ? (
                              <Badge variant="outline" className="bg-chart-5/10 text-chart-5 border-chart-5/20">
                                {metric.highRiskPolicies}
                              </Badge>
                            ) : (
                              <span className="text-muted-foreground">0</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights">
            <AIInsightsPanel insights={aiInsights} />
          </TabsContent>

          <TabsContent value="assistant">
            <AIAssistant />
          </TabsContent>
        </Tabs>
      </main>
    </DashboardLayout>
  )
}
