import { notFound } from "next/navigation"
import Link from "next/link"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { policies, caseStudies } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Building2,
  AlertTriangle,
  Users,
  FileText,
  Tag,
  ExternalLink,
  Clock,
} from "lucide-react"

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

export default async function PolicyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const policy = policies.find((p) => p.id === id)

  if (!policy) {
    notFound()
  }

  const relatedCaseStudies = caseStudies.filter((cs) =>
    cs.relatedPolicies.includes(policy.id)
  )

  const relatedPolicies = policies
    .filter(
      (p) =>
        p.id !== policy.id &&
        (p.country === policy.country ||
          p.category === policy.category ||
          p.subIndustry === policy.subIndustry)
    )
    .slice(0, 3)

  return (
    <DashboardLayout>
      <DashboardHeader 
        title={policy.title}
        description={`${policy.country} - ${policy.category}`}
      />
      
      <main className="flex-1 overflow-auto p-6">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/policies">
            <Button variant="ghost" size="sm" className="gap-2 -ml-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Policies
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge
                    variant="outline"
                    className={cn("text-xs font-medium", riskColors[policy.riskLevel])}
                  >
                    {policy.riskLevel === "critical" && (
                      <AlertTriangle className="mr-1 h-3 w-3" />
                    )}
                    {policy.riskLevel.charAt(0).toUpperCase() + policy.riskLevel.slice(1)} Risk
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn("text-xs font-medium", statusColors[policy.status])}
                  >
                    {policy.status.charAt(0).toUpperCase() + policy.status.slice(1)}
                  </Badge>
                </div>
                <CardTitle className="text-2xl leading-tight">{policy.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Meta Info */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">{policy.country}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">{policy.subIndustry}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">
                      {new Date(policy.effectiveDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Updated {new Date(policy.lastUpdated).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <Separator />

                {/* Summary */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Summary</h3>
                  <p className="text-muted-foreground leading-relaxed">{policy.summary}</p>
                </div>

                {/* Category & Sector */}
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    <FileText className="mr-1 h-3 w-3" />
                    {policy.category}
                  </Badge>
                  <Badge variant="secondary">{policy.sector}</Badge>
                  <Badge variant="secondary">{policy.subIndustry}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Implications Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-chart-3" />
                  Key Implications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {policy.implications.map((implication, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-chart-3/10 text-xs font-medium text-chart-3">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{implication}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Stakeholders Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Key Stakeholders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {policy.stakeholders.map((stakeholder) => (
                    <Badge key={stakeholder} variant="outline" className="text-sm">
                      {stakeholder}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Related Case Studies */}
            {relatedCaseStudies.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-accent" />
                    Related Case Studies
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedCaseStudies.map((cs) => (
                    <Link key={cs.id} href={`/case-studies/${cs.id}`}>
                      <div className="rounded-lg border border-border p-4 transition-colors hover:border-primary/30 hover:bg-secondary/50">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="font-medium text-foreground">{cs.title}</h4>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {cs.company} - {cs.country}
                            </p>
                          </div>
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Tag className="h-5 w-5 text-muted-foreground" />
                  Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {policy.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Related Policies */}
            {relatedPolicies.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Related Policies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {relatedPolicies.map((rp) => (
                    <Link key={rp.id} href={`/policies/${rp.id}`}>
                      <div className="rounded-lg border border-border p-3 transition-colors hover:border-primary/30">
                        <h4 className="text-sm font-medium text-foreground line-clamp-2">
                          {rp.title}
                        </h4>
                        <div className="mt-2 flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {rp.country}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={cn("text-xs", riskColors[rp.riskLevel])}
                          >
                            {rp.riskLevel}
                          </Badge>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/analysis" className="block">
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <ExternalLink className="h-4 w-4" />
                    View in AI Analysis
                  </Button>
                </Link>
                <Link href="/admin" className="block">
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <FileText className="h-4 w-4" />
                    Edit Policy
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
