import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ============================================================================
// GAME STATE TYPES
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

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  acquiredAt: number;
}

export interface ChallengeProgress {
  roomId: RoomId;
  challengeId: string;
  completed: boolean;
  score: number;
  attempts: number;
  timeSpent: number;
  completedAt?: number;
}

export interface RoomState {
  id: RoomId;
  unlocked: boolean;
  visited: boolean;
  completionPercentage: number;
  challenges: ChallengeProgress[];
}

export interface PlayerStats {
  soulPoints: number;
  level: number;
  experiencePoints: number;
  totalChallengesCompleted: number;
  totalTimeSpent: number;
  accuracy: number;
  streak: number;
}

export interface GameState {
  userId: string | null;
  username: string | null;
  currentRoom: RoomId;
  isInChallenge: boolean;
  currentChallengeId: string | null;
  stats: PlayerStats;
  inventory: InventoryItem[];
  rooms: Record<RoomId, RoomState>;
  horrorIntensity: number;
  soundEnabled: boolean;
  musicEnabled: boolean;
  sessionStartTime: number;
  lastActivityTime: number;
}

interface GameActions {
  initializeGame: (userId: string, username: string) => void;
  resetGame: () => void;
  enterRoom: (roomId: RoomId) => void;
  startChallenge: (challengeId: string) => void;
  exitChallenge: () => void;
  completeChallenge: (roomId: RoomId, challengeId: string, score: number, timeSpent: number) => void;
  addSoulPoints: (points: number) => void;
  addInventoryItem: (item: InventoryItem) => void;
  unlockRoom: (roomId: RoomId) => void;
  updateAccuracy: (correct: boolean) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  setHorrorIntensity: (intensity: number) => void;
  toggleSound: () => void;
  toggleMusic: () => void;
  updateLastActivity: () => void;
  getSessionDuration: () => number;
}

// ============================================================================
// INITIAL STATE
// ============================================================================

const initialRooms: Record<RoomId, RoomState> = {
  'entrance': { id: 'entrance', unlocked: true, visited: false, completionPercentage: 0, challenges: [] },
  'phishing-parlor': { id: 'phishing-parlor', unlocked: true, visited: false, completionPercentage: 0, challenges: [] },
  'anomaly-attic': { id: 'anomaly-attic', unlocked: false, visited: false, completionPercentage: 0, challenges: [] },
  'password-crypt': { id: 'password-crypt', unlocked: false, visited: false, completionPercentage: 0, challenges: [] },
  'network-dungeon': { id: 'network-dungeon', unlocked: false, visited: false, completionPercentage: 0, challenges: [] },
  'social-engineering-chamber': { id: 'social-engineering-chamber', unlocked: false, visited: false, completionPercentage: 0, challenges: [] },
  'crypto-vault': { id: 'crypto-vault', unlocked: false, visited: false, completionPercentage: 0, challenges: [] },
  'web-security-lab': { id: 'web-security-lab', unlocked: false, visited: false, completionPercentage: 0, challenges: [] },
  'wireless-tower': { id: 'wireless-tower', unlocked: false, visited: false, completionPercentage: 0, challenges: [] },
  'redteam-arena': { id: 'redteam-arena', unlocked: false, visited: false, completionPercentage: 0, challenges: [] }
};

const initialStats: PlayerStats = {
  soulPoints: 0,
  level: 1,
  experiencePoints: 0,
  totalChallengesCompleted: 0,
  totalTimeSpent: 0,
  accuracy: 100,
  streak: 0
};

const initialState: GameState = {
  userId: null,
  username: null,
  currentRoom: 'entrance',
  isInChallenge: false,
  currentChallengeId: null,
  stats: initialStats,
  inventory: [],
  rooms: initialRooms,
  horrorIntensity: 50,
  soundEnabled: true,
  musicEnabled: true,
  sessionStartTime: Date.now(),
  lastActivityTime: Date.now()
};

