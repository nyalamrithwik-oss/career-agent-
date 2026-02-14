import { NextRequest, NextResponse } from 'next/server';
import { matchCareersAdvanced } from '@/lib/career-engine';
import { careerDatabase } from '@/data/careers';
import { matchCareers } from '@/lib/careers';
import type { TraitScores } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { traitScores, useAdvanced } = await request.json() as {
      traitScores: TraitScores;
      useAdvanced?: boolean;
    };

    if (!traitScores) {
      return NextResponse.json({ error: 'Trait scores required' }, { status: 400 });
    }

    if (useAdvanced) {
      // New multi-dimensional matching (RIASEC + Gardner + Traits)
      const advancedMatches = matchCareersAdvanced(traitScores, careerDatabase).slice(0, 10);
      return NextResponse.json({
        matches: advancedMatches.map(m => ({
          career: {
            title: m.career.title,
            category: m.career.category,
            description: m.career.description,
            salary_range: m.career.salary_range_inr,
            growth_outlook: m.career.growth_outlook,
            required_skills: m.career.required_skills,
            education: m.career.education_path[0],
            education_path: m.career.education_path,
            required_traits: m.career.required_traits,
          },
          score: m.overallScore,
          riasecScore: m.riasecScore,
          gardnerScore: m.gardnerScore,
          traitScore: m.traitScore,
          topAlignedTraits: m.topAlignedTraits,
          topAlignedIntelligences: m.topAlignedIntelligences,
          alignment: Object.fromEntries(
            m.topAlignedTraits.map(t => [t, traitScores[t as keyof TraitScores] || 0])
          ),
        })),
      });
    }

    // Legacy matching (backward compatible)
    const matches = matchCareers(traitScores).slice(0, 5);
    return NextResponse.json({ matches });
  } catch (error) {
    console.error('Career match error:', error);
    return NextResponse.json({ error: 'Failed to match careers' }, { status: 500 });
  }
}
