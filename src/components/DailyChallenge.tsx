import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Star, Trophy, Clock, Flame, Gift } from 'lucide-react';

interface DailyChallengeData {
  id: string;
  date: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  bonusPoints: number;
  timeLimit?: number;
  completed: boolean;
  streak: number;
}

interface DailyChallengeProps {
  room: string;
  onStart: (challenge: DailyChallengeData) => void;
}

export default function DailyChallenge({ room, onStart }: DailyChallengeProps) {
  const [challenge, setChallenge] = useState<DailyChallengeData | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDailyChallenge();
  }, [room]);

  const loadDailyChallenge = async () => {
    setLoading(true);
    try {
      // Check if today's challenge is already completed
      const today = new Date().toISOString().split('T')[0];
      const completedKey = `daily_${room}_${today}`;
      const completed = localStorage.getItem(completedKey) === 'true';

      // Load streak
      const streakData = localStorage.getItem(`daily_streak_${room}`);
      const currentStreak = streakData ? JSON.parse(streakData) : { count: 0, lastDate: null };
      
      // Check if streak is still valid (completed yesterday)
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      
      if (currentStreak.lastDate !== yesterdayStr && currentStreak.lastDate !== today) {
        currentStreak.count = 0;
      }
      
      setStreak(currentStreak.count);

      // Generate daily challenge (in real app, this would come from API)
      const dailyChallenge: DailyChallengeData = {
        id: `daily_${today}_${room}`,
        date: today,
        title: getDailyChallengeTitle(room),
        description: getDailyChallengeDescription(room),
        difficulty: getDailyDifficulty(),
        points: 100,
        bonusPoints: 50 + (currentStreak.count * 10),
        timeLimit: 300, // 5 minutes
        completed,
        streak: currentStreak.count
      };

      setChallenge(dailyChallenge);
    } catch (error) {
      console.error('Failed to load daily challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStart = () => {
    if (challenge && !challenge.completed) {
      onStart(challenge);
      setShowModal(false);
    }
  };

  const getDailyDifficulty = (): 'easy' | 'medium' | 'hard' => {
    const day = new Date().getDay();
    if (day === 0 || day === 6) return 'hard'; // Weekend challenges are harder
    if (day === 1) return 'easy'; // Monday is easier
    return 'medium';
  };

  const getDailyChallengeTitle = (room: string): string => {
    const titles: Record<string, string[]> = {
      phishing: [
        'The Phantom Phisher',
        'Email from the Crypt',
        'Spooky Sender Mystery',
        'Haunted Inbox Challenge'
      ],
      network: [
        'Ghostly Traffic Analysis',
        'Spectral Packet Hunt',
        'Paranormal Protocol',
        'Ethereal Network Scan'
      ],
      malware: [
        'Cursed Code Analysis',
        'Demonic Binary Hunt',
        'Possessed Program Detection',
        'Malicious Spirit Finder'
      ],
      password: [
        'Vault of Secrets',
        'Cryptic Password Puzzle',
        'Guardian of the Keys',
        'Cipher Chamber Challenge'
      ]
    };
    
    const roomTitles = titles[room] || ['Daily Challenge'];
    const index = new Date().getDate() % roomTitles.length;
    return roomTitles[index];
  };

  const getDailyChallengeDescription = (room: string): string => {
    const descriptions: Record<string, string> = {
      phishing: 'Identify the most sophisticated phishing attempt of the day. Extra points for speed!',
      network: 'Analyze today\'s suspicious network traffic and find all anomalies.',
      malware: 'Examine this cursed binary and identify its malicious behaviors.',
      password: 'Crack the daily password puzzle using your cryptographic skills.'
    };
    return descriptions[room] || 'Complete today\'s special challenge for bonus rewards!';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-haunted-green';
      case 'medium': return 'text-haunted-orange';
      case 'hard': return 'text-haunted-purple';
      default: return 'text-gray-400';
    }
  };

  if (loading || !challenge) {
    return null;
  }

  return (
    <>
      {/* Daily Challenge Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowModal(true)}
        className={`
          fixed bottom-4 left-4 z-40 rounded-lg p-4 border-2 transition-all
          ${challenge.completed
            ? 'bg-gray-800 border-gray-600 opacity-75'
            : 'bg-gradient-to-r from-haunted-purple to-haunted-orange border-haunted-orange shadow-lg shadow-haunted-orange/50'
          }
        `}
      >
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-white" />
          <div className="text-left">
            <div className="text-white font-bold text-sm">Daily Challenge</div>
            <div className="text-xs text-gray-300">
              {challenge.completed ? '✓ Completed' : 'Available Now!'}
            </div>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1 bg-haunted-orange text-black px-2 py-1 rounded-full">
              <Flame className="w-3 h-3" />
              <span className="text-xs font-bold">{streak}</span>
            </div>
          )}
        </div>
      </motion.button>

      {/* Daily Challenge Modal */}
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
              className="bg-gray-900 rounded-lg p-8 max-w-2xl w-full border-2 border-haunted-orange shadow-2xl"
            >
              {/* Header */}
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block mb-4"
                >
                  <Calendar className="w-16 h-16 text-haunted-orange" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">{challenge.title}</h2>
                <p className="text-gray-400">{challenge.description}</p>
              </div>

              {/* Challenge Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="w-5 h-5 text-haunted-orange" />
                    <span className="text-sm text-gray-400">Base Reward</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{challenge.points} pts</div>
                </div>

                <div className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Gift className="w-5 h-5 text-haunted-purple" />
                    <span className="text-sm text-gray-400">Bonus Reward</span>
                  </div>
                  <div className="text-2xl font-bold text-haunted-purple">+{challenge.bonusPoints} pts</div>
                </div>

                <div className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-5 h-5 text-haunted-green" />
                    <span className="text-sm text-gray-400">Difficulty</span>
                  </div>
                  <div className={`text-xl font-bold ${getDifficultyColor(challenge.difficulty)}`}>
                    {challenge.difficulty.toUpperCase()}
                  </div>
                </div>

                <div className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-blue-400" />
                    <span className="text-sm text-gray-400">Time Limit</span>
                  </div>
                  <div className="text-xl font-bold text-white">
                    {challenge.timeLimit ? `${Math.floor(challenge.timeLimit / 60)}:${(challenge.timeLimit % 60).toString().padStart(2, '0')}` : 'None'}
                  </div>
                </div>
              </div>

              {/* Streak Info */}
              {streak > 0 && (
                <div className="bg-gradient-to-r from-orange-900 to-red-900 bg-opacity-30 border border-haunted-orange rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Flame className="w-8 h-8 text-haunted-orange" />
                    <div>
                      <h4 className="font-bold text-white">🔥 {streak} Day Streak!</h4>
                      <p className="text-sm text-gray-300">
                        Keep it going! Bonus points increase with your streak.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                {!challenge.completed ? (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleStart}
                      className="flex-1 bg-gradient-to-r from-haunted-purple to-haunted-orange text-white px-6 py-3 rounded-lg font-bold text-lg"
                    >
                      Start Challenge
                    </motion.button>
                    <button
                      onClick={() => setShowModal(false)}
                      className="px-6 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-700 transition-all"
                    >
                      Later
                    </button>
                  </>
                ) : (
                  <div className="flex-1 bg-gray-800 text-center py-3 rounded-lg">
                    <div className="text-haunted-green font-bold text-lg">✓ Completed Today!</div>
                    <div className="text-sm text-gray-400 mt-1">Come back tomorrow for a new challenge</div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Hook for managing daily challenge completion
export function useDailyChallenge(room: string) {
  const completeChallenge = (challengeId: string, score: number) => {
    const today = new Date().toISOString().split('T')[0];
    const completedKey = `daily_${room}_${today}`;
    localStorage.setItem(completedKey, 'true');

    // Update streak
    const streakData = localStorage.getItem(`daily_streak_${room}`);
    const currentStreak = streakData ? JSON.parse(streakData) : { count: 0, lastDate: null };
    
    currentStreak.count += 1;
    currentStreak.lastDate = today;
    
    localStorage.setItem(`daily_streak_${room}`, JSON.stringify(currentStreak));

    return currentStreak.count;
  };

  return { completeChallenge };
}
