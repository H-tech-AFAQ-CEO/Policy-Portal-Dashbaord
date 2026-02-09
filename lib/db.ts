import Database from 'better-sqlite3'

const db = new Database('./dev.db')

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS Policy (
    id TEXT PRIMARY KEY,
    title TEXT,
    country TEXT,
    countryCode TEXT,
    sector TEXT,
    subIndustry TEXT,
    category TEXT,
    status TEXT,
    riskLevel TEXT,
    effectiveDate TEXT,
    lastUpdated TEXT,
    summary TEXT,
    fullText TEXT,
    stakeholders TEXT,
    implications TEXT,
    tags TEXT
  );

  CREATE TABLE IF NOT EXISTS CaseStudy (
    id TEXT PRIMARY KEY,
    title TEXT,
    company TEXT,
    country TEXT,
    sector TEXT,
    outcome TEXT,
    summary TEXT,
    keyLessons TEXT,
    relatedPolicies TEXT,
    publishedDate TEXT
  );

  CREATE TABLE IF NOT EXISTS CountryMetrics (
    id TEXT PRIMARY KEY,
    country TEXT,
    countryCode TEXT,
    marketOpenness INTEGER,
    regulatoryBurden INTEGER,
    policyStability INTEGER,
    totalPolicies INTEGER,
    highRiskPolicies INTEGER
  );

  CREATE TABLE IF NOT EXISTS AIInsight (
    id TEXT PRIMARY KEY,
    type TEXT,
    title TEXT,
    description TEXT,
    confidence INTEGER,
    relatedPolicies TEXT,
    generatedAt TEXT
  );
`)

export { db }