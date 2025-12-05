import { motion } from 'framer-motion';
import { Trophy, Target, Flame, Star, TrendingUp, Award, Zap, Clock } from 'lucide-react';

interface StatsDashboardProps {
  score: number;
  accuracy: number;
  streak: number;
  totalAttempts: number;
  correctAnswers: number;
  averageTime?: number;
  rank?: number;
  achievements?: number;
}

export default function StatsDashboard({
  score,
  accuracy,
  streak,
  totalAttempts,
  correctAnswers,
  averageTime = 0,
  rank = 0,
  achievements = 0
}: StatsDashboardProps) {
  const stats = [
    {
      icon: Trophy,
      label: 'Total Score',
      value: score.toLocaleString(),
      color: 'text-haunted-orange',
      bgColor: 'bg-orange-900',
    },
    {
      icon: Target,
      label: 'Accuracy',
      value: `${accuracy}%`,
      color: 'text-haunted-green',
      bgColor: 'bg-green-900',
    },
    {
      icon: Flame,
      label: 'Best Streak',
      value: `${streak}x`,
      color: 'text-haunted-purple',
      bgColor: 'bg-purple-900',
    },
    {
      icon: Star,
      label: 'Correct',
      value: `${correctAnswers}/${totalAttempts}`,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-900',
    },
  ];

  const additionalStats = [
    {
      icon: Clock,
      label: 'Avg Time',
      value: averageTime > 0 ? `${averageTime}s` : 'N/A',
      color: 'text-blue-400',
    },
    {
      icon: TrendingUp,
      label: 'Rank',
      value: rank > 0 ? `#${rank}` : 'Unranked',
      color: 'text-haunted-purple',
    },
    {
      icon: Award,
      label: 'Achievements',
      value: achievements,
      color: 'text-haunted-orange',
    },
    {
      icon: Zap,
      label: 'Level',
      value: Math.floor(score / 1000) + 1,
      color: 'text-haunted-green',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700 hover:border-haunted-purple transition-all"
          >
            <div className={`${stat.bgColor} bg-opacity-20 w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="text-2xl font-black text-white mb-1">
              {stat.value}
            </div>
            <div className="text-xs text-gray-400 font-semibold">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Stats */}
      <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {additionalStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center gap-3"
            >
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <div>
                <div className="text-lg font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Progress to Next Level */}
      <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-gray-400">
            Level {Math.floor(score / 1000) + 1} Progress
          </span>
          <span className="text-sm font-bold text-haunted-purple">
            {score % 1000} / 1000 XP
          </span>
        </div>
        <div className="h-3 bg-gray-900 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-haunted-purple to-haunted-orange"
            initial={{ width: 0 }}
            animate={{ width: `${(score % 1000) / 10}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
            />
          </motion.div>
        </div>
      </div>

      {/* Performance Indicator */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg p-4 border-2 border-haunted-purple">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-400 mb-1">Performance Rating</div>
            <div className="text-2xl font-black text-white">
              {accuracy >= 90 ? '🔥 Excellent' : accuracy >= 75 ? '⭐ Great' : accuracy >= 60 ? '👍 Good' : '📈 Keep Practicing'}
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-black text-haunted-purple">
              {accuracy >= 90 ? 'S' : accuracy >= 75 ? 'A' : accuracy >= 60 ? 'B' : 'C'}
            </div>
            <div className="text-xs text-gray-400">Grade</div>
          </div>
        </div>
      </div>
    </div>
  );
}
