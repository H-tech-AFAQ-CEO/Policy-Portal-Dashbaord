import Link from "next/link"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { caseStudies, policies } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  FileText,
  Building2,
  MapPin,
  Calendar,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  MinusCircle,
} from "lucide-react"

const outcomeConfig = {
  success: {
    color: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    icon: CheckCircle2,
    label: "Success",
  },
  challenge: {
    color: "bg-chart-5/10 text-chart-5 border-chart-5/20",
    icon: AlertCircle,
    label: "Challenge",
  },
  mixed: {
    color: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    icon: MinusCircle,
    label: "Mixed Results",
  },
}

export default function CaseStudiesPage() {
  return (
    <DashboardLayout>
      <DashboardHeader 
        title="Case Studies" 
        description="Real-world examples of regulatory navigation"
      />
      
      <main className="flex-1 overflow-auto p-6">
        {/* Stats */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Case Studies</p>
                  <p className="text-2xl font-bold text-foreground">{caseStudies.length}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/10">
                  <FileText className="h-5 w-5 text-chart-3" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Success Stories</p>
                  <p className="text-2xl font-bold text-chart-2">
                    {caseStudies.filter((cs) => cs.outcome === "success").length}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10">
                  <CheckCircle2 className="h-5 w-5 text-chart-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Companies Featured</p>
                  <p className="text-2xl font-bold text-foreground">
                    {new Set(caseStudies.map((cs) => cs.company)).size}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Case Studies Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((caseStudy) => {
            const outcome = outcomeConfig[caseStudy.outcome]
            const OutcomeIcon = outcome.icon
            const relatedPoliciesList = policies.filter((p) =>
              caseStudy.relatedPolicies.includes(p.id)
            )

            return (
              <Link key={caseStudy.id} href={`/case-studies/${caseStudy.id}`}>
                <Card className="h-full transition-all duration-200 hover:border-primary/30 hover:shadow-md">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className={cn("text-xs", outcome.color)}>
                            <OutcomeIcon className="mr-1 h-3 w-3" />
                            {outcome.label}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                          {caseStudy.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {caseStudy.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">
                        <Building2 className="mr-1 h-3 w-3" />
                        {caseStudy.company}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        <MapPin className="mr-1 h-3 w-3" />
                        {caseStudy.country}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {caseStudy.sector}
                      </Badge>
                    </div>

                    {relatedPoliciesList.length > 0 && (
                      <div className="pt-3 border-t border-border">
                        <p className="text-xs text-muted-foreground mb-2">Related Policies:</p>
                        <div className="space-y-1">
                          {relatedPoliciesList.slice(0, 2).map((policy) => (
                            <div key={policy.id} className="text-xs text-foreground line-clamp-1">
                              {policy.title}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-border text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>Published: {new Date(caseStudy.publishedDate).toLocaleDateString()}</span>
                      </div>
                      <span className="flex items-center gap-1 text-primary font-medium">
                        Read more <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </main>
    </DashboardLayout>
  )
}
