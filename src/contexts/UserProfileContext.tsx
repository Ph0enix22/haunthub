import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

interface UserStats {
  totalChallengesCompleted: number;
  totalScore: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  longestStreak: number;
  roomsCompleted: string[];
  achievements: Achievement[];
  lastActive: string;
  joinDate: string;
  favoriteRoom: string | null;
  totalPlayTime: number; // in minutes
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface UserProfileContextType {
  stats: UserStats | null;
  loading: boolean;
  refreshStats: () => Promise<void>;
  updateStat: (key: keyof UserStats, value: any) => void;
  addAchievement: (achievement: Achievement) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
}

const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined);

const DEFAULT_STATS: UserStats = {
  totalChallengesCompleted: 0,
  totalScore: 0,
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  streak: 0,
  longestStreak: 0,
  roomsCompleted: [],
  achievements: [],
  lastActive: new Date().toISOString(),
  joinDate: new Date().toISOString(),
  favoriteRoom: null,
  totalPlayTime: 0,
};

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadStats();
    } else {
      setStats(null);
      setLoading(false);
    }
  }, [user]);

  const loadStats = async () => {
    try {
      setLoading(true);
      
      // Try to load from localStorage first
      const savedStats = localStorage.getItem(`hauntHub_userStats_${user?.id}`);
      
      if (savedStats) {
        setStats(JSON.parse(savedStats));
      } else {
        // Initialize with default stats
        const newStats = {
          ...DEFAULT_STATS,
          totalScore: user?.score || 0,
          level: user?.level || 1,
        };
        setStats(newStats);
        saveStats(newStats);
      }
    } catch (error) {
      console.error('Failed to load user stats:', error);
      setStats(DEFAULT_STATS);
    } finally {
      setLoading(false);
    }
  };

  const saveStats = (newStats: UserStats) => {
    if (user) {
      localStorage.setItem(`hauntHub_userStats_${user.id}`, JSON.stringify(newStats));
    }
  };

  const refreshStats = async () => {
    await loadStats();
  };

  const updateStat = (key: keyof UserStats, value: any) => {
    if (!stats) return;

    const newStats = { ...stats, [key]: value };
    
    // Auto-level up logic
    if (key === 'xp') {
      while (newStats.xp >= newStats.xpToNextLevel) {
        newStats.xp -= newStats.xpToNextLevel;
        newStats.level += 1;
        newStats.xpToNextLevel = Math.floor(newStats.xpToNextLevel * 1.5);
      }
    }

    setStats(newStats);
    saveStats(newStats);
  };

  const addAchievement = (achievement: Achievement) => {
    if (!stats) return;

    // Check if achievement already exists
    if (stats.achievements.some(a => a.id === achievement.id)) {
      return;
    }

    const newStats = {
      ...stats,
      achievements: [...stats.achievements, achievement],
    };

    setStats(newStats);
    saveStats(newStats);
  };

  const incrementStreak = () => {
    if (!stats) return;

    const lastActive = new Date(stats.lastActive);
    const now = new Date();
    const daysDiff = Math.floor((now.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

    let newStreak = stats.streak;

    if (daysDiff === 0) {
      // Same day, no change
      return;
    } else if (daysDiff === 1) {
      // Next day, increment streak
      newStreak = stats.streak + 1;
    } else {
      // Streak broken, reset to 1
      newStreak = 1;
    }

    const newStats = {
      ...stats,
      streak: newStreak,
      longestStreak: Math.max(newStreak, stats.longestStreak),
      lastActive: now.toISOString(),
    };

    setStats(newStats);
    saveStats(newStats);
  };

  const resetStreak = () => {
    if (!stats) return;

    const newStats = {
      ...stats,
      streak: 0,
    };

    setStats(newStats);
    saveStats(newStats);
  };

  return (
    <UserProfileContext.Provider
      value={{
        stats,
        loading,
        refreshStats,
        updateStat,
        addAchievement,
        incrementStreak,
        resetStreak,
      }}
    >
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const context = useContext(UserProfileContext);
  if (context === undefined) {
    throw new Error('useUserProfile must be used within a UserProfileProvider');
  }
  return context;
}
