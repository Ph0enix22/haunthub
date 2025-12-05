import { motion } from 'framer-motion';
import { User, Trophy, Flame, Star, TrendingUp, Calendar, Clock } from 'lucide-react';
import { useUserProfile } from '../contexts/UserProfileContext';
import { useAuth } from '../contexts/AuthContext';

export default function UserProfileCard() {
  const { user } = useAuth();
  const { stats, loading } = useUserProfile();

  if (!user || loading || !stats) {
    return null;
  }

  const xpPercentage = (stats.xp / stats.xpToNextLevel) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="haunted-card rounded-xl p-6 nightmare-glow shadow-creature relative overflow-hidden"
    >
      <div className="fog-effect opacity-20" />

      {/* Header */}
      <div className="flex items-center gap-4 mb-4 relative z-10">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-haunted-purple to-haunted-orange flex items-center justify-center">
          <User className="w-8 h-8 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-black text-white creepy-text">{user.name}</h3>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-haunted-orange font-bold">Level {stats.level}</span>
            <span className="text-gray-500">•</span>
            <span className="text-haunted-green font-bold">{stats.totalScore} pts</span>
          </div>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="mb-4 relative z-10">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>XP Progress</span>
          <span>{stats.xp} / {stats.xpToNextLevel}</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${xpPercentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-haunted-purple to-haunted-orange"
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 relative z-10">
        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-gray-400">Challenges</span>
          </div>
          <div className="text-xl font-bold text-white">{stats.totalChallengesCompleted}</div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Flame className="w-4 h-4 text-orange-400" />
            <span className="text-xs text-gray-400">Streak</span>
          </div>
          <div className="text-xl font-bold text-white">{stats.streak} days</div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-gray-400">Achievements</span>
          </div>
          <div className="text-xl font-bold text-white">{stats.achievements.length}</div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-xs text-gray-400">Best Streak</span>
          </div>
          <div className="text-xl font-bold text-white">{stats.longestStreak}</div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-4 pt-4 border-t border-gray-700 relative z-10">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-3 h-3" />
            <span>Joined {new Date(stats.joinDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3 h-3" />
            <span>{stats.totalPlayTime} min</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
