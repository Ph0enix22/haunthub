import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Phone, UserCheck, Eye, EyeOff, 
  ArrowLeft, Award, Clock, Zap, Ghost, Skull,
  MessageSquare, Building, Shield, AlertTriangle, TrendingUp
} from 'lucide-react';
import SocialEngStats from '../components/SocialEngStats';
import { useNavigate } from 'react-router-dom';
import { socialEngAPI } from '../services/api';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';

interface SocialEngScenario {
  id: string;
  type: 'pretexting' | 'baiting' | 'tailgating' | 'vishing' | 'impersonation';
  title: string;
  description: string;
  situation: string;
  options: {
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  difficulty: string;
  points: number;
}

interface Scenario {
  id: string;
  type: string;
  title: string;
  description: string;
  situation: string;
  points: number;
}

export default function SocialEngRoom() {
  const navigate = useNavigate();
  const [scenario, setScenario] = useState<SocialEngScenario | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [ghosts, setGhosts] = useState<any[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [userStats, setUserStats] = useState<any>(null);
  const { jumpscareState, triggerJumpscare } = useJumpscare();

  // Timer
  useEffect(() => {
    if (scenario && !result) {
      const timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [scenario, result]);

  // Floating ghosts animation
  useEffect(() => {
    const ghostPositions = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2
    }));
    setGhosts(ghostPositions);
  }, []);

  const loadScenario = async () => {
    setLoading(true);
    setTimeElapsed(0);
    setResult(null);
    setSelectedOption(null);
    setShowHint(false);

    try {
      const data = await socialEngAPI.getScenario();
      setScenario(data as SocialEngScenario);
    } catch (error) {
      console.error('Failed to load scenario:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadScenario();
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await socialEngAPI.getStats();
      setUserStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleSubmit = async () => {
    if (selectedOption === null || !scenario) return;

    setLoading(true);
    
    try {
      const data = await socialEngAPI.submitResponse(scenario.id, selectedOption, timeElapsed);
      
      if (data.correct) {
        setStreak(data.currentStreak || streak + 1);
        setScore(score + data.points);
      } else {
        setStreak(0);
        // GHOST JUMPSCARE on social engineering failure!
        triggerJumpscare('phishing');
      }
      
      setResult(data);
      
      // Reload stats after submission
      loadStats();
    } catch (error) {
      console.error('Failed to submit:', error);
      triggerJumpscare('critical');
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pretexting': return <MessageSquare className="w-6 h-6" />;
      case 'baiting': return <Eye className="w-6 h-6" />;
      case 'tailgating': return <Building className="w-6 h-6" />;
      case 'vishing': return <Phone className="w-6 h-6" />;
      case 'impersonation': return <UserCheck className="w-6 h-6" />;
      default: return <Users className="w-6 h-6" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pretexting': return 'text-purple-400';
      case 'baiting': return 'text-orange-400';
      case 'tailgating': return 'text-blue-400';
      case 'vishing': return 'text-red-400';
      case 'impersonation': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  if (loading && !scenario) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 360]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Ghost className="w-16 h-16 text-haunted-purple" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8 relative overflow-hidden">
      {/* GHOST JUMPSCARE System */}
      <Jumpscare {...jumpscareState} />
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 30, repeat: Infinity, repeatType: 'reverse' }}
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle, #8B5CF6 2px, transparent 2px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating ghosts */}
      {ghosts.map(ghost => (
        <motion.div
          key={ghost.id}
          className="absolute text-haunted-purple opacity-10"
          style={{ left: `${ghost.x}%`, top: `${ghost.y}%` }}
          animate={{ 
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 10, -10, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ 
            duration: ghost.duration,
            repeat: Infinity,
            delay: ghost.delay
          }}
        >
          <Ghost className="w-16 h-16" />
        </motion.div>
      ))}

      {/* Floating skulls */}
      <motion.div
        className="absolute top-20 right-20 text-haunted-orange opacity-20"
        animate={{ 
          y: [0, -30, 0],
          rotate: [0, 15, -15, 0]
        }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Skull className="w-20 h-20" />
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`grid ${showStats ? 'grid-cols-3' : 'grid-cols-1'} gap-6`}>
          {/* Stats Panel */}
          <AnimatePresence>
            {showStats && userStats && (
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="col-span-1"
              >
                <SocialEngStats stats={userStats} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <div className={showStats ? 'col-span-2' : 'col-span-1'}>
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigate('/mansion')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Mansion
          </button>
          
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowStats(!showStats)}
              className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg font-semibold hover:bg-gray-700 transition-all flex items-center gap-2"
            >
              <TrendingUp className="w-5 h-5" />
              {showStats ? 'Hide' : 'Show'} Stats
            </motion.button>
            
            {streak > 2 && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                className="flex items-center gap-2 text-haunted-orange"
              >
                <Zap className="w-6 h-6" />
                <span className="text-2xl font-bold">{streak}x STREAK!</span>
              </motion.div>
            )}
            
            <div className="text-2xl font-bold text-haunted-green flex items-center gap-2">
              <Award className="w-6 h-6" />
              {score}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 rounded-lg p-8 box-glow"
        >
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-8 h-8 text-haunted-purple" />
            <h1 className="text-3xl font-bold text-haunted-purple">Social Engineering Lab</h1>
          </div>

          {!result && scenario && (
            <>
              {/* Scenario Header */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={getTypeColor(scenario.type)}>
                      {getTypeIcon(scenario.type)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{scenario.title}</h2>
                      <p className="text-gray-400 text-sm capitalize">{scenario.type} Attack</p>
                    </div>
                  </div>
                  <p className="text-gray-300">{scenario.description}</p>
                </div>
                
                <div className="flex items-center gap-2 text-gray-400 ml-4">
                  <Clock className="w-5 h-5" />
                  <span className="text-xl font-mono">{timeElapsed}s</span>
                </div>
              </div>

              {/* Situation */}
              <div className="bg-gray-800 p-6 rounded-lg mb-6 border-l-4 border-haunted-orange">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-haunted-orange mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-haunted-orange mb-2">Scenario:</h3>
                    <p className="text-gray-300 leading-relaxed">{scenario.situation}</p>
                  </div>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-4 mb-6">
                <h3 className="text-lg font-semibold text-gray-300 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-haunted-green" />
                  How should you respond?
                </h3>
                
                {scenario.options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full p-4 rounded-lg text-left transition-all border-2 ${
                      selectedOption === idx
                        ? 'bg-haunted-purple border-haunted-purple text-white'
                        : 'bg-gray-800 border-gray-700 text-gray-300 hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        selectedOption === idx ? 'border-white bg-white' : 'border-gray-600'
                      }`}>
                        {selectedOption === idx && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-3 h-3 rounded-full bg-haunted-purple"
                          />
                        )}
                      </div>
                      <span className="flex-1">{option.text}</span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Hint Button */}
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowHint(!showHint)}
                  className="px-6 py-3 bg-gray-800 text-gray-300 rounded-lg font-semibold hover:bg-gray-700 transition-all flex items-center gap-2"
                >
                  {showHint ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  {showHint ? 'Hide' : 'Show'} Hint
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  disabled={selectedOption === null || loading}
                  className="flex-1 py-3 bg-haunted-purple text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                      <Ghost className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <>
                      <Shield className="w-5 h-5" />
                      Submit Response
                    </>
                  )}
                </motion.button>
              </div>

              {/* Hint Display */}
              <AnimatePresence>
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 bg-blue-900/20 border border-blue-500 p-4 rounded-lg"
                  >
                    <div className="flex items-start gap-2">
                      <Zap className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-blue-400 font-semibold text-sm mb-1">Hint:</div>
                        <div className="text-gray-300 text-sm">
                          Think about the red flags: urgency, unusual requests, verification methods, and trust-but-verify principles.
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}

          {/* Result Screen */}
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', duration: 0.8 }}
                className="inline-block mb-6"
              >
                {result.correct ? (
                  <motion.div
                    animate={{ 
                      boxShadow: [
                        '0 0 20px rgba(16, 185, 129, 0.5)',
                        '0 0 40px rgba(16, 185, 129, 0.8)',
                        '0 0 20px rgba(16, 185, 129, 0.5)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="rounded-full p-4 bg-green-900/20"
                  >
                    <Shield className="w-24 h-24 text-green-500" />
                  </motion.div>
                ) : (
                  <motion.div
                    animate={{ 
                      rotate: [0, -10, 10, -10, 10, 0]
                    }}
                    transition={{ duration: 0.5 }}
                    className="rounded-full p-4 bg-red-900/20"
                  >
                    <AlertTriangle className="w-24 h-24 text-red-500" />
                  </motion.div>
                )}
              </motion.div>

              <h2 className={`text-3xl font-bold mb-4 ${result.correct ? 'text-green-500' : 'text-red-500'}`}>
                {result.correct ? '🎉 Excellent Defense!' : '💀 Social Engineering Success'}
              </h2>

              <p className="text-gray-300 text-lg mb-6">
                {result.explanation}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Points</div>
                  <div className="text-3xl font-bold text-haunted-green">
                    {result.correct ? `+${result.points}` : '0'}
                  </div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Time</div>
                  <div className="text-3xl font-bold text-haunted-orange">{timeElapsed}s</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Streak</div>
                  <div className="text-3xl font-bold text-haunted-purple">{streak}x</div>
                </div>
              </div>

              {/* Learning Points */}
              <div className="bg-gray-800 p-6 rounded-lg mb-6 text-left">
                <h3 className="text-lg font-semibold text-haunted-green mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Key Takeaways:
                </h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-haunted-purple mt-1">•</span>
                    <span>Always verify identities through official channels</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-haunted-purple mt-1">•</span>
                    <span>Be suspicious of urgent requests or unusual behavior</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-haunted-purple mt-1">•</span>
                    <span>Never share sensitive information without proper verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-haunted-purple mt-1">•</span>
                    <span>Trust your instincts - if something feels off, it probably is</span>
                  </li>
                </ul>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={loadScenario}
                className="px-8 py-3 bg-haunted-purple text-white rounded-lg font-semibold"
              >
                Next Scenario
              </motion.button>
            </motion.div>
          )}
        </motion.div>
          </div>
        </div>
      </div>

      <HelpChatbot currentRoom="socialeng" currentLevel={score} />
    </div>
  );
}
