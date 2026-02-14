'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useAppStore } from '@/store';
import { useRouter } from 'next/navigation';
import { matchCareers } from '@/lib/careers';
import { calculateRiasec, getHollandCode, RIASEC_LABELS } from '@/lib/career-engine/riasec';
import { calculateGardner, getTopIntelligences, GARDNER_LABELS } from '@/lib/career-engine/gardner';
import { matchCareersAdvanced } from '@/lib/career-engine/matcher';
import { careerDatabase } from '@/data/careers';
import type { TraitScores, RiasecScores, GardnerScores } from '@/types';

const traitLabels: Record<keyof TraitScores, { label: string; color: string }> = {
  analytical: { label: 'Analytical', color: 'bg-blue-500' },
  creative: { label: 'Creative', color: 'bg-pink-500' },
  leadership: { label: 'Leadership', color: 'bg-amber-500' },
  empathy: { label: 'Empathy', color: 'bg-emerald-500' },
  technical: { label: 'Technical', color: 'bg-cyan-500' },
  communication: { label: 'Communication', color: 'bg-violet-500' },
  adaptability: { label: 'Adaptability', color: 'bg-orange-500' },
  detail_oriented: { label: 'Detail Oriented', color: 'bg-teal-500' },
};

const growthColors: Record<string, string> = { high: 'text-emerald-400', medium: 'text-amber-400', low: 'text-red-400' };
const growthLabels: Record<string, string> = { high: '📈 High Growth', medium: '📊 Moderate Growth', low: '📉 Low Growth' };

type Tab = 'overview' | 'riasec' | 'gardner' | 'careers';

interface AdvancedMatch {
  career: {
    title: string;
    category: string;
    description: string;
    salary_range: string;
    growth_outlook: 'high' | 'medium' | 'low';
    required_skills: string[];
    education: string;
    education_path?: string[];
    required_traits: Partial<TraitScores>;
  };
  score: number;
  riasecScore: number;
  gardnerScore: number;
  traitScore: number;
  topAlignedTraits: string[];
  topAlignedIntelligences: string[];
  alignment: Record<string, number>;
}

