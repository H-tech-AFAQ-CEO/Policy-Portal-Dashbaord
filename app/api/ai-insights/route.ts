import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const aiInsights = db.prepare('SELECT * FROM AIInsight').all() as any[];
    // Parse JSON fields
    const parsedInsights = aiInsights.map(insight => ({
      ...insight,
      relatedPolicies: JSON.parse(insight.relatedPolicies || '[]')
    }));
    return NextResponse.json(parsedInsights);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}