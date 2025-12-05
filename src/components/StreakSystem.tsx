import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Trophy, Gift, Star } from 'lucide-react';
import { gamificationEngine } from '../services/gamificationEngine';
import type { Streak } from '../types/gamification';

interface StreakSystemProps {
  userId: string;
  lastActivity: Date;
  currentStreak: number;
}

export default function StreakSystem({ userId, lastActivity, currentStreak }: StreakSystemProps) {
  const [streak, setStreak] = useState<Streak | null>(null);
  const [showReward, setShowReward] = useState(false);
  const [claimedReward, setClaimedReward] = useState<any>(null);

  useEffect(() => {
    const streakData = gamificationEngine.updateStreak(lastActivity, currentStreak);
    setStreak(streakData);
  }, [lastActivity, currentStreak]);

  const claimReward = (reward: any) => {
    setClaimedReward(reward);
    setShowReward(true);
    setTimeout(() => setShowReward(false), 3000);
  };

  if (!streak) return null;

  return (
    <div className="relative">
      {/* Streak Display */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-4 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ 
                rotate: [0, -10, 10, -10, 0],
                scale: [1, 1.1, 1.1, 1.1, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3
              }}
            >
              <Flame className="w-8 h-8 text-yellow-300" />
            </motion.div>
            <div>
              <div className="text-3xl font-bold text-white">{streak.current}</div>
              <div className="text-xs text-orange-200">Day Streak</div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-lg font-bold text-yellow-300">{streak.multiplier}x</div>
            <div className="text-xs text-orange-200">Multiplier</div>
          </div>
        </div>

        {/* Progress to Next Milestone */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-orange-200 mb-1">
            <span>Next Milestone</span>
            <span>{streak.nextMilestone} days</span>
          </div>
          <div className="w-full bg-orange-900/50 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(streak.current / streak.nextMilestone) * 100}%` }}
              className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full"
            />
          </div>
        </div>

        {/* Longest Streak */}
        {streak.longest > streak.current && (
          <div className="mt-2 text-center">
            <div className="text-xs text-orange-300">
              <Trophy className="w-3 h-3 inline mr-1" />
              Personal Best: {streak.longest} days
            </div>
          </div>
        )}
      </motion.div>

      {/* Rewards */}
      {streak.rewards.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 space-y-2"
        >
          <h4 className="text-white font-semibold flex items-center gap-2">
            <Gift className="w-4 h-4 text-purple-400" />
            Streak Rewards
          </h4>
          {streak.rewards.map((reward, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-3 rounded-lg border ${
                reward.claimed 
                  ? 'bg-gray-800/50 border-gray-700' 
                  : 'bg-purple-900/20 border-purple-500/30 hover:bg-purple-900/30 cursor-pointer'
              }`}
              onClick={() => !reward.claimed && claimReward(reward)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">{reward.day} Day Milestone</div>
                  <div className="text-sm text-gray-400">
                    {reward.type === 'points' && `${reward.value} Points`}
                    {reward.type === 'cosmetic' && `Cosmetic: ${reward.value}`}
                    {reward.type === 'title' && `Title: ${reward.value}`}
                  </div>
                </div>
                {reward.claimed ? (
                  <span className="text-green-400">✓ Claimed</span>
                ) : (
                  <Star className="w-5 h-5 text-yellow-400" />
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Reward Notification */}
      <AnimatePresence>
        {showReward && claimedReward && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-xl shadow-2xl"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-3"
              >
                <Star className="w-12 h-12 text-yellow-300" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-2">Reward Claimed!</h3>
              <p className="text-purple-200">
                {claimedReward.type === 'points' && `+${claimedReward.value} Points`}
                {claimedReward.type === 'cosmetic' && `Unlocked: ${claimedReward.value}`}
                {claimedReward.type === 'title' && `New Title: ${claimedReward.value}`}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
