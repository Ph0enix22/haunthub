import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Zap, Target, Award } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: 'trophy' | 'star' | 'zap' | 'target' | 'award';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface AchievementToastProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export default function AchievementToast({ achievement, onClose }: AchievementToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (achievement) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onClose, 300);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [achievement, onClose]);

  if (!achievement) return null;

  const getIcon = () => {
    const iconClass = "w-8 h-8";
    switch (achievement.icon) {
      case 'trophy': return <Trophy className={iconClass} />;
      case 'star': return <Star className={iconClass} />;
      case 'zap': return <Zap className={iconClass} />;
      case 'target': return <Target className={iconClass} />;
      case 'award': return <Award className={iconClass} />;
    }
  };

  const getRarityColor = () => {
    switch (achievement.rarity) {
      case 'common': return 'from-gray-600 to-gray-800 border-gray-500';
      case 'rare': return 'from-blue-600 to-blue-800 border-blue-500';
      case 'epic': return 'from-purple-600 to-purple-800 border-purple-500';
      case 'legendary': return 'from-yellow-600 to-orange-600 border-yellow-500';
    }
  };

  const getRarityText = () => {
    switch (achievement.rarity) {
      case 'common': return 'Common';
      case 'rare': return 'Rare';
      case 'epic': return 'Epic';
      case 'legendary': return 'Legendary';
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          className="fixed top-20 right-8 z-50 w-96"
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 0.5,
              repeat: 2,
            }}
            className={`bg-gradient-to-r ${getRarityColor()} p-6 rounded-lg shadow-2xl border-2`}
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1 }}
                className="text-white"
              >
                {getIcon()}
              </motion.div>
              <div>
                <div className="text-xs font-bold text-white opacity-75">
                  {getRarityText()} Achievement Unlocked!
                </div>
                <h3 className="text-lg font-black text-white">
                  {achievement.title}
                </h3>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-white opacity-90">
              {achievement.description}
            </p>

            {/* Sparkles */}
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: 0,
                  scale: 1,
                  x: (Math.random() - 0.5) * 200,
                  y: (Math.random() - 0.5) * 200,
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.1,
                }}
                className="absolute top-1/2 left-1/2 w-1 h-1 bg-white rounded-full"
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Achievement definitions
export const ACHIEVEMENTS: Record<string, Achievement> = {
  FIRST_BLOOD: {
    id: 'first_blood',
    title: 'First Blood',
    description: 'Complete your first challenge',
    icon: 'trophy',
    rarity: 'common',
  },
  PERFECT_SCORE: {
    id: 'perfect_score',
    title: 'Perfectionist',
    description: 'Complete a room with 100% accuracy',
    icon: 'star',
    rarity: 'rare',
  },
  SPEED_DEMON: {
    id: 'speed_demon',
    title: 'Speed Demon',
    description: 'Complete 10 challenges in under 5 minutes',
    icon: 'zap',
    rarity: 'epic',
  },
  COMBO_MASTER: {
    id: 'combo_master',
    title: 'Combo Master',
    description: 'Achieve a 10x combo streak',
    icon: 'target',
    rarity: 'epic',
  },
  LEGEND: {
    id: 'legend',
    title: 'Legendary Hunter',
    description: 'Complete all rooms with perfect scores',
    icon: 'award',
    rarity: 'legendary',
  },
};
