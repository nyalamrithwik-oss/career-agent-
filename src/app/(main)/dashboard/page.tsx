'use client';

import { Card } from '@/components/ui/Card';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { getAgeTier, type AgeTier } from '@/utils/helpers';
import { cn } from '@/utils/helpers';

const TIER_LABELS: Record<AgeTier, string> = {
  explorer: 'Explorer',
  discoverer: 'Discoverer',
  navigator: 'Navigator',
  pivoter: 'Pivoter',
};

const games = [
  {
    title: 'Scenario Quest',
    description: 'Choose how you\'d act in real-life scenarios. Reveals your RIASEC style and personality.',
    icon: '🎯',
    gameId: 'scenario-quest',
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
  },
  {
    title: 'Pattern Master',
    description: 'Solve logic and visual puzzles. Measures logical and spatial intelligence.',
    icon: '🧩',
    gameId: 'pattern-master',
    color: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'border-emerald-500/30',
  },
  {
    title: 'Story Weaver',
    description: 'Continue stories and reflect on characters. Reveals creativity and empathy.',
    icon: '📖',
    gameId: 'story-weaver',
    color: 'from-amber-500/20 to-orange-500/20',
    borderColor: 'border-amber-500/30',
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const { profile, loading } = useAuth();
  const ageTier = profile?.date_of_birth ? getAgeTier(profile.date_of_birth) : null;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <p className="text-white/60">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome, {profile?.full_name ?? 'there'}!
        </h1>
        <p className="text-primary-100">
          Chat with Career Buddy, play assessment games, and discover careers that fit you.
        </p>
        {ageTier && (
          <span className={cn(
            "inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold",
            "bg-accent-600/30 text-accent-300 border border-accent-500/30"
          )}>
            {TIER_LABELS[ageTier]}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          hover
          onClick={() => router.push('/chat')}
          className="bg-gradient-to-br from-primary-600/20 to-accent-600/20 border-primary-500/30"
        >
          <div className="text-4xl mb-3">💬</div>
          <h3 className="text-lg font-bold text-white mb-2">Chat with Career Buddy</h3>
          <p className="text-white/70 text-sm">Talk naturally and discover your strengths.</p>
        </Card>
        <Card
          hover
          onClick={() => router.push('/games')}
          className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border-emerald-500/30"
        >
          <div className="text-4xl mb-3">🎮</div>
          <h3 className="text-lg font-bold text-white mb-2">Assessment Games</h3>
          <p className="text-white/70 text-sm">Play 7 games to reveal your profile.</p>
        </Card>
        <Card
          hover
          onClick={() => router.push('/results')}
          className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-amber-500/30"
        >
          <div className="text-4xl mb-3">📈</div>
          <h3 className="text-lg font-bold text-white mb-2">Results</h3>
          <p className="text-white/70 text-sm">See your profile and career matches.</p>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-white mb-4">Assessment Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {games.map((game) => (
            <Card
              key={game.gameId}
              hover
              onClick={() => router.push(`/games/${game.gameId}`)}
              className={cn('bg-gradient-to-br', game.color, game.borderColor)}
            >
              <div className="text-4xl mb-3">{game.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{game.title}</h3>
              <p className="text-white/70 text-sm">{game.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
