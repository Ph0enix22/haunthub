import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Zap, Target, Award, Crown, Skull, Ghost } from 'lucide-react';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  points: number;
}

interface AchievementSystemProps {
  achievements: Achievement[];
  onAchievementUnlock?: (achievement: Achievement) => void;
}

export default function AchievementSystem({ achievements, onAchievementUnlock }: AchievementSystemProps) {
  const [showModal, setShowModal] = useState(false);
  const [recentUnlock, setRecentUnlock] = useState<Achievement | null>(null);

  useEffect(() => {
    // Check for newly unlocked achievements
    const newlyUnlocked = achievements.find(a => a.unlocked && a.progress === a.maxProgress);
    if (newlyUnlocked && newlyUnlocked.id !== recentUnlock?.id) {
      setRecentUnlock(newlyUnlocked);
      onAchievementUnlock?.(newlyUnlocked);
    }
  }, [achievements]);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-400 border-gray-400';
      case 'rare': return 'text-blue-400 border-blue-400';
      case 'epic': return 'text-purple-400 border-purple-400';
      case 'legendary': return 'text-orange-400 border-orange-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'shadow-gray-400/50';
      case 'rare': return 'shadow-blue-400/50';
      case 'epic': return 'shadow-purple-400/50';
      case 'legendary': return 'shadow-orange-400/50';
      default: return '';
    }
  };

  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      trophy: Trophy,
      star: Star,
      zap: Zap,
      target: Target,
      award: Award,
      crown: Crown,
      skull: Skull,
      ghost: Ghost,
    };
    const Icon = icons[iconName] || Trophy;
    return <Icon className="w-8 h-8" />;
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalPoints = achievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.points, 0);

  return (
    <>
      {/* Achievement Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowModal(true)}
        className="fixed top-4 right-4 z-40 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg border-2 border-haunted-orange transition-all"
      >
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-haunted-orange" />
          <span className="text-white font-semibold">{unlockedCount}/{achievements.length}</span>
        </div>
      </motion.button>

      {/* Achievement Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 rounded-lg p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto border-2 border-haunted-purple"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-haunted-purple flex items-center gap-2">
                    <Trophy className="w-8 h-8" />
                    Achievements
                  </h2>
                  <p className="text-gray-400 mt-1">
                    {unlockedCount} unlocked • {totalPoints} points earned
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    whileHover={{ scale: 1.02 }}
                    className={`
                      relative bg-gray-800 rounded-lg p-4 border-2 transition-all
                      ${achievement.unlocked 
                        ? `${getRarityColor(achievement.rarity)} shadow-lg ${getRarityGlow(achievement.rarity)}`
                        : 'border-gray-700 opacity-60'
                      }
                    `}
                  >
                    {/* Rarity Badge */}
                    <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold ${getRarityColor(achievement.rarity)}`}>
                      {achievement.rarity.toUpperCase()}
                    </div>

                    {/* Icon */}
                    <div className={`mb-3 ${achievement.unlocked ? getRarityColor(achievement.rarity).split(' ')[0] : 'text-gray-600'}`}>
                      {getIcon(achievement.icon)}
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-lg font-bold text-white mb-1">{achievement.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">{achievement.description}</p>

                    {/* Progress Bar */}
                    {!achievement.unlocked && (
                      <div className="mb-2">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Progress</span>
                          <span>{achievement.progress}/{achievement.maxProgress}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                            className="bg-haunted-purple h-2 rounded-full"
                          />
                        </div>
                      </div>
                    )}

                    {/* Points */}
                    <div className="flex items-center gap-1 text-haunted-orange">
                      <Star className="w-4 h-4" />
                      <span className="font-semibold text-sm">{achievement.points} pts</span>
                    </div>

                    {/* Unlocked Badge */}
                    {achievement.unlocked && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-2 left-2 bg-haunted-green text-black px-2 py-1 rounded text-xs font-bold"
                      >
                        ✓ UNLOCKED
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recent Unlock Toast */}
      <AnimatePresence>
        {recentUnlock && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="fixed bottom-4 right-4 z-50 bg-gray-900 rounded-lg p-4 border-2 border-haunted-orange shadow-2xl max-w-sm"
          >
            <div className="flex items-start gap-3">
              <div className={`${getRarityColor(recentUnlock.rarity).split(' ')[0]}`}>
                {getIcon(recentUnlock.icon)}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-white mb-1">🎉 Achievement Unlocked!</h4>
                <p className="text-sm text-haunted-orange font-semibold">{recentUnlock.title}</p>
                <p className="text-xs text-gray-400 mt-1">{recentUnlock.description}</p>
                <div className="flex items-center gap-1 text-haunted-orange mt-2">
                  <Star className="w-3 h-3" />
                  <span className="text-xs font-semibold">+{recentUnlock.points} points</span>
                </div>
              </div>
              <button
                onClick={() => setRecentUnlock(null)}
                className="text-gray-400 hover:text-white"
              >
                ×
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Hook for managing achievements
export function useAchievements(roomName: string) {
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    // Load achievements from localStorage or API
    const stored = localStorage.getItem(`achievements_${roomName}`);
    if (stored) {
      setAchievements(JSON.parse(stored));
    } else {
      // Initialize default achievements
      setAchievements(getDefaultAchievements(roomName));
    }
  }, [roomName]);

  const updateProgress = (achievementId: string, progress: number) => {
    setAchievements(prev => {
      const updated = prev.map(a => {
        if (a.id === achievementId) {
          const newProgress = Math.min(progress, a.maxProgress);
          return {
            ...a,
            progress: newProgress,
            unlocked: newProgress >= a.maxProgress
          };
        }
        return a;
      });
      localStorage.setItem(`achievements_${roomName}`, JSON.stringify(updated));
      return updated;
    });
  };

  const checkAchievement = (condition: string, value: number) => {
    // Auto-check common achievement conditions
    const mapping: Record<string, string> = {
      'score': 'score_milestone',
      'streak': 'streak_master',
      'perfect': 'perfect_run',
    };
    const achievementId = mapping[condition];
    if (achievementId) {
      updateProgress(achievementId, value);
    }
  };

  return { achievements, updateProgress, checkAchievement };
}

function getDefaultAchievements(roomName: string): Achievement[] {
  return [
    {
      id: 'first_challenge',
      title: 'First Steps',
      description: 'Complete your first challenge',
      icon: 'ghost',
      rarity: 'common',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
      points: 10
    },
    {
      id: 'score_milestone',
      title: 'Point Hunter',
      description: 'Reach 100 points',
      icon: 'target',
      rarity: 'rare',
      unlocked: false,
      progress: 0,
      maxProgress: 100,
      points: 25
    },
    {
      id: 'streak_master',
      title: 'Streak Master',
      description: 'Get a 5x streak',
      icon: 'zap',
      rarity: 'epic',
      unlocked: false,
      progress: 0,
      maxProgress: 5,
      points: 50
    },
    {
      id: 'perfect_run',
      title: 'Flawless Victory',
      description: 'Complete 10 challenges without mistakes',
      icon: 'crown',
      rarity: 'legendary',
      unlocked: false,
      progress: 0,
      maxProgress: 10,
      points: 100
    },
  ];
}