// ============================================================================
// ZUSTAND STORE
// ============================================================================

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      initializeGame: (userId: string, username: string) => {
        set({ userId, username, sessionStartTime: Date.now(), lastActivityTime: Date.now() });
      },

      resetGame: () => {
        set({ ...initialState, userId: get().userId, username: get().username, sessionStartTime: Date.now(), lastActivityTime: Date.now() });
      },

      enterRoom: (roomId: RoomId) => {
        const rooms = get().rooms;
        set({
          currentRoom: roomId,
          rooms: { ...rooms, [roomId]: { ...rooms[roomId], visited: true } },
          lastActivityTime: Date.now()
        });
      },

      startChallenge: (challengeId: string) => {
        set({ isInChallenge: true, currentChallengeId: challengeId, lastActivityTime: Date.now() });
      },

      exitChallenge: () => {
        set({ isInChallenge: false, currentChallengeId: null, lastActivityTime: Date.now() });
      },

      completeChallenge: (roomId: RoomId, challengeId: string, score: number, timeSpent: number) => {
        const state = get();
        const room = state.rooms[roomId];
        const existingChallengeIndex = room.challenges.findIndex(c => c.challengeId === challengeId);
        const updatedChallenges = [...room.challenges];
        
        if (existingChallengeIndex >= 0) {
          updatedChallenges[existingChallengeIndex] = {
            ...updatedChallenges[existingChallengeIndex],
            completed: true,
            score: Math.max(updatedChallenges[existingChallengeIndex].score, score),
            attempts: updatedChallenges[existingChallengeIndex].attempts + 1,
            timeSpent: updatedChallenges[existingChallengeIndex].timeSpent + timeSpent,
            completedAt: Date.now()
          };
        } else {
          updatedChallenges.push({ roomId, challengeId, completed: true, score, attempts: 1, timeSpent, completedAt: Date.now() });
        }

        const completedCount = updatedChallenges.filter(c => c.completed).length;
        const completionPercentage = updatedChallenges.length > 0 ? (completedCount / updatedChallenges.length) * 100 : 0;
        const timeBonus = timeSpent < 60 ? 1.5 : timeSpent < 180 ? 1.2 : 1.0;
        const xpGain = Math.floor(score * timeBonus);

        set({
          rooms: { ...state.rooms, [roomId]: { ...room, challenges: updatedChallenges, completionPercentage } },
          stats: {
            ...state.stats,
            totalChallengesCompleted: state.stats.totalChallengesCompleted + 1,
            totalTimeSpent: state.stats.totalTimeSpent + timeSpent,
            experiencePoints: state.stats.experiencePoints + xpGain,
            level: Math.floor((state.stats.experiencePoints + xpGain) / 1000) + 1
          },
          isInChallenge: false,
          currentChallengeId: null,
          lastActivityTime: Date.now()
        });
      },

      addSoulPoints: (points: number) => {
        const state = get();
        set({ stats: { ...state.stats, soulPoints: state.stats.soulPoints + points }, lastActivityTime: Date.now() });
      },

      addInventoryItem: (item: InventoryItem) => {
        const state = get();
        if (state.inventory.some(i => i.id === item.id)) return;
        set({ inventory: [...state.inventory, item], lastActivityTime: Date.now() });
      },

      unlockRoom: (roomId: RoomId) => {
        const state = get();
        set({ rooms: { ...state.rooms, [roomId]: { ...state.rooms[roomId], unlocked: true } }, lastActivityTime: Date.now() });
      },

      updateAccuracy: (correct: boolean) => {
        const state = get();
        const totalAttempts = state.stats.totalChallengesCompleted + 1;
        const correctAttempts = correct 
          ? Math.floor(state.stats.accuracy * state.stats.totalChallengesCompleted / 100) + 1
          : Math.floor(state.stats.accuracy * state.stats.totalChallengesCompleted / 100);
        set({ stats: { ...state.stats, accuracy: (correctAttempts / totalAttempts) * 100 } });
      },

      incrementStreak: () => {
        const state = get();
        set({ stats: { ...state.stats, streak: state.stats.streak + 1 } });
      },

      resetStreak: () => {
        const state = get();
        set({ stats: { ...state.stats, streak: 0 } });
      },

      setHorrorIntensity: (intensity: number) => {
        set({ horrorIntensity: Math.max(0, Math.min(100, intensity)) });
      },

      toggleSound: () => {
        set({ soundEnabled: !get().soundEnabled });
      },

      toggleMusic: () => {
        set({ musicEnabled: !get().musicEnabled });
      },

      updateLastActivity: () => {
        set({ lastActivityTime: Date.now() });
      },

      getSessionDuration: () => {
        return Math.floor((Date.now() - get().sessionStartTime) / 1000);
      }
    }),
    {
      name: 'haunthub-game-state',
      partialize: (state) => ({
        userId: state.userId,
        username: state.username,
        stats: state.stats,
        inventory: state.inventory,
        rooms: state.rooms,
        horrorIntensity: state.horrorIntensity,
        soundEnabled: state.soundEnabled,
        musicEnabled: state.musicEnabled
      })
    }
  )
);
