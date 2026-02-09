import { db } from '../lib/db'
import { policies, caseStudies, countryMetrics, aiInsights } from '../lib/data'

function main() {
  console.log('Seeding database...')

  // Seed policies
  const insertPolicy = db.prepare(`
    INSERT INTO Policy (id, title, country, countryCode, sector, subIndustry, category, status, riskLevel, effectiveDate, lastUpdated, summary, fullText, stakeholders, implications, tags)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  for (const policy of policies) {
    insertPolicy.run(
      policy.id,
      policy.title,
      policy.country,
      policy.countryCode,
      policy.sector,
      policy.subIndustry,
      policy.category,
      policy.status,
      policy.riskLevel,
      policy.effectiveDate,
      policy.lastUpdated,
      policy.summary,
      policy.fullText,
      JSON.stringify(policy.stakeholders),
      JSON.stringify(policy.implications),
      JSON.stringify(policy.tags)
    )
  }

  // Seed case studies
  const insertCaseStudy = db.prepare(`
    INSERT INTO CaseStudy (id, title, company, country, sector, outcome, summary, keyLessons, relatedPolicies, publishedDate)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  for (const caseStudy of caseStudies) {
    insertCaseStudy.run(
      caseStudy.id,
      caseStudy.title,
      caseStudy.company,
      caseStudy.country,
      caseStudy.sector,
      caseStudy.outcome,
      caseStudy.summary,
      JSON.stringify(caseStudy.keyLessons),
      JSON.stringify(caseStudy.relatedPolicies),
      caseStudy.publishedDate
    )
  }

  // Seed country metrics
  const insertCountryMetrics = db.prepare(`
    INSERT INTO CountryMetrics (id, country, countryCode, marketOpenness, regulatoryBurden, policyStability, totalPolicies, highRiskPolicies)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `)
  for (const metric of countryMetrics) {
    insertCountryMetrics.run(
      metric.id,
      metric.country,
      metric.countryCode,
      metric.marketOpenness,
      metric.regulatoryBurden,
      metric.policyStability,
      metric.totalPolicies,
      metric.highRiskPolicies
    )
  }

  // Seed AI insights
  const insertAIInsight = db.prepare(`
    INSERT INTO AIInsight (id, type, title, description, confidence, relatedPolicies, generatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  for (const insight of aiInsights) {
    insertAIInsight.run(
      insight.id,
      insight.type,
      insight.title,
      insight.description,
      insight.confidence,
      JSON.stringify(insight.relatedPolicies),
      insight.generatedAt
    )
  }

  console.log('Seeding completed.')
}

main()