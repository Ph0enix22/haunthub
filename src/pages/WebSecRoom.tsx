import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Shield, Zap, ArrowLeft, Lock, Unlock, Star, Trophy, Target, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { webSecAPI } from '../services/api';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';

interface Quest {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  completed: boolean;
  locked: boolean;
}

interface Challenge {
  id: string;
  questId: string;
  type: string;
  question: string;
  code?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  vulnerability: string;
}

export default function WebSecRoom() {
  const { jumpscareState, triggerJumpscare } = useJumpscare();
  const navigate = useNavigate();
  const [quests, setQuests] = useState<Quest[]>([]);
  const [currentQuest, setCurrentQuest] = useState<Quest | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalCompleted, setTotalCompleted] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    loadQuests();
  }, []);

  const loadQuests = async () => {
    setLoading(true);
    try {
      const data = await webSecAPI.getQuests();
      setQuests(data.quests);
      setScore(data.score || 0);
      setTotalCompleted(data.completed || 0);
    } catch (error) {
      console.error('Failed to load quests:', error);
    } finally {
      setLoading(false);
    }
  };

  const startQuest = async (quest: Quest) => {
    if (quest.locked) return;
    
    setCurrentQuest(quest);
    setLoading(true);
    try {
      const data = await webSecAPI.getChallenge(quest.id);
      setChallenge(data.challenge);
      setSelectedAnswer(null);
      setShowResult(false);
      setShowExplanation(false);
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (selectedAnswer === null || !challenge) return;

    const correct = selectedAnswer === challenge.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    try {
      const data = await webSecAPI.submitAnswer(challenge.id, selectedAnswer);
      
      if (data.correct) {
        setScore(prev => prev + data.points);
        setStreak(prev => prev + 1);
        setTotalCompleted(prev => prev + 1);
        
        // Update quest completion
        setQuests(prev => prev.map(q => 
          q.id === currentQuest?.id ? { ...q, completed: true } : q
        ));
      } else {
        setStreak(0);
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
    }
  };

  const nextChallenge = () => {
    setCurrentQuest(null);
    setChallenge(null);
    setShowResult(false);
    setShowExplanation(false);
    loadQuests();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-haunted-green';
      case 'medium': return 'text-haunted-orange';
      case 'hard': return 'text-haunted-purple';
      default: return 'text-gray-400';
    }
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      'SQL Injection': '💉',
      'XSS': '🔗',
      'CSRF': '🎭',
      'Authentication': '🔐',
      'Authorization': '🛡️',
      'Session Management': '🎫',
      'Input Validation': '✅',
      'CORS': '🌐',
      'Security Headers': '📋',
      'API Security': '🔌',
    };
    return icons[category] || '🔒';
  };

  if (loading && !currentQuest) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>
          <Globe className="w-16 h-16 text-haunted-purple" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/mansion')}
              className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-haunted-purple flex items-center gap-2">
                <Globe className="w-8 h-8" />
                👻 Haunted Web Security Quest
              </h1>
              <p className="text-gray-400">50 spooky quests await in the cursed web realm! 🕷️</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4">
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-haunted-orange" />
                <span className="text-white font-semibold">{score} pts</span>
              </div>
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-haunted-purple" />
                <span className="text-white font-semibold">{streak} streak</span>
              </div>
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-haunted-green" />
                <span className="text-white font-semibold">{totalCompleted} completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!currentQuest ? (
            /* Quest Selection */
            <motion.div
              key="quests"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {quests.map((quest, index) => (
                  <motion.div
                    key={quest.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: quest.locked ? 1 : 1.02 }}
                    className={`
                      relative bg-gray-800 rounded-lg p-6 border-2 transition-all
                      ${quest.completed ? 'border-haunted-green' : 'border-gray-700'}
                      ${quest.locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-haunted-purple'}
                    `}
                    onClick={() => !quest.locked && startQuest(quest)}
                  >
                    {/* Quest Status Icons */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      {quest.completed && (
                        <CheckCircle className="w-6 h-6 text-haunted-green" />
                      )}
                      {quest.locked && (
                        <Lock className="w-6 h-6 text-gray-500" />
                      )}
                      {!quest.locked && !quest.completed && (
                        <Unlock className="w-6 h-6 text-haunted-orange" />
                      )}
                    </div>

                    {/* Category Icon */}
                    <div className="text-4xl mb-3">
                      {getCategoryIcon(quest.category)}
                    </div>

                    {/* Quest Info */}
                    <h3 className="text-xl font-bold text-white mb-2">{quest.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{quest.description}</p>

                    {/* Quest Meta */}
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-semibold ${getDifficultyColor(quest.difficulty)}`}>
                        {quest.difficulty.toUpperCase()}
                      </span>
                      <div className="flex items-center gap-1 text-haunted-orange">
                        <Star className="w-4 h-4" />
                        <span className="font-semibold">{quest.points}</span>
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="mt-3 inline-block bg-gray-700 px-3 py-1 rounded-full text-xs text-gray-300">
                      {quest.category}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* Challenge View */
            <motion.div
              key="challenge"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-gray-800 rounded-lg p-8 border-2 border-haunted-purple">
                {/* Quest Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{currentQuest.title}</h2>
                    <div className="flex items-center gap-3">
                      <span className="text-sm bg-gray-700 px-3 py-1 rounded-full">
                        {currentQuest.category}
                      </span>
                      <span className={`text-sm font-semibold ${getDifficultyColor(currentQuest.difficulty)}`}>
                        {currentQuest.difficulty.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-haunted-orange">
                    <Target className="w-6 h-6" />
                    <span className="text-2xl font-bold">{currentQuest.points}</span>
                  </div>
                </div>

                {challenge && (
                  <>
                    {/* Challenge Question */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-white mb-3">{challenge.question}</h3>
                      
                      {/* Code Block if present */}
                      {challenge.code && (
                        <div className="bg-gray-900 rounded-lg p-4 mb-4 overflow-x-auto">
                          <pre className="text-sm text-haunted-green font-mono">
                            <code>{challenge.code}</code>
                          </pre>
                        </div>
                      )}

                      {/* Vulnerability Badge */}
                      <div className="inline-flex items-center gap-2 bg-red-900 bg-opacity-30 border border-red-500 px-3 py-1 rounded-lg mb-4">
                        <Shield className="w-4 h-4 text-red-400" />
                        <span className="text-sm text-red-300">Vulnerability: {challenge.vulnerability}</span>
                      </div>
                    </div>

                    {/* Answer Options */}
                    <div className="space-y-3 mb-6">
                      {challenge.options.map((option, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => !showResult && setSelectedAnswer(index)}
                          disabled={showResult}
                          className={`
                            w-full text-left p-4 rounded-lg border-2 transition-all
                            ${selectedAnswer === index 
                              ? showResult
                                ? index === challenge.correctAnswer
                                  ? 'border-haunted-green bg-green-900 bg-opacity-20'
                                  : 'border-red-500 bg-red-900 bg-opacity-20'
                                : 'border-haunted-purple bg-purple-900 bg-opacity-20'
                              : 'border-gray-700 bg-gray-700 hover:border-gray-600'
                            }
                            ${showResult && index === challenge.correctAnswer && 'border-haunted-green bg-green-900 bg-opacity-20'}
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`
                              w-8 h-8 rounded-full flex items-center justify-center font-bold
                              ${selectedAnswer === index 
                                ? showResult
                                  ? index === challenge.correctAnswer
                                    ? 'bg-haunted-green text-black'
                                    : 'bg-red-500 text-white'
                                  : 'bg-haunted-purple text-white'
                                : 'bg-gray-600 text-white'
                              }
                              ${showResult && index === challenge.correctAnswer && 'bg-haunted-green text-black'}
                            `}>
                              {String.fromCharCode(65 + index)}
                            </div>
                            <span className="text-white">{option}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    {!showResult ? (
                      <button
                        onClick={submitAnswer}
                        disabled={selectedAnswer === null}
                        className="w-full bg-haunted-purple hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-all"
                      >
                        Submit Answer
                      </button>
                    ) : (
                      <div className="space-y-4">
                        {/* Result Message */}
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className={`p-4 rounded-lg border-2 ${
                            isCorrect 
                              ? 'bg-green-900 bg-opacity-20 border-haunted-green' 
                              : 'bg-red-900 bg-opacity-20 border-red-500'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            {isCorrect ? (
                              <CheckCircle className="w-6 h-6 text-haunted-green" />
                            ) : (
                              <Target className="w-6 h-6 text-red-400" />
                            )}
                            <div>
                              <h4 className="font-bold text-white">
                                {isCorrect ? '🎉 Correct!' : '❌ Incorrect'}
                              </h4>
                              <p className="text-sm text-gray-300">
                                {isCorrect 
                                  ? `+${currentQuest.points} points! Streak: ${streak}` 
                                  : 'Streak reset. Try another quest!'}
                              </p>
                            </div>
                          </div>
                        </motion.div>

                        {/* Explanation */}
                        <button
                          onClick={() => setShowExplanation(!showExplanation)}
                          className="w-full bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg font-semibold transition-all"
                        >
                          {showExplanation ? 'Hide' : 'Show'} Explanation
                        </button>

                        {showExplanation && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            className="bg-gray-900 rounded-lg p-4 border border-haunted-green"
                          >
                            <h4 className="font-bold text-haunted-green mb-2">📚 Explanation:</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">{challenge.explanation}</p>
                          </motion.div>
                        )}

                        {/* Next Challenge Button */}
                        <button
                          onClick={nextChallenge}
                          className="w-full bg-haunted-orange hover:bg-opacity-90 px-6 py-3 rounded-lg font-semibold transition-all"
                        >
                          Next Quest →
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <HelpChatbot currentRoom="websec" currentLevel={totalCompleted} />
    </div>
  );
}
