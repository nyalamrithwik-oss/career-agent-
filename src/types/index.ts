// Profile & Auth
export interface Profile {
  id: string;
  email: string;
  full_name: string;
  date_of_birth: string;
  parent_email?: string | null;
  parent_name?: string | null;
  avatar_url?: string | null;
  subscription_tier: 'free' | 'starter' | 'pro';
  created_at: string;
  updated_at: string;
}

// RIASEC (Holland)
export interface RiasecScores {
  realistic: number;
  investigative: number;
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
}

// Gardner's 8 intelligences
export interface GardnerScores {
  linguistic: number;
  logical_mathematical: number;
  spatial: number;
  musical: number;
  bodily_kinesthetic: number;
  interpersonal: number;
  intrapersonal: number;
  naturalistic: number;
}

// Big Five (OCEAN)
export interface BigFiveScores {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
}

export interface AssessmentProfile {
  id: string;
  user_id: string;
  riasec: RiasecScores;
  gardner: GardnerScores;
  big_five: BigFiveScores;
  completed_games: string[];
  assessment_progress: number;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  metadata?: Record<string, unknown>;
  created_at?: string;
  timestamp?: number;
}

export interface GameResult {
  id: string;
  user_id: string;
  game_id: string;
  score: number;
  time_taken_seconds: number;
  assessment_scores: Record<string, number>;
  completed_at: string;
}

export interface CareerRecommendation {
  id: string;
  user_id: string;
  career_title: string;
  career_description?: string | null;
  career_category?: string | null;
  match_score: number;
  match_reasons: string[];
  education_path: string[];
  generated_at: string;
}

// Career database entry (Indian careers)
export interface CareerEntry {
  id: string;
  title: string;
  description: string;
  category: string;
  riasec_profile: RiasecScores;
  gardner_profile: Record<keyof GardnerScores, number>;
  big_five_profile: BigFiveScores;
  education_path: string[];
  salary_range: { min: number; max: number; currency: string };
  growth_outlook: 'high' | 'medium' | 'low';
  related_careers: string[];
}

// Legacy career profile (used by lib/careers matcher and results UI)
export interface CareerProfile {
  title: string;
  category: string;
  description: string;
  required_traits: Partial<TraitScores>;
  growth_outlook: 'high' | 'medium' | 'low';
  salary_range: string;
  required_skills: string[];
  education: string;
}

// Legacy trait scores (used by existing games; maps to RIASEC/Gardner/Big Five in backend)
export interface TraitScores {
  analytical: number;
  creative: number;
  leadership: number;
  empathy: number;
  technical: number;
  communication: number;
  adaptability: number;
  detail_oriented: number;
}

// Game types
export interface GameResponse {
  question_id: string;
  question: string;
  answer: string;
  timestamp: number;
}

export interface GameState {
  currentQuestion: number;
  totalQuestions: number;
  responses: GameResponse[];
  isComplete: boolean;
  gameType: string;
}

// Store types
export interface User {
  id: string;
  email: string;
  full_name?: string;
}

export interface CareerMatch {
  career: CareerProfile;
  score: number;
  alignment: Record<string, number>;
}

// Payment types
export interface PaymentOrder {
  id: string;
  user_id: string;
  plan_id: 'starter' | 'pro';
  amount: number;
  currency: string;
  status: 'created' | 'paid' | 'captured' | 'failed' | 'refunded';
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  paid_at?: string;
  created_at: string;
  updated_at: string;
}