export default function ResultsPage() {
  const { traitScores } = useAppStore();
  const [matches, setMatches] = useState<AdvancedMatch[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<AdvancedMatch | null>(null);
  const [riasec, setRiasec] = useState<RiasecScores | null>(null);
  const [gardner, setGardner] = useState<GardnerScores | null>(null);
  const [hollandCode, setHollandCode] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const router = useRouter();

  useEffect(() => {
    if (traitScores) {
      // Calculate psychometric profiles
      const riasecScores = calculateRiasec(traitScores);
      const gardnerScores = calculateGardner(traitScores);
      setRiasec(riasecScores);
      setGardner(gardnerScores);
      setHollandCode(getHollandCode(riasecScores));

      // Advanced career matching
      const advancedResults = matchCareersAdvanced(traitScores, careerDatabase).slice(0, 10);
      const formatted: AdvancedMatch[] = advancedResults.map(m => ({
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
      }));
      setMatches(formatted);
      if (formatted.length > 0) setSelectedCareer(formatted[0]);
    }
  }, [traitScores]);

  if (!traitScores) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center min-h-[60vh]">
        <Card className="text-center py-12 px-8 max-w-md">
          <div className="text-5xl mb-4">🎮</div>
          <h2 className="text-2xl font-bold text-white mb-2">No Results Yet</h2>
          <p className="text-primary-200 mb-6">Chat with Career Buddy and play the assessment games to see your career matches.</p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => router.push('/chat')}>Chat with Career Buddy</Button>
            <Button variant="secondary" onClick={() => router.push('/games')}>Play Games</Button>
          </div>
        </Card>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; emoji: string }[] = [
    { id: 'overview', label: 'Overview', emoji: '📊' },
    { id: 'riasec', label: 'RIASEC Profile', emoji: '🎯' },
    { id: 'gardner', label: 'Intelligences', emoji: '🧠' },
    { id: 'careers', label: 'Career Matches', emoji: '💼' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Your Career Profile</h1>
        <p className="text-primary-200">Multi-dimensional analysis based on RIASEC, Gardner MI, and personality traits</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-primary-600 text-white'
                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80'
            }`}
          >
            {tab.emoji} {tab.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <>
          {/* Holland Code Badge */}
          {hollandCode && (
            <Card className="bg-gradient-to-r from-primary-600/20 to-accent-600/20 border-primary-500/20">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-primary-400 tracking-wider">{hollandCode}</div>
                <div>
                  <h3 className="text-white font-semibold">Your Holland Code</h3>
                  <p className="text-white/60 text-sm">Your top 3 RIASEC interest areas combined</p>
                </div>
              </div>
            </Card>
          )}

          {/* Personality Traits */}
          <Card>
            <h2 className="text-xl font-semibold text-white mb-4">Personality Traits</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(Object.keys(traitLabels) as (keyof TraitScores)[]).map((key) => (
                <div key={key} className="text-center">
                  <div className="relative w-20 h-20 mx-auto mb-2">
                    <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                      <path className="text-white/10" stroke="currentColor" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className={traitLabels[key].color.replace('bg-', 'text-')} stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" strokeDasharray={`${traitScores[key]}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">{traitScores[key]}</span>
                  </div>
                  <span className="text-white/70 text-xs">{traitLabels[key].label}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Top 3 Career Matches Preview */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Top Career Matches</h2>
              <button onClick={() => setActiveTab('careers')} className="text-primary-400 text-sm hover:text-primary-300">
                View all →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {matches.slice(0, 3).map((match, idx) => (
                <Card key={match.career.title} hover onClick={() => { setSelectedCareer(match); setActiveTab('careers'); }}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-400 mb-1">#{idx + 1}</div>
                    <h3 className="text-white font-semibold text-sm mb-1">{match.career.title}</h3>
                    <div className="text-2xl font-bold text-white">{match.score}%</div>
                    <span className="text-white/50 text-xs">match</span>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </>
      )}

      {/* RIASEC TAB */}
      {activeTab === 'riasec' && riasec && (
        <>
          <Card>
            <h2 className="text-xl font-semibold text-white mb-2">RIASEC Interest Profile</h2>
            <p className="text-white/50 text-sm mb-6">Holland&apos;s 6 occupational interest types — your career personality</p>
            <div className="space-y-4">
              {(Object.keys(riasec) as (keyof RiasecScores)[]).map((key) => {
                const info = RIASEC_LABELS[key];
                return (
                  <div key={key}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{info.emoji}</span>
                      <span className="text-white font-medium text-sm">{info.label}</span>
                      <span className="text-white/40 text-xs ml-auto">{riasec[key]}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-3">
                      <div
                        className="h-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500"
                        style={{ width: `${riasec[key]}%` }}
                      />
                    </div>
                    <p className="text-white/40 text-xs mt-1">{info.description}</p>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="bg-gradient-to-r from-primary-600/10 to-accent-600/10">
            <h3 className="text-white font-semibold mb-2">Your Holland Code: <span className="text-primary-400 text-xl">{hollandCode}</span></h3>
            <p className="text-white/60 text-sm">
              This 3-letter code represents your dominant interest areas. People with similar codes
              tend to thrive in similar career environments. Use this as a guide, not a limitation!
            </p>
          </Card>
        </>
      )}

      {/* GARDNER TAB */}
      {activeTab === 'gardner' && gardner && (
        <>
          <Card>
            <h2 className="text-xl font-semibold text-white mb-2">Multiple Intelligences Profile</h2>
            <p className="text-white/50 text-sm mb-6">Gardner&apos;s 8 types of intelligence — everyone is smart in different ways</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(Object.keys(gardner) as (keyof GardnerScores)[]).map((key) => {
                const info = GARDNER_LABELS[key];
                return (
                  <div key={key} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                    <span className="text-2xl">{info.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white font-medium text-sm">{info.label}</span>
                        <span className="text-primary-400 font-bold text-sm">{gardner[key]}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2 mb-1">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500"
                          style={{ width: `${gardner[key]}%` }}
                        />
                      </div>
                      <p className="text-white/40 text-xs">{info.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Top Intelligences Highlight */}
          <Card className="bg-gradient-to-r from-primary-600/10 to-accent-600/10">
            <h3 className="text-white font-semibold mb-3">Your Top Intelligences</h3>
            <div className="flex flex-wrap gap-3">
              {getTopIntelligences(gardner).map(({ key, label, score }) => (
                <div key={key} className="px-4 py-2 bg-primary-600/20 rounded-lg border border-primary-500/20">
                  <span className="text-lg mr-2">{GARDNER_LABELS[key].emoji}</span>
                  <span className="text-white font-medium">{label}</span>
                  <span className="text-primary-400 ml-2 font-bold">{score}%</span>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}

      {/* CAREERS TAB */}
      {activeTab === 'careers' && (
        <>
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Top Career Matches</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {matches.slice(0, 10).map((match, idx) => (
                <Card
                  key={match.career.title}
                  hover
                  onClick={() => setSelectedCareer(match)}
                  className={selectedCareer?.career.title === match.career.title ? 'border-primary-500/50 bg-primary-600/20' : ''}
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-400 mb-1">#{idx + 1}</div>
                    <h3 className="text-white font-semibold text-xs mb-1">{match.career.title}</h3>
                    <div className="text-xl font-bold text-white">{match.score}%</div>
                    <span className="text-white/50 text-xs">match</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {selectedCareer && (
            <Card className="bg-gradient-to-br from-primary-600/10 to-accent-600/10 border-primary-500/20">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-2xl font-bold text-white">{selectedCareer.career.title}</h3>
                    <span className="px-2 py-1 bg-primary-600/30 rounded-lg text-primary-300 text-xs">{selectedCareer.career.category}</span>
                  </div>
                  <p className="text-white/70 mb-4">{selectedCareer.career.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-white/50 text-xs block mb-1">Salary Range (India)</span>
                      <span className="text-white font-semibold text-sm">{selectedCareer.career.salary_range}</span>
                    </div>
                    <div>
                      <span className="text-white/50 text-xs block mb-1">Growth Outlook</span>
                      <span className={`font-semibold text-sm ${growthColors[selectedCareer.career.growth_outlook]}`}>
                        {growthLabels[selectedCareer.career.growth_outlook]}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/50 text-xs block mb-1">Education Path</span>
                      <span className="text-white/80 text-sm">{selectedCareer.career.education}</span>
                    </div>
                    <div>
                      <span className="text-white/50 text-xs block mb-1">Overall Match</span>
                      <span className="text-white font-bold text-lg">{selectedCareer.score}%</span>
                    </div>
                  </div>

                  {/* Match Breakdown */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="text-center p-2 bg-white/5 rounded-lg">
                      <div className="text-primary-400 font-bold">{selectedCareer.riasecScore}%</div>
                      <div className="text-white/50 text-xs">RIASEC</div>
                    </div>
                    <div className="text-center p-2 bg-white/5 rounded-lg">
                      <div className="text-accent-400 font-bold">{selectedCareer.gardnerScore}%</div>
                      <div className="text-white/50 text-xs">Gardner MI</div>
                    </div>
                    <div className="text-center p-2 bg-white/5 rounded-lg">
                      <div className="text-emerald-400 font-bold">{selectedCareer.traitScore}%</div>
                      <div className="text-white/50 text-xs">Traits</div>
                    </div>
                  </div>

                  <div>
                    <span className="text-white/50 text-xs block mb-2">Key Skills</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedCareer.career.required_skills.map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-white/10 rounded-full text-white/80 text-xs">{skill}</span>
                      ))}
                    </div>
                  </div>

                  {selectedCareer.career.education_path && selectedCareer.career.education_path.length > 1 && (
                    <div className="mt-4">
                      <span className="text-white/50 text-xs block mb-2">All Education Paths</span>
                      <div className="space-y-1">
                        {selectedCareer.career.education_path.map((path, i) => (
                          <div key={i} className="text-white/70 text-sm flex items-start gap-2">
                            <span className="text-primary-400 mt-0.5">•</span>
                            <span>{path}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="md:w-64">
                  <span className="text-white/50 text-xs block mb-3">Trait Alignment</span>
                  <div className="space-y-2">
                    {Object.entries(selectedCareer.career.required_traits).map(([trait, required]) => {
                      const userVal = traitScores[trait as keyof TraitScores] || 0;
                      const alignment = Math.max(0, 100 - Math.abs(userVal - (required as number)) * 1.5);
                      return (
                        <ProgressBar
                          key={trait}
                          label={trait.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          value={Math.round(alignment)}
                          color={alignment >= 70 ? 'bg-emerald-500' : alignment >= 50 ? 'bg-amber-500' : 'bg-red-500'}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
