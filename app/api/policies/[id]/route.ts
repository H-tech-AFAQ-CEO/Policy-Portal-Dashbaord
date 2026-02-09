import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const policy = db.prepare('SELECT * FROM Policy WHERE id = ?').get(params.id) as any;

    if (!policy) {
      return NextResponse.json({ error: 'Policy not found' }, { status: 404 });
    }

    // Parse JSON fields
    const parsedPolicy = {
      ...policy,
      stakeholders: JSON.parse(policy.stakeholders || '[]'),
      implications: JSON.parse(policy.implications || '[]'),
      tags: JSON.parse(policy.tags || '[]')
    };

    return NextResponse.json(parsedPolicy);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();

    // Check if policy exists
    const existingPolicy = db.prepare('SELECT * FROM Policy WHERE id = ?').get(params.id) as any;
    if (!existingPolicy) {
      return NextResponse.json({ error: 'Policy not found' }, { status: 404 });
    }

    const updateData = {
      title: body.title,
      country: body.country,
      countryCode: body.countryCode,
      sector: body.sector,
      subIndustry: body.subIndustry,
      category: body.category,
      status: body.status,
      riskLevel: body.riskLevel,
      effectiveDate: body.effectiveDate,
      lastUpdated: new Date().toISOString().split('T')[0],
      summary: body.summary,
      fullText: body.fullText,
      stakeholders: JSON.stringify(Array.isArray(body.stakeholders) ? body.stakeholders : []),
      implications: JSON.stringify(Array.isArray(body.implications) ? body.implications : []),
      tags: JSON.stringify(Array.isArray(body.tags) ? body.tags : [])
    };

    const stmt = db.prepare(`
      UPDATE Policy SET
        title = ?, country = ?, countryCode = ?, sector = ?, subIndustry = ?,
        category = ?, status = ?, riskLevel = ?, effectiveDate = ?, lastUpdated = ?,
        summary = ?, fullText = ?, stakeholders = ?, implications = ?, tags = ?
      WHERE id = ?
    `);

    stmt.run(
      updateData.title,
      updateData.country,
      updateData.countryCode,
      updateData.sector,
      updateData.subIndustry,
      updateData.category,
      updateData.status,
      updateData.riskLevel,
      updateData.effectiveDate,
      updateData.lastUpdated,
      updateData.summary,
      updateData.fullText,
      updateData.stakeholders,
      updateData.implications,
      updateData.tags,
      params.id
    );

    // Return updated policy
    const updatedPolicy = db.prepare('SELECT * FROM Policy WHERE id = ?').get(params.id) as any;
    const parsedPolicy = {
      ...updatedPolicy,
      stakeholders: JSON.parse(updatedPolicy.stakeholders || '[]'),
      implications: JSON.parse(updatedPolicy.implications || '[]'),
      tags: JSON.parse(updatedPolicy.tags || '[]')
    };

    return NextResponse.json(parsedPolicy);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to update policy' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    // Check if policy exists
    const existingPolicy = db.prepare('SELECT * FROM Policy WHERE id = ?').get(params.id) as any;
    if (!existingPolicy) {
      return NextResponse.json({ error: 'Policy not found' }, { status: 404 });
    }

    // Delete the policy
    db.prepare('DELETE FROM Policy WHERE id = ?').run(params.id);

    return NextResponse.json({ message: 'Policy deleted successfully' });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to delete policy' }, { status: 500 });
  }
}