import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import type { Policy } from '@/lib/types';

export async function GET() {
  try {
    const policies = db.prepare('SELECT * FROM Policy').all() as any[];
    // Parse JSON fields
    const parsedPolicies = policies.map(policy => ({
      ...policy,
      stakeholders: JSON.parse(policy.stakeholders || '[]'),
      implications: JSON.parse(policy.implications || '[]'),
      tags: JSON.parse(policy.tags || '[]')
    }));
    return NextResponse.json(parsedPolicies);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Generate new ID using cuid-like format
    const newId = `policy_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const newPolicy = {
      id: newId,
      title: body.title,
      country: body.country,
      countryCode: body.countryCode,
      sector: body.sector,
      subIndustry: body.subIndustry,
      category: body.category,
      status: body.status || 'draft',
      riskLevel: body.riskLevel || 'medium',
      effectiveDate: body.effectiveDate || new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      summary: body.summary,
      fullText: body.fullText || '',
      stakeholders: JSON.stringify(Array.isArray(body.stakeholders) ? body.stakeholders : []),
      implications: JSON.stringify(Array.isArray(body.implications) ? body.implications : []),
      tags: JSON.stringify(Array.isArray(body.tags) ? body.tags : [])
    };

    const stmt = db.prepare(`
      INSERT INTO Policy (id, title, country, countryCode, sector, subIndustry, category, status, riskLevel, effectiveDate, lastUpdated, summary, fullText, stakeholders, implications, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      newPolicy.id,
      newPolicy.title,
      newPolicy.country,
      newPolicy.countryCode,
      newPolicy.sector,
      newPolicy.subIndustry,
      newPolicy.category,
      newPolicy.status,
      newPolicy.riskLevel,
      newPolicy.effectiveDate,
      newPolicy.lastUpdated,
      newPolicy.summary,
      newPolicy.fullText,
      newPolicy.stakeholders,
      newPolicy.implications,
      newPolicy.tags
    );

    // Return the policy with parsed JSON fields
    const responsePolicy = {
      ...newPolicy,
      stakeholders: JSON.parse(newPolicy.stakeholders),
      implications: JSON.parse(newPolicy.implications),
      tags: JSON.parse(newPolicy.tags)
    };

    return NextResponse.json(responsePolicy, { status: 201 });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to create policy' }, { status: 500 });
  }
}