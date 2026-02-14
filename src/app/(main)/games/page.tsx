'use client';

import { Card } from '@/components/ui/Card';
import { useRouter } from 'next/navigation';
import { cn } from '@/utils/helpers';

const games = [
  {
    title: 'Scenario Quest',
    description: '10 real-life scenarios with 6 response options each. Reveals your RIASEC type and Big Five traits.',
    icon: '🎯',
    gameId: 'scenario-quest',
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
    phase: 1,
  },
  {
    title: 'Pattern Master',
    description: '15 pattern recognition puzzles: number sequences, shapes, and visual matrix. Logical & spatial intelligence.',
    icon: '🧩',
    gameId: 'pattern-master',
    color: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'border-emerald-500/30',
    phase: 1,
  },
  {
    title: 'Story Weaver',
    description: '5 story starters. Write continuations and reflect on characters. Linguistic, artistic, and interpersonal.',
    icon: '📖',
    gameId: 'story-weaver',
    color: 'from-amber-500/20 to-orange-500/20',
    borderColor: 'border-amber-500/30',
    phase: 1,
  },
  {
    title: 'Rhythm Match',
    description: 'Watch, listen, and repeat rhythm patterns. Measures musical intelligence. ~3 min.',
    icon: '🎵',
    gameId: 'rhythm-match',
    color: 'from-pink-500/20 to-rose-500/20',
    borderColor: 'border-pink-500/30',
    phase: 3,
  },
  {
    title: 'Nature Detective',
    description: '8 nature scenarios testing your connection to the natural world. Naturalistic intelligence. ~5 min.',
    icon: '🌿',
    gameId: 'nature-detective',
    color: 'from-green-500/20 to-lime-500/20',
    borderColor: 'border-green-500/30',
    phase: 3,
  },
  {
    title: 'The Organizer',
    description: 'Sort, categorize, and schedule tasks under time pressure. Conventional + Conscientiousness. ~5 min.',
    icon: '📋',
    gameId: 'the-organizer',
    color: 'from-indigo-500/20 to-violet-500/20',
    borderColor: 'border-indigo-500/30',
    phase: 3,
  },
  {
    title: 'Debate Club',
    description: 'Pick sides on real topics and argue your case. Linguistic, Enterprising, Extraversion. ~7 min.',
    icon: '🎤',
    gameId: 'debate-club',
    color: 'from-red-500/20 to-orange-500/20',
    borderColor: 'border-red-500/30',
    phase: 3,
  },
];

export default function GamesPage() {
  const router = useRouter();

  const phase1Games = games.filter((g) => g.phase === 1);
  const phase3Games = games.filter((g) => g.phase === 3);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Assessment Games</h1>
        <p className="text-primary-100">Play these games to reveal your strengths. Results feed into your career profile.</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white/80 mb-3">Core Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {phase1Games.map((game) => (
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

      <div>
        <h2 className="text-lg font-semibold text-white/80 mb-3">Advanced Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phase3Games.map((game) => (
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
