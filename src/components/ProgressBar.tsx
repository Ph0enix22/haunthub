import { motion } from 'framer-motion';
import { Trophy, Star, Target } from 'lucide-react';

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
  showStats?: boolean;
  score?: number;
  stars?: number;
}

export default function ProgressBar({ 
  current, 
  total, 
  label = 'Progress',
  showStats = false,
  score = 0,
  stars = 0
}: ProgressBarProps) {
  const percentage = Math.min((current / total) * 100, 100);
  const isComplete = current >= total;

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-gray-300">{label}</span>
        <span className="text-sm font-bold text-haunted-purple">
          {current} / {total}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="relative h-6 bg-gray-800 rounded-full overflow-hidden border-2 border-gray-700">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`h-full ${
            isComplete
              ? 'bg-gradient-to-r from-haunted-green to-haunted-purple'
              : 'bg-gradient-to-r from-haunted-orange to-haunted-purple'
          } relative`}
        >
          {/* Shine effect */}
          <motion.div
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
          />
        </motion.div>

        {/* Percentage Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-white drop-shadow-lg">
            {Math.round(percentage)}%
          </span>
        </div>
      </div>

      {/* Stats */}
      {showStats && (
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1 text-haunted-orange">
            <Trophy className="w-4 h-4" />
            <span className="text-xs font-semibold">{score} pts</span>
          </div>
          <div className="flex items-center gap-1 text-haunted-orange">
            <Star className="w-4 h-4" />
            <span className="text-xs font-semibold">{stars} stars</span>
          </div>
          <div className="flex items-center gap-1 text-haunted-green">
            <Target className="w-4 h-4" />
            <span className="text-xs font-semibold">
              {Math.round(percentage)}% Complete
            </span>
          </div>
        </div>
      )}

      {/* Completion Message */}
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-center text-sm font-bold text-haunted-green"
        >
          🎉 Room Complete! Amazing work!
        </motion.div>
      )}
    </div>
  );
}
