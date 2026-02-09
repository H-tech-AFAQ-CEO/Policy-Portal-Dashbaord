import { notFound } from "next/navigation"
import Link from "next/link"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { caseStudies, policies } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  Building2,
  MapPin,
  Calendar,
  CheckCircle2,
  AlertCircle,
  MinusCircle,
  Lightbulb,
  FileText,
  ExternalLink,
  ChevronRight,
} from "lucide-react"

const outcomeConfig = {
  success: {
    color: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    bgColor: "bg-chart-2",
    icon: CheckCircle2,
    label: "Success",
    description: "This case study demonstrates a successful approach to regulatory navigation.",
  },
  challenge: {
    color: "bg-chart-5/10 text-chart-5 border-chart-5/20",
    bgColor: "bg-chart-5",
    icon: AlertCircle,
    label: "Challenge",
    description: "This case study highlights significant challenges and lessons learned.",
  },
  mixed: {
    color: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    bgColor: "bg-chart-3",
    icon: MinusCircle,
    label: "Mixed Results",
    description: "This case study shows both successes and areas for improvement.",
  },
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const caseStudy = caseStudies.find((cs) => cs.id === id)

  if (!caseStudy) {
    notFound()
  }

  const outcome = outcomeConfig[caseStudy.outcome]
  const OutcomeIcon = outcome.icon
  const relatedPoliciesList = policies.filter((p) =>
    caseStudy.relatedPolicies.includes(p.id)
  )

  const otherCaseStudies = caseStudies
    .filter((cs) => cs.id !== caseStudy.id)
    .slice(0, 3)

  return (
    <DashboardLayout>
      <DashboardHeader 
        title={caseStudy.title}
        description={`${caseStudy.company} - ${caseStudy.country}`}
      />
      
      <main className="flex-1 overflow-auto p-6">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/case-studies">
            <Button variant="ghost" size="sm" className="gap-2 -ml-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Case Studies
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className={cn("text-xs", outcome.color)}>
                    <OutcomeIcon className="mr-1 h-3 w-3" />
                    {outcome.label}
                  </Badge>
                </div>
                <CardTitle className="text-2xl leading-tight">{caseStudy.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Meta Info */}
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">{caseStudy.company}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">{caseStudy.country}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Published {new Date(caseStudy.publishedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <Separator />

                {/* Outcome Banner */}
                <div className={cn("rounded-lg p-4", outcome.color.replace("text-", "bg-").replace("/10", "/5"))}>
                  <div className="flex items-start gap-3">
                    <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full", outcome.color)}>
                      <OutcomeIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Case Outcome: {outcome.label}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{outcome.description}</p>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Overview</h3>
                  <p className="text-muted-foreground leading-relaxed">{caseStudy.summary}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{caseStudy.sector}</Badge>
                  <Badge variant="outline">{caseStudy.country}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Key Lessons Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-chart-3" />
                  Key Lessons Learned
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {caseStudy.keyLessons.map((lesson, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-chart-3/10 text-xs font-medium text-chart-3">
                        {index + 1}
                      </span>
                      <span className="text-foreground leading-relaxed">{lesson}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Related Policies */}
            {relatedPoliciesList.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Related Policies
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {relatedPoliciesList.map((policy) => (
                    <Link key={policy.id} href={`/policies/${policy.id}`}>
                      <div className="rounded-lg border border-border p-4 transition-colors hover:border-primary/30 hover:bg-secondary/50">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground">{policy.title}</h4>
                            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                              {policy.summary}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              <Badge variant="outline" className="text-xs">
                                {policy.country}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {policy.category}
                              </Badge>
                            </div>
                          </div>
                          <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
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
            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-muted-foreground" />
                  Company Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Company</p>
                  <p className="font-medium text-foreground">{caseStudy.company}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Market</p>
                  <p className="font-medium text-foreground">{caseStudy.country}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Sector</p>
                  <p className="font-medium text-foreground">{caseStudy.sector}</p>
                </div>
              </CardContent>
            </Card>

            {/* Other Case Studies */}
            {otherCaseStudies.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">More Case Studies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {otherCaseStudies.map((cs) => {
                    const csOutcome = outcomeConfig[cs.outcome]
                    return (
                      <Link key={cs.id} href={`/case-studies/${cs.id}`}>
                        <div className="rounded-lg border border-border p-3 transition-colors hover:border-primary/30">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className={cn("text-xs", csOutcome.color)}>
                              {csOutcome.label}
                            </Badge>
                          </div>
                          <h4 className="text-sm font-medium text-foreground line-clamp-2">
                            {cs.title}
                          </h4>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {cs.company} - {cs.country}
                          </p>
                        </div>
                      </Link>
                    )
                  })}
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/policies" className="block">
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <FileText className="h-4 w-4" />
                    Browse All Policies
                  </Button>
                </Link>
                <Link href="/analysis" className="block">
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                    <ExternalLink className="h-4 w-4" />
                    View AI Analysis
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
