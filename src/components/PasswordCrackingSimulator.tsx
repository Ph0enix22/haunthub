import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Zap, Clock, Shield, AlertTriangle } from 'lucide-react';

interface PasswordCrackingSimulatorProps {
  password: string;
  strength: string;
  crackTime: string;
  onComplete: () => void;
}

export default function PasswordCrackingSimulator({
  password,
  strength,
  crackTime,
  onComplete
}: PasswordCrackingSimulatorProps) {
  const [isCracking, setIsCracking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [currentAttempt, setCurrentAttempt] = useState('');
  const [cracked, setCracked] = useState(false);
  const [method, setMethod] = useState<'dictionary' | 'brute-force' | 'rainbow'>('dictionary');

  const getCrackDuration = () => {
    switch (strength) {
      case 'very weak': return 2000;
      case 'weak': return 4000;
      case 'medium': return 6000;
      case 'strong': return 8000;
      case 'very strong': return 10000;
      default: return 5000;
    }
  };

  const generateRandomAttempt = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    return Array(password.length)
      .fill(0)
      .map(() => chars[Math.floor(Math.random() * chars.length)])
      .join('');
  };

  const startCracking = () => {
    setIsCracking(true);
    setProgress(0);
    setAttempts(0);
    setCracked(false);
    
    // Determine method based on strength
    if (strength === 'very weak' || strength === 'weak') {
      setMethod('dictionary');
    } else if (strength === 'medium') {
      setMethod('rainbow');
    } else {
      setMethod('brute-force');
    }
  };

  useEffect(() => {
    if (isCracking && !cracked) {
      const duration = getCrackDuration();
      const interval = 100;
      const steps = duration / interval;

      const timer = setInterval(() => {
        setProgress(prev => {
          const next = prev + (100 / steps);
          if (next >= 100) {
            setCracked(true);
            setIsCracking(false);
            onComplete();
            return 100;
          }
          return next;
        });

        setAttempts(prev => prev + Math.floor(Math.random() * 1000) + 100);
        setCurrentAttempt(generateRandomAttempt());
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isCracking, cracked]);

  const getMethodIcon = () => {
    switch (method) {
      case 'dictionary': return '📖';
      case 'rainbow': return '🌈';
      case 'brute-force': return '💪';
    }
  };

  const getMethodName = () => {
    switch (method) {
      case 'dictionary': return 'Dictionary Attack';
      case 'rainbow': return 'Rainbow Table Attack';
      case 'brute-force': return 'Brute Force Attack';
    }
  };

  const getStrengthColor = () => {
    switch (strength) {
      case 'very weak': return 'text-red-500';
      case 'weak': return 'text-orange-500';
      case 'medium': return 'text-yellow-500';
      case 'strong': return 'text-haunted-green';
      case 'very strong': return 'text-green-500';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg p-6 border-2 border-haunted-purple">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-haunted-purple" />
          <div>
            <h3 className="text-lg font-bold text-white">Password Cracking Simulator</h3>
            <div className="text-sm text-gray-400">Watch how attackers crack passwords</div>
          </div>
        </div>
        {!isCracking && !cracked && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startCracking}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold flex items-center gap-2 transition-all"
          >
            <Zap className="w-5 h-5" />
            Start Cracking
          </motion.button>
        )}
      </div>

      {/* Target Password Display */}
      <div className="bg-gray-950 rounded-lg p-4 border border-gray-800 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-bold text-gray-400">Target Password:</div>
          <div className={`text-sm font-bold ${getStrengthColor()}`}>
            {strength.toUpperCase()}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Lock className="w-5 h-5 text-gray-500" />
          <div className="flex-1 font-mono text-lg text-white bg-gray-900 px-4 py-2 rounded border border-gray-700">
            {cracked ? password : '•'.repeat(password.length)}
          </div>
          {cracked && <Unlock className="w-5 h-5 text-haunted-green" />}
        </div>
      </div>

      {/* Cracking Progress */}
      <AnimatePresence>
        {(isCracking || cracked) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {/* Method */}
            <div className="mb-4 p-3 bg-gray-800 rounded-lg border border-gray-700">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-2xl">{getMethodIcon()}</span>
                <span className="font-bold text-white">{getMethodName()}</span>
                <span className="text-gray-400">in progress...</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-400">Cracking Progress</span>
                <span className="text-sm font-bold text-haunted-purple">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="h-4 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-600 to-haunted-purple"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Current Attempt */}
            {isCracking && (
              <div className="mb-4 p-3 bg-gray-950 rounded-lg border border-gray-800">
                <div className="text-xs font-bold text-gray-400 mb-2">Current Attempt:</div>
                <div className="font-mono text-sm text-haunted-green">
                  {currentAttempt}
                </div>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-gray-800 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-white">
                  {attempts.toLocaleString()}
                </div>
                <div className="text-xs text-gray-400">Attempts</div>
              </div>
              <div className="bg-gray-800 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-haunted-orange">
                  {Math.floor(attempts / ((progress / 100) * (getCrackDuration() / 1000) || 1))}/s
                </div>
                <div className="text-xs text-gray-400">Speed</div>
              </div>
              <div className="bg-gray-800 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-haunted-purple flex items-center justify-center gap-1">
                  <Clock className="w-5 h-5" />
                  {crackTime}
                </div>
                <div className="text-xs text-gray-400">Est. Time</div>
              </div>
            </div>

            {/* Success Message */}
            {cracked && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-4 bg-red-900 bg-opacity-30 border-2 border-red-500 rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-white mb-2">
                      🔓 Password Cracked!
                    </div>
                    <div className="text-sm text-gray-300 mb-2">
                      The password "<span className="font-mono text-red-400">{password}</span>" was cracked in {crackTime} using {getMethodName().toLowerCase()}.
                    </div>
                    <div className="text-sm text-haunted-orange font-semibold">
                      💡 This demonstrates why strong, unique passwords are critical for security!
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info */}
      {!isCracking && !cracked && (
        <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
          <div className="text-sm text-gray-300">
            <strong className="text-white">How it works:</strong> This simulator demonstrates how attackers crack passwords using various methods. Weaker passwords fall quickly to dictionary attacks, while stronger passwords require brute force attempts.
          </div>
        </div>
      )}
    </div>
  );
}
