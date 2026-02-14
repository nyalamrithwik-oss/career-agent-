'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useAuth } from '@/hooks/useAuth';
import { useAppStore } from '@/store';
import { useRouter } from 'next/navigation';
import { matchCareersAdvanced } from '@/lib/career-engine/matcher';
import { calculateRiasec, getHollandCode, RIASEC_LABELS } from '@/lib/career-engine/riasec';
import { calculateGardner, getTopIntelligences, GARDNER_LABELS } from '@/lib/career-engine/gardner';
import { calculateBigFive, BIGFIVE_LABELS, getPersonalitySummary } from '@/lib/career-engine/bigfive';
import { careerDatabase } from '@/data/careers';
import { getPlanLimits } from '@/lib/razorpay';
import type { TraitScores, RiasecScores, GardnerScores, BigFiveScores } from '@/types';

const traitLabels: Record<keyof TraitScores, { label: string; emoji: string; color: string }> = {
  analytical: { label: 'Analytical Thinking', emoji: '🧠', color: 'bg-blue-500' },
  creative: { label: 'Creativity', emoji: '🎨', color: 'bg-pink-500' },
  leadership: { label: 'Leadership', emoji: '👑', color: 'bg-amber-500' },
  empathy: { label: 'Empathy', emoji: '💚', color: 'bg-emerald-500' },
  technical: { label: 'Technical Skills', emoji: '⚙️', color: 'bg-cyan-500' },
  communication: { label: 'Communication', emoji: '💬', color: 'bg-violet-500' },
  adaptability: { label: 'Adaptability', emoji: '🔄', color: 'bg-orange-500' },
  detail_oriented: { label: 'Detail Orientation', emoji: '🔍', color: 'bg-teal-500' },
};

