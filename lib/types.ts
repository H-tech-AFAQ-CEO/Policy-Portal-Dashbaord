// Policy Intelligence Portal - Type Definitions

export interface Policy {
  id: string
  title: string
  country: string
  countryCode: string
  sector: string
  subIndustry: string
  category: string
  status: "active" | "pending" | "draft" | "archived"
  riskLevel: "low" | "medium" | "high" | "critical"
  effectiveDate: string
  lastUpdated: string
  summary: string
  fullText: string
  stakeholders: string[]
  implications: string[]
  tags: string[]
}

export interface CaseStudy {
  id: string
  title: string
  company: string
  country: string
  sector: string
  outcome: "success" | "challenge" | "mixed"
  summary: string
  keyLessons: string[]
  relatedPolicies: string[]
  publishedDate: string
}

export interface CountryMetrics {
  country: string
  countryCode: string
  opennessScore: number
  regulatoryBurden: number
  policyStability: number
  totalPolicies: number
  highRiskPolicies: number
}

export interface AIInsight {
  id: string
  type: "risk" | "opportunity" | "trend" | "recommendation"
  title: string
  description: string
  confidence: number
  relatedPolicies: string[]
  generatedAt: string
}

export interface FilterOptions {
  countries: string[]
  sectors: string[]
  subIndustries: string[]
  categories: string[]
  riskLevels: string[]
  statuses: string[]
}

export type SortField = "title" | "country" | "effectiveDate" | "lastUpdated" | "riskLevel"
export type SortDirection = "asc" | "desc"
