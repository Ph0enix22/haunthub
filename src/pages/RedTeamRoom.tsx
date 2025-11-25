import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Shield, Skull, Target, Zap, Clock, Award, ArrowLeft, AlertTriangle, CheckCircle, XCircle, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { redTeamAPI } from '../services/api';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';

export default function RedTeamRoom() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'select' | 'red' | 'blue'>('select');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [scenario, setScenario] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [action, setAction] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [particles, setParticles] = useState<any[]>([]);
  const [blueActions, setBlueActions] = useState<string[]>(['', '', '']);
  const { jumpscareState, triggerJumpscare } = useJumpscare();

  // Timer effect
  useEffect(() => {
    if (scenario && !result) {
      const timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [scenario, result]);

  // Particle effect
  const createParticles = (success: boolean) => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50,
      color: success ? '#10B981' : '#EF4444'
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1000);
  };

  const loadRedScenario = async () => {
    setLoading(true);
    setTimeElapsed(0);
    setResult(null);
    setCurrentStep(0);
    try {
      const data = await redTeamAPI.getRedScenario(difficulty);
      setScenario(data.scenario);
      setMode('red');
    } catch (error) {
      console.error('Failed to load scenario:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadBlueScenario = async () => {
    setLoading(true);
    setTimeElapsed(0);
    setResult(null);
    try {
      const data = await redTeamAPI.getBlueScenario(difficulty);
      setScenario(data.scenario);
      setMode('blue');
    } catch (error) {
      console.error('Failed to load scenario:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRedAction = async () => {
    if (!action.trim()) return;
    
    setLoading(true);
    try {
      const data = await redTeamAPI.submitRedAction(scenario.id, action, currentStep);
      
      if (data.success) {
        createParticles(true);
        setCombo(combo + 1);
        
        if (data.nextStep) {
          setCurrentStep(currentStep + 1);
          setAction('');
          setScenario({
            ...scenario,
            currentStep: data.nextStep
          });
        } else {
          const points = data.points + (combo * 5);
          setScore(score + points);
          setResult({
            success: true,
            message: data.message || 'Attack completed successfully!',
            points,
            combo
          });
        }
      } else {
        createParticles(false);
        setCombo(0);
        setResult({
          success: false,
          message: data.message || 'Action failed',
          hint: data.hint
        });
      }
    } catch (error) {
      console.error('Failed to submit action:', error);
      createParticles(false);
    } finally {
      setLoading(false);
    }
  };

  const handleBlueDefense = async () => {
    setLoading(true);
    try {
      const data = await redTeamAPI.submitBlueActions(scenario.id, blueActions);
      
      createParticles(data.success);
      setScore(score + data.points);
      setResult({
        success: data.success,
        message: data.message,
        points: data.points,
        scorePercent: data.scorePercent,
        correctActions: data.correctActions
      });
    } catch (error) {
      console.error('Failed to submit defense:', error);
      createParticles(false);
    } finally {
      setLoading(false);
    }
  };

  const resetRoom = () => {
    setMode('select');
    setScenario(null);
    setResult(null);
    setAction('');
    setBlueActions(['', '', '']);
    setCurrentStep(0);
    setTimeElapsed(0);
    setCombo(0);
  };

  if (loading && !scenario) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Swords className="w-16 h-16 text-haunted-purple" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8 relative overflow-hidden">
      {/* Spooky background effects */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle, #8B5CF6 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Floating skulls */}
      <motion.div
        className="absolute top-20 right-20 text-haunted-purple opacity-20"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 10, -10, 0]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Skull className="w-24 h-24" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-20 text-haunted-orange opacity-20"
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, -10, 10, 0]
        }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Skull className="w-20 h-20" />
      </motion.div>

      {/* Particles */}
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 rounded-full"
            style={{ 
              backgroundColor: particle.color,
              left: '50%',
              top: '50%'
            }}
            initial={{ opacity: 1, scale: 1 }}
            animate={{ 
              opacity: 0,
              scale: 0,
              x: particle.x,
              y: particle.y
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        ))}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigate('/mansion')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Mansion
          </button>
          
          <div className="flex items-center gap-6">
            {combo > 1 && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                className="flex items-center gap-2 text-haunted-orange"
              >
                <Flame className="w-6 h-6" />
                <span className="text-2xl font-bold">{combo}x COMBO!</span>
              </motion.div>
            )}
            
            <div className="text-2xl font-bold text-haunted-green flex items-center gap-2">
              <Award className="w-6 h-6" />
              {score}
            </div>
          </div>
        </div>

        {/* Mode Selection */}
        {mode === 'select' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-900 rounded-lg p-8 box-glow"
          >
            <div className="flex items-center gap-3 mb-6">
              <Swords className="w-8 h-8 text-haunted-purple" />
              <h1 className="text-3xl font-bold text-haunted-purple">Red Team vs Blue Team</h1>
            </div>

            <p className="text-gray-300 mb-8 text-lg">
              Choose your side in the eternal battle between attackers and defenders!
            </p>

            {/* Difficulty Selector */}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 text-gray-300">Select Difficulty:</h3>
              <div className="flex gap-4">
                {(['easy', 'medium', 'hard'] as const).map((diff) => (
                  <motion.button
                    key={diff}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setDifficulty(diff)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                      difficulty === diff
                        ? 'bg-haunted-purple text-white'
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}
                  >
                    {diff.charAt(0).toUpperCase() + diff.slice(1)}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Team Selection */}
            <div className="grid grid-cols-2 gap-6">
              {/* Red Team */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-red-900/20 border-2 border-red-500 rounded-lg p-6 cursor-pointer"
                onClick={loadRedScenario}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-12 h-12 text-red-500" />
                  <h2 className="text-2xl font-bold text-red-500">Red Team</h2>
                </div>
                <p className="text-gray-300 mb-4">
                  Launch attacks, exploit vulnerabilities, and breach defenses
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• Offensive security</li>
                  <li>• Exploit development</li>
                  <li>• Penetration testing</li>
                  <li>• 25-50 points per scenario</li>
                </ul>
              </motion.div>

              {/* Blue Team */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-blue-900/20 border-2 border-blue-500 rounded-lg p-6 cursor-pointer"
                onClick={loadBlueScenario}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-12 h-12 text-blue-500" />
                  <h2 className="text-2xl font-bold text-blue-500">Blue Team</h2>
                </div>
                <p className="text-gray-300 mb-4">
                  Defend systems, detect threats, and respond to incidents
                </p>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• Defensive security</li>
                  <li>• Threat detection</li>
                  <li>• Incident response</li>
                  <li>• 30-60 points per scenario</li>
                </ul>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Red Team Gameplay */}
        {mode === 'red' && scenario && !result && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-900 rounded-lg p-8 box-glow border-2 border-red-500"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-8 h-8 text-red-500" />
                  <h2 className="text-2xl font-bold text-red-500">{scenario.name}</h2>
                </div>
                <p className="text-gray-300">{scenario.description}</p>
              </div>
              
              <div className="flex items-center gap-2 text-gray-400">
                <Clock className="w-5 h-5" />
                <span className="text-xl font-mono">{timeElapsed}s</span>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Step {currentStep + 1} of {scenario.totalSteps}</span>
                <span>{Math.round(((currentStep + 1) / scenario.totalSteps) * 100)}%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-600 to-red-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / scenario.totalSteps) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Current Step */}
            <div className="bg-gray-800 p-6 rounded-lg mb-6">
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <span className="text-gray-400 text-sm">Action:</span>
                  <div className="text-white font-semibold">{scenario.currentStep.action}</div>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Target:</span>
                  <div className="text-white font-semibold">{scenario.currentStep.target}</div>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Tool:</span>
                  <div className="text-white font-semibold">{scenario.currentStep.tool}</div>
                </div>
              </div>
              
              <div className="bg-blue-900/20 border border-blue-500 p-3 rounded">
                <div className="flex items-start gap-2">
                  <Zap className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div>
                    <div className="text-blue-400 font-semibold text-sm">Hint:</div>
                    <div className="text-gray-300 text-sm">{scenario.currentStep.hint}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Input */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Enter your action:
                </label>
                <input
                  type="text"
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleRedAction()}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-red-500 transition-colors font-mono"
                  placeholder="Type your attack command..."
                  disabled={loading}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleRedAction}
                disabled={!action.trim() || loading}
                className="w-full py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                    <Target className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <>
                    <Target className="w-5 h-5" />
                    Execute Attack
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Blue Team Gameplay */}
        {mode === 'blue' && scenario && !result && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-900 rounded-lg p-8 box-glow border-2 border-blue-500"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-8 h-8 text-blue-500" />
                  <h2 className="text-2xl font-bold text-blue-500">Incident Response</h2>
                </div>
                <p className="text-gray-300">{scenario.description}</p>
              </div>
              
              <div className="flex items-center gap-2 text-gray-400">
                <Clock className="w-5 h-5" />
                <span className="text-xl font-mono">{timeElapsed}s</span>
              </div>
            </div>

            {/* Logs */}
            <div className="bg-gray-800 p-4 rounded-lg mb-6 font-mono text-sm">
              <div className="text-gray-400 mb-2">Security Logs:</div>
              {scenario.logs.map((log: string, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-gray-300 py-1"
                >
                  {log}
                </motion.div>
              ))}
            </div>

            {/* Threat Alert */}
            <div className="bg-red-900/20 border border-red-500 p-4 rounded-lg mb-6">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-6 h-6 text-red-500 mt-0.5" />
                <div>
                  <div className="text-red-500 font-semibold mb-1">Threat Detected:</div>
                  <div className="text-gray-300">{scenario.threat}</div>
                </div>
              </div>
            </div>

            {/* Defense Actions */}
            <div className="space-y-4">
              <div className="text-lg font-semibold text-gray-300 mb-4">
                Enter your defense actions:
              </div>
              
              {blueActions.map((_, idx) => (
                <div key={idx}>
                  <label className="block text-sm font-medium mb-2 text-gray-400">
                    Action {idx + 1}:
                  </label>
                  <input
                    type="text"
                    value={blueActions[idx]}
                    onChange={(e) => {
                      const newActions = [...blueActions];
                      newActions[idx] = e.target.value;
                      setBlueActions(newActions);
                    }}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Enter defense action..."
                    disabled={loading}
                  />
                </div>
              ))}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBlueDefense}
                disabled={blueActions.every(a => !a.trim()) || loading}
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                    <Shield className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    Deploy Defense
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Result Screen */}
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`bg-gray-900 rounded-lg p-8 box-glow border-2 ${
              result.success ? 'border-green-500' : 'border-red-500'
            }`}
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', duration: 0.8 }}
                className="inline-block mb-6"
              >
                {result.success ? (
                  <CheckCircle className="w-24 h-24 text-green-500" />
                ) : (
                  <XCircle className="w-24 h-24 text-red-500" />
                )}
              </motion.div>

              <h2 className="text-3xl font-bold mb-4">
                {result.message}
              </h2>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Points Earned</div>
                  <div className="text-3xl font-bold text-haunted-green">{result.points}</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Time</div>
                  <div className="text-3xl font-bold text-haunted-orange">{timeElapsed}s</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-gray-400 text-sm">Combo</div>
                  <div className="text-3xl font-bold text-haunted-purple">{combo}x</div>
                </div>
              </div>

              {result.correctActions && (
                <div className="bg-gray-800 p-4 rounded-lg mb-6 text-left">
                  <div className="text-gray-400 mb-2">Correct Actions:</div>
                  <ul className="space-y-1">
                    {result.correctActions.map((action: string, idx: number) => (
                      <li key={idx} className="text-gray-300 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={mode === 'red' ? loadRedScenario : loadBlueScenario}
                  className="px-8 py-3 bg-haunted-purple text-white rounded-lg font-semibold"
                >
                  Next Challenge
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetRoom}
                  className="px-8 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-700"
                >
                  Change Team
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <HelpChatbot currentRoom="redteam" currentLevel={score} />
    </div>
  );
}
