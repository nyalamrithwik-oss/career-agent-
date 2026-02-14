import { create } from 'zustand';
import type { ChatMessage, GameState, TraitScores, CareerMatch, User } from '@/types';

interface AppStore {
  user: User | null;
  setUser: (user: User | null) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;
  gameState: GameState | null;
  setGameState: (state: GameState | null) => void;
  traitScores: TraitScores | null;
  setTraitScores: (scores: TraitScores | null) => void;
  careerMatches: CareerMatch[];
  setCareerMatches: (matches: CareerMatch[]) => void;
  assessmentComplete: boolean;
  setAssessmentComplete: (complete: boolean) => void;
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  chatMessages: [],
  addChatMessage: (message) => set((state) => ({ chatMessages: [...state.chatMessages, message] })),
  clearChat: () => set({ chatMessages: [] }),
  gameState: null,
  setGameState: (gameState) => set({ gameState }),
  traitScores: null,
  setTraitScores: (traitScores) => set({ traitScores }),
  careerMatches: [],
  setCareerMatches: (careerMatches) => set({ careerMatches }),
  assessmentComplete: false,
  setAssessmentComplete: (assessmentComplete) => set({ assessmentComplete }),
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
