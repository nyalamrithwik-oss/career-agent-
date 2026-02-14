/**
 * Centralized Game Definitions
 * Maps each game to its psychometric purpose and scoring framework
 */
import type { GardnerScores, RiasecScores } from '@/types';

export interface GameDefinition {
  id: string;
  title: string;
  description: string;
  emoji: string;
  phase: 1 | 3;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  /** Which RIASEC dimensions this game primarily measures */
  riasec_targets: (keyof RiasecScores)[];
  /** Which Gardner intelligences this game primarily measures */
  gardner_targets: (keyof GardnerScores)[];
  /** Legacy trait targets for backward compat */
  trait_targets: string[];
  /** Brief explanation of what this game reveals */
  insight: string;
}

export const gameDefinitions: GameDefinition[] = [
  // ── PHASE 1: CORE GAMES ─────────────────────────────
  {
    id: 'scenario-quest',
    title: 'Scenario Quest',
    description: 'Face real-world workplace scenarios and make decisions that reveal your natural strengths.',
    emoji: '🎯',
    phase: 1,
    difficulty: 'beginner',
    duration: '5-8 min',
    riasec_targets: ['social', 'enterprising', 'investigative'],
    gardner_targets: ['interpersonal', 'intrapersonal', 'linguistic'],
    trait_targets: ['leadership', 'empathy', 'communication', 'analytical'],
    insight: 'Reveals your decision-making style, leadership approach, and interpersonal strengths',
  },
  {
    id: 'pattern-master',
    title: 'Pattern Master',
    description: 'Solve puzzles, sequences, and logic challenges to test your analytical thinking.',
    emoji: '🧩',
    phase: 1,
    difficulty: 'beginner',
    duration: '5-7 min',
    riasec_targets: ['investigative', 'realistic', 'conventional'],
    gardner_targets: ['logical_mathematical', 'spatial'],
    trait_targets: ['analytical', 'technical', 'detail_oriented'],
    insight: 'Measures logical reasoning, pattern recognition, and spatial intelligence',
  },
  {
    id: 'story-weaver',
    title: 'Story Weaver',
    description: 'Write creative responses to story prompts that reveal your imagination and expression.',
    emoji: '📝',
    phase: 1,
    difficulty: 'beginner',
    duration: '8-12 min',
    riasec_targets: ['artistic', 'social', 'investigative'],
    gardner_targets: ['linguistic', 'intrapersonal', 'interpersonal'],
    trait_targets: ['creative', 'communication', 'empathy'],
    insight: 'Reveals your creativity, written expression, and emotional intelligence',
  },

  // ── PHASE 3: ADVANCED GAMES ─────────────────────────
  {
    id: 'rhythm-match',
    title: 'Rhythm Match',
    description: 'Listen and repeat rhythm patterns to test your musical and auditory intelligence.',
    emoji: '🎵',
    phase: 3,
    difficulty: 'intermediate',
    duration: '4-6 min',
    riasec_targets: ['artistic', 'realistic'],
    gardner_targets: ['musical', 'bodily_kinesthetic'],
    trait_targets: ['creative', 'detail_oriented', 'adaptability'],
    insight: 'Measures musical intelligence, timing, and auditory processing',
  },
  {
    id: 'nature-detective',
    title: 'Nature Detective',
    description: 'Explore nature scenarios and demonstrate your environmental awareness.',
    emoji: '🌿',
    phase: 3,
    difficulty: 'intermediate',
    duration: '5-7 min',
    riasec_targets: ['investigative', 'realistic'],
    gardner_targets: ['naturalistic', 'spatial'],
    trait_targets: ['analytical', 'empathy', 'detail_oriented'],
    insight: 'Reveals naturalistic intelligence and environmental thinking',
  },
  {
    id: 'the-organizer',
    title: 'The Organizer',
    description: 'Sort, categorize, and organize items under time pressure to test your systematic thinking.',
    emoji: '📋',
    phase: 3,
    difficulty: 'intermediate',
    duration: '5-7 min',
    riasec_targets: ['conventional', 'realistic', 'investigative'],
    gardner_targets: ['logical_mathematical', 'bodily_kinesthetic'],
    trait_targets: ['detail_oriented', 'analytical', 'technical'],
    insight: 'Measures organizational skills, speed, and systematic thinking',
  },
  {
    id: 'debate-club',
    title: 'Debate Club',
    description: 'Pick a side on thought-provoking topics and argue your position persuasively.',
    emoji: '🗣️',
    phase: 3,
    difficulty: 'advanced',
    duration: '8-10 min',
    riasec_targets: ['enterprising', 'social', 'artistic'],
    gardner_targets: ['linguistic', 'interpersonal'],
    trait_targets: ['communication', 'leadership', 'analytical', 'creative'],
    insight: 'Reveals persuasion skills, critical thinking, and verbal intelligence',
  },

  // ── PHASE 2: ADDITIONAL GAMES ─────────────────────────
  {
    id: 'team-leader',
    title: 'Team Leader',
    description: 'Lead teams through challenges by delegating tasks to the right people and handling conflicts.',
    emoji: '👑',
    phase: 1,
    difficulty: 'intermediate',
    duration: '8-10 min',
    riasec_targets: ['social', 'enterprising', 'conventional'],
    gardner_targets: ['interpersonal', 'intrapersonal', 'logical_mathematical'],
    trait_targets: ['leadership', 'empathy', 'communication', 'analytical'],
    insight: 'Reveals leadership style, delegation ability, and conflict resolution approach',
  },
  {
    id: 'creative-canvas',
    title: 'Creative Canvas',
    description: 'Unleash your imagination through inventions, mashups, and design challenges.',
    emoji: '🎨',
    phase: 1,
    difficulty: 'intermediate',
    duration: '8-10 min',
    riasec_targets: ['artistic', 'investigative', 'social'],
    gardner_targets: ['spatial', 'linguistic', 'intrapersonal'],
    trait_targets: ['creative', 'communication', 'adaptability', 'analytical'],
    insight: 'Measures creative thinking, innovation, and ability to combine ideas',
  },
  {
    id: 'decision-maze',
    title: 'Decision Maze',
    description: 'Navigate branching paths where every choice leads to a different outcome.',
    emoji: '🌀',
    phase: 1,
    difficulty: 'advanced',
    duration: '10-12 min',
    riasec_targets: ['investigative', 'enterprising', 'social'],
    gardner_targets: ['intrapersonal', 'logical_mathematical', 'interpersonal'],
    trait_targets: ['analytical', 'leadership', 'adaptability', 'empathy'],
    insight: 'Reveals decision-making patterns, risk tolerance, and strategic thinking',
  },
];

/**
 * Get game definition by ID
 */
export function getGameById(id: string): GameDefinition | undefined {
  return gameDefinitions.find(g => g.id === id);
}

/**
 * Get all Phase 1 (core) games
 */
export function getCoreGames(): GameDefinition[] {
  return gameDefinitions.filter(g => g.phase === 1);
}

/**
 * Get all Phase 3 (advanced) games
 */
export function getAdvancedGames(): GameDefinition[] {
  return gameDefinitions.filter(g => g.phase === 3);
}

/**
 * Calculate assessment progress based on completed games
 */
export function calculateProgress(completedGameIds: string[]): number {
  const total = gameDefinitions.length;
  const completed = completedGameIds.filter(id => gameDefinitions.some(g => g.id === id)).length;
  return Math.round((completed / total) * 100);
}
