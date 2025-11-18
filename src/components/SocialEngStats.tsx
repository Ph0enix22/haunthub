import { motion } from 'framer-motion';
import { Award, Target, Clock, Zap, TrendingUp, Shield } from 'lucide-react';

interface StatsProps {
  stats: {
    totalAttempts: number;
    correctAnswers: number;
    totalPoints: number;
    bestStreak: number;
    currentStreak: number;
    averageTime: number;
    successRate: number;
    byType: Record<string, { attempts: number; correct: number }>;
    byDifficulty: Record<string, { attempts: number; correct: number }>;
  };
}

export default function SocialEngStats({ stats }: StatsProps) {
  const getSuccessRateColor = (rate: number) => {
    if (rate >= 80) return 'text-green-500';
    if (rate >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getTypeSuccessRate = (type: string) => {
    const data = stats.byType[type];
    if (!data || data.attempts === 0) return 0;
    return Math.round((data.correct / data.attempts) * 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-900 rounded-lg p-6 box-glow"
    >
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-6 h-6 text-haunted-purple" />
        <h2 className="text-2xl font-bold text-white">Your Statistics</h2>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800 p-4 rounded-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-haunted-orange" />
            <span className="text-gray-400 text-sm">Attempts</span>
          </div>
          <div className="text-3xl font-bold text-white">{stats.totalAttempts}</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800 p-4 rounded-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-haunted-green" />
            <span className="text-gray-400 text-sm">Success Rate</span>
          </div>
          <div className={`text-3xl font-bold ${getSuccessRateColor(stats.successRate)}`}>
            {stats.successRate}%
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800 p-4 rounded-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-5 h-5 text-haunted-purple" />
            <span className="text-gray-400 text-sm">Total Points</span>
          </div>
          <div className="text-3xl font-bold text-haunted-purple">{stats.totalPoints}</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800 p-4 rounded-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-haunted-orange" />
            <span className="text-gray-400 text-sm">Best Streak</span>
          </div>
          <div className="text-3xl font-bold text-haunted-orange">{stats.bestStreak}x</div>
        </motion.div>
      </div>

      {/* Average Time */}
      <div className="bg-gray-800 p-4 rounded-lg mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            <span className="text-gray-300">Average Response Time</span>
          </div>
          <div className="text-2xl font-bold text-blue-400">{stats.averageTime}s</div>
        </div>
      </div>

      {/* Performance by Type */}
      {Object.keys(stats.byType).length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-300 mb-3">Performance by Attack Type</h3>
          <div className="space-y-3">
            {Object.entries(stats.byType).map(([type, data]) => {
              const successRate = getTypeSuccessRate(type);
              return (
                <div key={type} className="bg-gray-800 p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white capitalize">{type}</span>
                    <span className={`font-semibold ${getSuccessRateColor(successRate)}`}>
                      {successRate}%
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-400">
                    <span>Attempts: {data.attempts}</span>
                    <span>Correct: {data.correct}</span>
                  </div>
                  <div className="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${successRate}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className={`h-full ${
                        successRate >= 80 ? 'bg-green-500' :
                        successRate >= 60 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Performance by Difficulty */}
      {Object.keys(stats.byDifficulty).length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-300 mb-3">Performance by Difficulty</h3>
          <div className="grid grid-cols-3 gap-3">
            {['easy', 'medium', 'hard'].map(difficulty => {
              const data = stats.byDifficulty[difficulty];
              if (!data) return null;
              const successRate = Math.round((data.correct / data.attempts) * 100);
              return (
                <div key={difficulty} className="bg-gray-800 p-3 rounded-lg text-center">
                  <div className="text-gray-400 text-sm capitalize mb-1">{difficulty}</div>
                  <div className={`text-2xl font-bold ${getSuccessRateColor(successRate)}`}>
                    {successRate}%
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {data.correct}/{data.attempts}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* No data message */}
      {stats.totalAttempts === 0 && (
        <div className="text-center py-8 text-gray-400">
          <Shield className="w-16 h-16 mx-auto mb-3 opacity-50" />
          <p>Complete scenarios to see your statistics</p>
        </div>
      )}
    </motion.div>
  );
}
