import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ============================================================================
// TYPES
// ============================================================================

export type RoomId = 
  | 'entrance'
  | 'phishing-parlor'
  | 'anomaly-attic'
  | 'password-crypt'
  | 'network-dungeon'
  | 'social-engineering-chamber'
  | 'crypto-vault'
  | 'web-security-lab'
  | 'wireless-tower'
  | 'redteam-arena';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface PlayerStats {
  level: number;
  experience: number;
  soulPoints: number;
  completedRooms: RoomId[];
  currentRoom: RoomId;
  inventory: string[];
  achievements: string[];
}

export interface GameState {
  player: PlayerStats;
  isAuthenticated: boolean;
  currentChallenge: string | null;
  
  // Actions
  setCurrentRoom: (roomId: RoomId) => void;
  completeRoom: (roomId: RoomId, rewards: { soulPoints: number; experiencePoints: number }) => void;
  addToInventory: (item: string) => void;
  setAuthenticated: (isAuth: boolean) => void;
  setCurrentChallenge: (challengeId: string | null) => void;
  resetGame: () => void;
}

// ============================================================================
// INITIAL STATE
// ============================================================================

const initialPlayerStats: PlayerStats = {
  level: 1,
  experience: 0,
  soulPoints: 0,
  completedRooms: [],
  currentRoom: 'entrance',
  inventory: [],
  achievements: []
};

// ============================================================================
// STORE
// ============================================================================

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      player: initialPlayerStats,
      isAuthenticated: false,
      currentChallenge: null,

      setCurrentRoom: (roomId) => 
        set((state) => ({ 
          player: { ...state.player, currentRoom: roomId } 
        })),

      completeRoom: (roomId, rewards) =>
        set((state) => {
          const newExperience = state.player.experience + rewards.experiencePoints;
          const newLevel = Math.floor(newExperience / 1000) + 1;
          
          return {
            player: {
              ...state.player,
              experience: newExperience,
              level: newLevel,
              soulPoints: state.player.soulPoints + rewards.soulPoints,
              completedRooms: [...new Set([...state.player.completedRooms, roomId])]
            }
          };
        }),

      addToInventory: (item) =>
        set((state) => ({
          player: {
            ...state.player,
            inventory: [...state.player.inventory, item]
          }
        })),

      setAuthenticated: (isAuth) =>
        set({ isAuthenticated: isAuth }),

      setCurrentChallenge: (challengeId) =>
        set({ currentChallenge: challengeId }),

      resetGame: () =>
        set({ player: initialPlayerStats, isAuthenticated: false, currentChallenge: null })
    }),
    {
      name: 'haunthub-game-storage'
    }
  )
);
