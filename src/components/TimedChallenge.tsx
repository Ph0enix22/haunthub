import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, AlertTriangle } from 'lucide-react';

interface TimedChallengeProps {
  timeLimit: number; // in seconds
  onTimeUp: () => void;
  onComplete?: (timeRemaining: number) => void;
  showWarning?: boolean;
  warningThreshold?: number; // seconds
  bonusTime?: number;
}

export default function TimedChallenge({
  timeLimit,
  onTimeUp,
  onComplete,
  showWarning = true,
  warningThreshold = 10,
  bonusTime = 0
}: TimedChallengeProps) {
  const [timeRemaining, setTimeRemaining] = useState(timeLimit + bonusTime);
  const [isWarning, setIsWarning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPaused) return;

    intervalRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          onTimeUp();
          return 0;
        }
        
        const newTime = prev - 1;
        if (showWarning && newTime <= warningThreshold && !isWarning) {
          setIsWarning(true);
        }
        
        return newTime;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, isWarning]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressColor = () => {
    const percentage = (timeRemaining / timeLimit) * 100;
    if (percentage > 50) return 'bg-haunted-green';
    if (percentage > 25) return 'bg-haunted-orange';
    return 'bg-red-500';
  };

  const addBonusTime = (seconds: number) => {
    setTimeRemaining(prev => prev + seconds);
    setIsWarning(false);
  };

  return (
    <motion.div
      animate={isWarning ? { scale: [1, 1.05, 1] } : {}}
      transition={{ duration: 0.5, repeat: isWarning ? Infinity : 0 }}
      className={`
        relative bg-gray-800 rounded-lg p-4 border-2 transition-all
        ${isWarning ? 'border-red-500 shadow-lg shadow-red-500/50' : 'border-gray-700'}
      `}
    >
      {/* Timer Display */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Clock className={`w-5 h-5 ${isWarning ? 'text-red-500' : 'text-haunted-purple'}`} />
          <span className="text-sm font-semibold text-gray-400">Time Remaining</span>
        </div>
        <div className={`text-2xl font-bold ${isWarning ? 'text-red-500' : 'text-white'}`}>
          {formatTime(timeRemaining)}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: `${(timeRemaining / (timeLimit + bonusTime)) * 100}%` }}
          className={`h-3 ${getProgressColor()} transition-all`}
        />
      </div>

      {/* Warning Message */}
      {isWarning && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex items-center gap-2 text-red-500 text-sm font-semibold"
        >
          <AlertTriangle className="w-4 h-4" />
          <span>⚠️ Time running out!</span>
        </motion.div>
      )}

      {/* Bonus Time Indicator */}
      {bonusTime > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 bg-haunted-green text-black px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1"
        >
          <Zap className="w-3 h-3" />
          +{bonusTime}s
        </motion.div>
      )}
    </motion.div>
  );
}

// Hook for managing timed challenges
export function useTimedChallenge(initialTime: number) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [isActive, setIsActive] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const start = () => setIsActive(true);
  const pause = () => setIsActive(false);
  const reset = () => {
    setTimeRemaining(initialTime);
    setIsActive(false);
    setIsComplete(false);
  };
  const addTime = (seconds: number) => setTimeRemaining(prev => prev + seconds);

  const complete = () => {
    setIsActive(false);
    setIsComplete(true);
  };

  return {
    timeRemaining,
    isActive,
    isComplete,
    start,
    pause,
    reset,
    addTime,
    complete
  };
}