export default function ParentDashboard() {
  const { profile, loading: authLoading } = useAuth();
  const { traitScores } = useAppStore();
  const router = useRouter();
  const [riasec, setRiasec] = useState<RiasecScores | null>(null);
  const [gardner, setGardner] = useState<GardnerScores | null>(null);
  const [bigFive, setBigFive] = useState<BigFiveScores | null>(null);
  const [hollandCode, setHollandCode] = useState('');
  const [matches, setMatches] = useState<{ title: string; category: string; description: string; score: number; salary: string; education: string; growth: string }[]>([]);

  const planLimits = getPlanLimits(profile?.subscription_tier || 'free');

  useEffect(() => {
    if (traitScores) {
      const r = calculateRiasec(traitScores);
      const g = calculateGardner(traitScores);
      const b = calculateBigFive(traitScores);
      setRiasec(r);
      setGardner(g);
      setBigFive(b);
      setHollandCode(getHollandCode(r));

      const advResults = matchCareersAdvanced(traitScores, careerDatabase).slice(0, 5);
      setMatches(advResults.map(m => ({
        title: m.career.title,
        category: m.career.category,
        description: m.career.description,
        score: m.overallScore,
        salary: m.career.salary_range_inr,
        education: m.career.education_path[0],
        growth: m.career.growth_outlook,
      })));
    }
  }, [traitScores]);

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <p className="text-white/60">Loading...</p>
      </div>
    );
  }

  if (!planLimits.parentDashboard) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-white mb-2">Parent Dashboard</h2>
          <p className="text-primary-200 mb-6">
            Upgrade to Starter or Pro to access the Parent Dashboard and see your child&apos;s strengths, career matches, and education paths.
          </p>
          <Button onClick={() => router.push('/pricing')}>View Plans →</Button>
        </Card>
      </div>
    );
  }

  if (!traitScores) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <div className="text-5xl mb-4">👨‍👩‍👧</div>
          <h2 className="text-2xl font-bold text-white mb-2">Parent Dashboard</h2>
          <p className="text-primary-200 mb-6">
            Your child hasn&apos;t completed any assessments yet. Once they play the games, you&apos;ll see their results here.
          </p>
          <Button variant="secondary" onClick={() => router.push('/games')}>Go to Games</Button>
        </Card>
      </div>
    );
  }

  const sortedTraits = (Object.entries(traitScores) as [keyof TraitScores, number][]).sort((a, b) => b[1] - a[1]);
  const topTraits = sortedTraits.slice(0, 3);
  const growthColors: Record<string, string> = { high: 'text-emerald-400', medium: 'text-amber-400', low: 'text-red-400' };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">👨‍👩‍👧 Parent Dashboard</h1>
        <p className="text-primary-200">
          A comprehensive view of {profile?.full_name || 'your child'}&apos;s assessment results and career recommendations.
        </p>
      </div>

      {/* Holland Code + Quick Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-primary-600/10 to-accent-600/10 border-primary-500/20">
          <div className="flex items-center gap-4 mb-3">
            <div className="text-4xl font-bold text-primary-400 tracking-wider">{hollandCode || '...'}</div>
            <div>
              <h3 className="text-white font-semibold">Holland Code</h3>
              <p className="text-white/50 text-xs">Top 3 career interest areas</p>
            </div>
          </div>
          {riasec && (
            <div className="space-y-1">
              {(Object.entries(riasec) as [keyof RiasecScores, number][])
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([key, val]) => (
                  <div key={key} className="flex items-center gap-2 text-sm">
                    <span>{RIASEC_LABELS[key].emoji}</span>
                    <span className="text-white/70">{RIASEC_LABELS[key].label}</span>
                    <span className="text-primary-400 ml-auto font-medium">{val}%</span>
                  </div>
                ))}
            </div>
          )}
        </Card>

        <Card className="bg-gradient-to-br from-emerald-600/10 to-teal-600/10 border-emerald-500/20">
          <h3 className="text-white font-semibold mb-3">Top Strengths</h3>
          <div className="space-y-3">
            {topTraits.map(([key, value], idx) => {
              const info = traitLabels[key];
              return (
                <div key={key} className="flex items-center gap-3">
                  <span className="text-xl">{info.emoji}</span>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">#{idx + 1} {info.label}</span>
                      <span className="text-emerald-400 font-bold">{value}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Personality Summary (Big Five) */}
      {bigFive && (
        <Card>
          <h2 className="text-xl font-semibold text-white mb-2">Personality Profile (Big Five / OCEAN)</h2>
          <p className="text-white/50 text-sm mb-4">{getPersonalitySummary(bigFive)}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(Object.keys(bigFive) as (keyof BigFiveScores)[]).map(key => {
              const info = BIGFIVE_LABELS[key];
              const val = bigFive[key];
              return (
                <div key={key} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                  <span className="text-xl">{info.emoji}</span>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-white font-medium text-sm">{info.label}</span>
                      <span className="text-primary-400 font-bold text-sm">{val}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 mb-1">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                    <p className="text-white/40 text-xs">{val >= 60 ? info.highDesc : info.lowDesc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Gardner MI Highlights */}
      {gardner && (
        <Card>
          <h2 className="text-xl font-semibold text-white mb-4">Top Intelligences (Gardner)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {getTopIntelligences(gardner).map(({ key, label, score }) => (
              <div key={key} className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-3xl mb-2">{GARDNER_LABELS[key].emoji}</div>
                <h3 className="text-white font-semibold text-sm mb-1">{label}</h3>
                <div className="text-2xl font-bold text-primary-400">{score}%</div>
                <p className="text-white/40 text-xs mt-1">{GARDNER_LABELS[key].description}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Full Trait Breakdown */}
      <Card>
        <h2 className="text-xl font-semibold text-white mb-4">Complete Trait Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedTraits.map(([key, value]) => {
            const info = traitLabels[key];
            return (
              <div key={key} className="flex items-center gap-3">
                <span className="text-xl w-8">{info.emoji}</span>
                <div className="flex-1">
                  <ProgressBar
                    label={info.label}
                    value={value}
                    color={value >= 70 ? 'bg-emerald-500' : value >= 40 ? 'bg-amber-500' : 'bg-red-400'}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 p-3 rounded-lg bg-blue-600/10 border border-blue-500/20">
          <p className="text-blue-200 text-sm">
            <strong>For Parents:</strong> These scores come from your child&apos;s performance across assessment games. Higher scores indicate natural strengths. Every child has a unique combination — there are no &quot;bad&quot; scores.
          </p>
        </div>
      </Card>

      {/* Career Matches */}
      {matches.length > 0 && (
        <Card>
          <h2 className="text-xl font-semibold text-white mb-4">Top Career Matches</h2>
          <div className="space-y-4">
            {matches.map((match, idx) => (
              <div key={match.title} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-center min-w-[48px]">
                  <div className="text-lg font-bold text-purple-400">#{idx + 1}</div>
                  <div className="text-xl font-bold text-white">{match.score}%</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-1">{match.title}</h3>
                  <p className="text-white/60 text-sm mb-2">{match.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-purple-600/20 rounded text-purple-300 text-xs">{match.category}</span>
                    <span className="px-2 py-1 bg-white/10 rounded text-white/60 text-xs">{match.salary}</span>
                    <span className="px-2 py-1 bg-white/10 rounded text-white/60 text-xs">{match.education}</span>
                    <span className={`px-2 py-1 bg-white/10 rounded text-xs ${growthColors[match.growth]}`}>{match.growth} growth</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Actionable Advice */}
      <Card className="bg-gradient-to-br from-amber-600/10 to-orange-600/10 border-amber-500/20">
        <h2 className="text-xl font-semibold text-white mb-4">What You Can Do</h2>
        <div className="space-y-3">
          {topTraits[0] && (
            <div className="flex items-start gap-3">
              <span className="text-emerald-400 mt-1">✓</span>
              <p className="text-white/80 text-sm">
                Your child shows strong <strong className="text-white">{traitLabels[topTraits[0][0]].label}</strong> — encourage activities and hobbies that build on this strength.
              </p>
            </div>
          )}
          {hollandCode && (
            <div className="flex items-start gap-3">
              <span className="text-emerald-400 mt-1">✓</span>
              <p className="text-white/80 text-sm">
                Their Holland Code is <strong className="text-white">{hollandCode}</strong> — look for extracurricular activities and internships in these interest areas.
              </p>
            </div>
          )}
          <div className="flex items-start gap-3">
            <span className="text-emerald-400 mt-1">✓</span>
            <p className="text-white/80 text-sm">
              Have an open conversation about the career matches above — ask which ones interest them.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-emerald-400 mt-1">✓</span>
            <p className="text-white/80 text-sm">
              Consider arranging informational interviews or job shadowing in their top career areas.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-emerald-400 mt-1">✓</span>
            <p className="text-white/80 text-sm">
              Remember: these are data-informed suggestions, not fixed outcomes. Interests evolve over time.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
