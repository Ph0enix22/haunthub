import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Shield, ArrowLeft, Lock, Star, Trophy, Target, CheckCircle, XCircle, Flame, Code } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { apiSecAPI } from '../services/api';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';

interface Level {
  id: string;
  number: number;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  unlocked: boolean;
  completed: boolean;
  stars: number;
}

interface Challenge {
  id: string;
  levelId: string;
  scenario: string;
  apiEndpoint: string;
  request: string;
  vulnerability: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hint: string;
}

export default function APISecRoom() {
  const navigate = useNavigate();
  const [levels, setLevels] = useState<Level[]>([]);
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [totalStars, setTotalStars] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number}>>([]);
  const { jumpscareState, triggerJumpscare } = useJumpscare();

  useEffect(() => {
    loadLevels();
  }, []);

  useEffect(() => {
    loadLevels();
    
    // Fallback: force loading to false after 5 seconds
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 5000);
    
    return () => clearTimeout(timeout);
  }, []);

  const loadLevels = async () => {
    setLoading(true);
    try {
      const data = await apiSecAPI.getLevels();
      console.log('API Security levels loaded:', data);
      setLevels(data.levels || []);
      setScore(data.score || 0);
      setTotalStars(data.stars || 0);
    } catch (error) {
      console.error('Failed to load levels:', error);
      // Set empty array so page doesn't stay blank
      setLevels([]);
    } finally {
      setLoading(false);
    }
  };

  const startLevel = async (level: Level) => {
    if (!level.unlocked) return;
    
    setCurrentLevel(level);
    setLoading(true);
    try {
      const data = await apiSecAPI.getChallenge(level.id);
      setChallenge(data.challenge);
      setSelectedAnswer(null);
      setShowResult(false);
      setShowHint(false);
      setShowExplanation(false);
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const createParticles = () => {
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1000);
  };

  const submitAnswer = async () => {
    if (selectedAnswer === null || !challenge) return;

    const correct = selectedAnswer === challenge.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      createParticles();
    } else {
      // ZOMBIE JUMPSCARE on wrong API security answer!
      triggerJumpscare('breach');
    }

    try {
      const data = await apiSecAPI.submitAnswer(challenge.id, selectedAnswer);
      
      if (data.correct) {
        setScore(prev => prev + data.points);
        setCombo(prev => prev + 1);
        setTotalStars(prev => prev + data.stars);
        
        // Update level completion
        setLevels(prev => prev.map(l => 
          l.id === currentLevel?.id 
            ? { ...l, completed: true, stars: Math.max(l.stars, data.stars) }
            : l
        ));
      } else {
        setCombo(0);
        triggerJumpscare('breach');
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
      triggerJumpscare('critical');
    }
  };

  const nextLevel = () => {
    setCurrentLevel(null);
    setChallenge(null);
    setShowResult(false);
    setShowHint(false);
    setShowExplanation(false);
    loadLevels();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-haunted-green';
      case 'medium': return 'text-haunted-orange';
      case 'hard': return 'text-haunted-purple';
      default: return 'text-gray-400';
    }
  };

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '🟢 Easy';
      case 'medium': return '🟡 Medium';
      case 'hard': return '🔴 Hard';
      default: return difficulty;
    }
  };

  if (loading && !currentLevel) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>
          <Zap className="w-16 h-16 text-haunted-purple" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8 relative overflow-hidden">
      {/* ZOMBIE JUMPSCARE System */}
      <Jumpscare {...jumpscareState} />
      
      {/* Floating particles */}
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          animate={{ 
            opacity: 0, 
            scale: 0,
            x: particle.x,
            y: particle.y
          }}
          transition={{ duration: 1 }}
          className="absolute top-1/2 left-1/2 w-4 h-4 bg-haunted-green rounded-full"
          style={{ boxShadow: '0 0 10px #10B981' }}
        />
      ))}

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
                <Zap className="w-8 h-8" />
                👻 API Security Dungeon
              </h1>
              <p className="text-gray-400">Conquer 30 haunted API challenges! 🔌</p>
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
                <Flame className="w-5 h-5 text-haunted-purple" />
                <span className="text-white font-semibold">{combo}x combo</span>
              </div>
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-haunted-orange" />
                <span className="text-white font-semibold">{totalStars} stars</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!currentLevel ? (
            /* Level Selection */
            <motion.div
              key="levels"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {levels.map((level, index) => (
                  <motion.div
                    key={level.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: level.unlocked ? 1.05 : 1 }}
                    className={`
                      relative bg-gray-800 rounded-lg p-6 border-2 transition-all
                      ${level.completed ? 'border-haunted-green' : 'border-gray-700'}
                      ${level.unlocked ? 'cursor-pointer hover:border-haunted-purple' : 'opacity-50 cursor-not-allowed'}
                    `}
                    onClick={() => level.unlocked && startLevel(level)}
                  >
                    {/* Level Number */}
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-haunted-purple flex items-center justify-center font-bold text-white">
                      {level.number}
                    </div>

                    {/* Status Icons */}
                    <div className="absolute top-4 right-4 flex gap-1">
                      {level.completed && (
                        <>
                          <CheckCircle className="w-5 h-5 text-haunted-green" />
                          {[...Array(level.stars)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-haunted-orange fill-current" />
                          ))}
                        </>
                      )}
                      {!level.unlocked && (
                        <Lock className="w-5 h-5 text-gray-500" />
                      )}
                    </div>

                    {/* Level Info */}
                    <div className="mt-8">
                      <h3 className="text-lg font-bold text-white mb-2">{level.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{level.description}</p>

                      {/* Meta */}
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-semibold ${getDifficultyColor(level.difficulty)}`}>
                          {getDifficultyBadge(level.difficulty)}
                        </span>
                        <div className="flex items-center gap-1 text-haunted-orange">
                          <Target className="w-4 h-4" />
                          <span className="font-semibold text-sm">{level.points}</span>
                        </div>
                      </div>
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
              className="max-w-5xl mx-auto"
            >
              <div className="bg-gray-800 rounded-lg p-8 border-2 border-haunted-purple">
                {/* Level Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-haunted-purple flex items-center justify-center font-bold text-white">
                        {currentLevel.number}
                      </div>
                      <h2 className="text-2xl font-bold text-white">{currentLevel.title}</h2>
                    </div>
                    <span className={`text-sm font-semibold ${getDifficultyColor(currentLevel.difficulty)}`}>
                      {getDifficultyBadge(currentLevel.difficulty)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-haunted-orange">
                    <Target className="w-6 h-6" />
                    <span className="text-2xl font-bold">{currentLevel.points}</span>
                  </div>
                </div>

                {challenge && (
                  <>
                    {/* Scenario */}
                    <div className="mb-6 bg-gray-900 rounded-lg p-4 border border-haunted-purple">
                      <h3 className="text-sm font-bold text-haunted-purple mb-2">👻 SCENARIO</h3>
                      <p className="text-gray-300 text-sm">{challenge.scenario}</p>
                    </div>

                    {/* API Endpoint */}
                    <div className="mb-6">
                      <h3 className="text-sm font-bold text-haunted-green mb-2 flex items-center gap-2">
                        <Code className="w-4 h-4" />
                        API ENDPOINT
                      </h3>
                      <div className="bg-gray-900 rounded-lg p-3 font-mono text-sm text-haunted-green border border-gray-700">
                        {challenge.apiEndpoint}
                      </div>
                    </div>

                    {/* Request Example */}
                    <div className="mb-6">
                      <h3 className="text-sm font-bold text-haunted-orange mb-2">📡 REQUEST</h3>
                      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto">
                        <pre className="text-xs text-gray-300 font-mono">
                          {challenge.request}
                        </pre>
                      </div>
                    </div>

                    {/* Vulnerability Badge */}
                    <div className="mb-6">
                      <div className="inline-flex items-center gap-2 bg-red-900 bg-opacity-30 border border-red-500 px-3 py-2 rounded-lg">
                        <Shield className="w-4 h-4 text-red-400" />
                        <span className="text-sm text-red-300 font-semibold">⚠️ {challenge.vulnerability}</span>
                      </div>
                    </div>

                    {/* Question */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-white mb-4">{challenge.question}</h3>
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
                              w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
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
                            <span className="text-white text-sm">{option}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    {!showResult ? (
                      <div className="space-y-3">
                        <button
                          onClick={submitAnswer}
                          disabled={selectedAnswer === null}
                          className="w-full bg-haunted-purple hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-all"
                        >
                          Submit Answer
                        </button>
                        <button
                          onClick={() => setShowHint(!showHint)}
                          className="w-full bg-gray-700 hover:bg-gray-600 px-6 py-2 rounded-lg font-semibold text-sm transition-all"
                        >
                          {showHint ? 'Hide' : 'Show'} Hint 💡
                        </button>
                        {showHint && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            className="bg-gray-900 rounded-lg p-4 border border-haunted-orange"
                          >
                            <p className="text-gray-300 text-sm">💡 {challenge.hint}</p>
                          </motion.div>
                        )}
                      </div>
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
                              <XCircle className="w-6 h-6 text-red-400" />
                            )}
                            <div>
                              <h4 className="font-bold text-white">
                                {isCorrect ? '🎉 Correct! Level Complete!' : '❌ Incorrect'}
                              </h4>
                              <p className="text-sm text-gray-300">
                                {isCorrect 
                                  ? `+${currentLevel.points} points! Combo: ${combo}x` 
                                  : 'Combo reset. Try another level!'}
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

                        {/* Next Level Button */}
                        <button
                          onClick={nextLevel}
                          className="w-full bg-haunted-orange hover:bg-opacity-90 px-6 py-3 rounded-lg font-semibold transition-all"
                        >
                          Next Level →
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

      <HelpChatbot currentRoom="apisec" currentLevel={score} />
    </div>
  );
}
