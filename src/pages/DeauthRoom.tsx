import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ArrowLeft, Zap, AlertTriangle, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Attack {
  id: number;
  target: string;
  type: string;
  timestamp: number;
}

export default function DeauthRoom() {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [gameStarted, setGameStarted] = useState(false);
  const [attacks, setAttacks] = useState<Attack[]>([]);
  const [blocked, setBlocked] = useState(0);
  const [missed, setMissed] = useState(0);

  useEffect(() => {
    if (!gameStarted) return;

    const interval = setInterval(() => {
      const newAttack: Attack = {
        id: Date.now(),
        target: ['Client-A', 'Client-B', 'Client-C', 'Router'][Math.floor(Math.random() * 4)],
        type: 'Deauth',
        timestamp: Date.now(),
      };
      
      setAttacks(prev => [...prev, newAttack]);

      // Auto-remove after 3 seconds if not blocked
      setTimeout(() => {
        setAttacks(prev => {
          const stillExists = prev.find(a => a.id === newAttack.id);
          if (stillExists) {
            setLives(l => l - 1);
            setMissed(m => m + 1);
            return prev.filter(a => a.id !== newAttack.id);
          }
          return prev;
        });
      }, 3000);
    }, 2000 - (level * 100)); // Faster attacks each level

    return () => clearInterval(interval);
  }, [gameStarted, level]);

  useEffect(() => {
    if (lives <= 0) {
      setGameStarted(false);
    }
  }, [lives]);

  const blockAttack = (attackId: number) => {
    setAttacks(prev => prev.filter(a => a.id !== attackId));
    setScore(score + 10 * level);
    setBlocked(blocked + 1);

    if (blocked + 1 >= 10 * level) {
      setLevel(level + 1);
      setBlocked(0);
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setLives(3);
    setLevel(1);
    setBlocked(0);
    setMissed(0);
    setAttacks([]);
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Shield className="w-12 h-12 text-blue-500" />
            <div>
              <h1 className="text-4xl font-bold text-white">Deauth Defense Door</h1>
              <p className="text-gray-400">Block deauthentication attacks</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {gameStarted && (
              <>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Score</div>
                  <div className="text-2xl font-bold text-blue-500">{score}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Level</div>
                  <div className="text-2xl font-bold text-purple-500">{level}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Lives</div>
                  <div className="text-2xl font-bold text-red-500">{lives}</div>
                </div>
              </>
            )}
            <button
              onClick={() => navigate('/mansion')}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
          </div>
        </div>

        {!gameStarted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 border-2 border-blue-500 rounded-lg p-12 text-center"
          >
            <Shield className="w-24 h-24 text-blue-500 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Deauth Defense</h2>
            <p className="text-xl text-gray-300 mb-8">
              Protect the network from deauthentication attacks! Click on attacks to block them before they disconnect clients.
            </p>
            
            <div className="bg-gray-900 rounded-lg p-6 mb-8 text-left max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-blue-500 mb-4">How to Play:</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Deauth attacks will appear targeting different clients</li>
                <li>• Click on attacks to block them within 3 seconds</li>
                <li>• Miss an attack and you lose a life</li>
                <li>• Block 10 attacks per level to advance</li>
                <li>• Attacks get faster each level</li>
              </ul>
            </div>

            <button
              onClick={startGame}
              className="px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold rounded-lg transition-colors"
            >
              Start Defense
            </button>

            {score > 0 && (
              <div className="mt-8 p-4 bg-gray-900 rounded-lg">
                <div className="text-lg text-gray-400">Last Game Stats</div>
                <div className="grid grid-cols-3 gap-4 mt-2">
                  <div>
                    <div className="text-2xl font-bold text-blue-500">{score}</div>
                    <div className="text-sm text-gray-400">Score</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-500">{blocked}</div>
                    <div className="text-sm text-gray-400">Blocked</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-500">{missed}</div>
                    <div className="text-sm text-gray-400">Missed</div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gray-800 border-2 border-blue-500 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Active Attacks</h2>
                <div className="text-sm text-gray-400">
                  Blocked: <span className="text-green-500 font-bold">{blocked}</span> / {10 * level}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 min-h-[400px]">
                <AnimatePresence>
                  {attacks.map((attack) => (
                    <motion.div
                      key={attack.id}
                      initial={{ opacity: 0, scale: 0.8, y: -20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={() => blockAttack(attack.id)}
                      className="bg-red-900/50 border-2 border-red-500 rounded-lg p-6 cursor-pointer hover:bg-red-900/70 transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <AlertTriangle className="w-8 h-8 text-red-500 animate-pulse" />
                        <Zap className="w-6 h-6 text-yellow-500" />
                      </div>
                      <div className="text-xl font-bold text-white mb-2">
                        {attack.type} Attack
                      </div>
                      <div className="text-sm text-gray-300">
                        Target: <span className="font-bold text-red-400">{attack.target}</span>
                      </div>
                      <motion.div
                        initial={{ width: '100%' }}
                        animate={{ width: '0%' }}
                        transition={{ duration: 3, ease: 'linear' }}
                        className="h-2 bg-red-500 rounded-full mt-4"
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {attacks.length === 0 && (
                <div className="text-center text-gray-500 py-20">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <div className="text-xl">Network is secure... for now</div>
                </div>
              )}
            </div>

            <div className="bg-gray-800 border-2 border-yellow-500 rounded-lg p-4">
              <div className="flex items-center gap-2 text-yellow-500">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-bold">Tip:</span>
                <span className="text-gray-300">Click attacks quickly! They disappear after 3 seconds.</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
