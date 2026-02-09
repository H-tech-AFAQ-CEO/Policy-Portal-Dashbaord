export const policies = [
  {
    id: "1",
    title: "Healthcare Data Privacy Regulation",
    country: "United States",
    countryCode: "US",
    sector: "Healthcare",
    subIndustry: "Data Management",
    category: "Privacy",
    status: "Active",
    riskLevel: "High",
    effectiveDate: "2023-01-01",
    lastUpdated: "2023-06-01",
    summary: "Regulates the handling of healthcare data to protect patient privacy.",
    fullText: "Full text of the regulation...",
    stakeholders: ["Hospitals", "Pharma Companies", "Patients"],
    implications: ["Increased compliance costs", "Data security requirements"],
    tags: ["privacy", "data", "healthcare"]
  },
  {
    id: "2",
    title: "Medical Device Approval Process",
    country: "European Union",
    countryCode: "EU",
    sector: "Healthcare",
    subIndustry: "Medical Devices",
    category: "Approval",
    status: "Active",
    riskLevel: "Medium",
    effectiveDate: "2022-05-01",
    lastUpdated: "2023-01-01",
    summary: "Streamlines the approval process for medical devices.",
    fullText: "Full text of the regulation...",
    stakeholders: ["Manufacturers", "Regulatory Bodies", "Healthcare Providers"],
    implications: ["Faster market entry", "Stricter testing requirements"],
    tags: ["medical devices", "approval", "regulation"]
  }
];

export const caseStudies = [
  {
    id: "1",
    title: "Successful Implementation of Data Privacy Measures",
    company: "HealthCorp Inc.",
    country: "United States",
    sector: "Healthcare",
    outcome: "success",
    summary: "How HealthCorp adapted to new privacy regulations.",
    keyLessons: ["Early compliance planning", "Staff training"],
    relatedPolicies: ["1"],
    publishedDate: "2023-07-01"
  }
];

export const countryMetrics = [
  {
    id: "1",
    country: "United States",
    countryCode: "US",
    marketOpenness: 85,
    regulatoryBurden: 70,
    policyStability: 80,
    totalPolicies: 150,
    highRiskPolicies: 20
  },
  {
    id: "2",
    country: "European Union",
    countryCode: "EU",
    marketOpenness: 90,
    regulatoryBurden: 75,
    policyStability: 85,
    totalPolicies: 200,
    highRiskPolicies: 30
  }
];

export const aiInsights = [
  {
    id: "1",
    type: "trend",
    title: "Increasing Focus on Data Privacy",
    description: "AI analysis shows growing emphasis on data protection policies.",
    confidence: 85,
    relatedPolicies: ["1"],
    generatedAt: "2023-08-01"
  }
];

export const filterOptions = {
  countries: ["United States", "European Union", "United Kingdom", "Canada", "Australia"],
  sectors: ["Healthcare", "Finance", "Technology", "Energy", "Manufacturing"],
  subIndustries: ["Data Management", "Medical Devices", "Financial Services", "Software Development", "Renewable Energy", "Automotive"],
  categories: ["Privacy", "Approval", "Compliance", "Safety", "Environmental", "Trade"],
  riskLevels: ["low", "medium", "high", "critical"],
  statuses: ["active", "pending", "draft", "archived"]
};