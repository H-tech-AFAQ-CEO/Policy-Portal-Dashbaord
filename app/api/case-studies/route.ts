import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const caseStudies = db.prepare('SELECT * FROM CaseStudy').all() as any[];
    // Parse JSON fields
    const parsedCaseStudies = caseStudies.map(caseStudy => ({
      ...caseStudy,
      keyLessons: JSON.parse(caseStudy.keyLessons || '[]'),
      relatedPolicies: JSON.parse(caseStudy.relatedPolicies || '[]')
    }));
    return NextResponse.json(parsedCaseStudies);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}