import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard, Ghost, Zap, X, Sparkles } from 'lucide-react';
import { gameSounds } from '../../services/gameSounds';

interface HauntedTypingTestProps {
  onClose: () => void;
  miniMode?: boolean;
}

export default function HauntedTypingTest({ onClose, miniMode = false }: HauntedTypingTestProps) {
  const securityWords = [
    'firewall', 'encryption', 'malware', 'phishing', 'authentication',
    'vulnerability', 'exploit', 'backdoor', 'ransomware', 'trojan',
    'botnet', 'ddos', 'injection', 'xss', 'csrf', 'ssl', 'tls',
    'vpn', 'honeypot', 'sandbox', 'rootkit', 'keylogger', 'spyware',
    'antivirus', 'firewall', 'intrusion', 'detection', 'prevention',
    'penetration', 'testing', 'security', 'breach', 'incident'
  ];

  const [currentWord, setCurrentWord] = useState('');
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameActive, setGameActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [totalTyped, setTotalTyped] = useState(0);
  const [correctTyped, setCorrectTyped] = useState(0);
  const [ghostEffect, setGhostEffect] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [screenShake, setScreenShake] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [level, setLevel] = useState(1);
  const [highScore, setHighScore] = useState(0);
  const [bestWpm, setBestWpm] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number>();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (gameActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [gameActive]);

  const startGame = () => {
    const timeLimit = difficulty === 'easy' ? 60 : difficulty === 'medium' ? 45 : 30;
    setScore(0);
    setTimeLeft(timeLimit);
    setGameActive(true);
    setGameOver(false);
    setInput('');
    setWpm(0);
    setAccuracy(100);
    setTotalTyped(0);
    setCorrectTyped(0);
    setParticles([]);
    setLevel(1);
    setCurrentWord(getRandomWord());
    gameSounds.powerUp();

    timerRef.current = window.setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        if (prev <= 5) {
          gameSounds.tick();
        }
        return prev - 1;
      });
    }, 1000);

    // Random ghost effects (more frequent on harder difficulties)
    const ghostFrequency = difficulty === 'easy' ? 4000 : difficulty === 'medium' ? 3000 : 2000;
    const ghostChance = difficulty === 'easy' ? 0.5 : difficulty === 'medium' ? 0.6 : 0.7;
    
    const ghostInterval = window.setInterval(() => {
      if (Math.random() < ghostChance) {
        setGhostEffect(true);
        setScreenShake(true);
        gameSounds.ghost();
        setTimeout(() => {
          setGhostEffect(false);
          setScreenShake(false);
        }, 500);
      }
    }, ghostFrequency);

    return () => clearInterval(ghostInterval);
  };

  const endGame = () => {
    setGameActive(false);
    setGameOver(true);
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (score > highScore) {
      setHighScore(score);
    }
    if (wpm > bestWpm) {
      setBestWpm(wpm);
    }
    
    gameSounds.gameOver();
    
    // Calculate final WPM
    const timeLimit = difficulty === 'easy' ? 60 : difficulty === 'medium' ? 45 : 30;
    const minutes = (timeLimit - timeLeft) / 60;
    if (minutes > 0) {
      setWpm(Math.round(score / minutes / 5));
    }
  };

  const getRandomWord = () => {
    const wordPool = difficulty === 'easy' 
      ? securityWords.filter(w => w.length <= 8)
      : difficulty === 'medium'
      ? securityWords.filter(w => w.length <= 12)
      : securityWords;
    return wordPool[Math.floor(Math.random() * wordPool.length)];
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!gameActive) return;

    const value = e.target.value;
    const prevLength = input.length;
    setInput(value);
    setTotalTyped(prev => prev + 1);

    // Play typing sound
    if (value.length > prevLength) {
      gameSounds.type();
    }

    // Check if word is complete
    if (value === currentWord) {
      const wordPoints = currentWord.length;
      const levelBonus = level * 2;
      setScore(prev => {
        const newScore = prev + wordPoints + levelBonus;
        // Level up every 10 words
        if (Math.floor(newScore / 50) > level - 1) {
          setLevel(l => l + 1);
          gameSounds.powerUp();
        }
        return newScore;
      });
      setCorrectTyped(prev => prev + currentWord.length);
      setInput('');
      setCurrentWord(getRandomWord());
      
      // Success effects
      gameSounds.success();
      const newParticle = { id: Date.now(), x: 50, y: 50 };
      setParticles(prev => [...prev, newParticle]);
      setTimeout(() => {
        setParticles(prev => prev.filter(p => p.id !== newParticle.id));
      }, 1000);
      
      // Calculate WPM
      const timeLimit = difficulty === 'easy' ? 60 : difficulty === 'medium' ? 45 : 30;
      const minutes = (timeLimit - timeLeft) / 60;
      if (minutes > 0) {
        setWpm(Math.round((score + wordPoints) / minutes / 5)); // Divide by avg word length
      }
    }

    // Calculate accuracy
    const correct = currentWord.startsWith(value) ? value.length : 0;
    const total = totalTyped + 1;
    setAccuracy(Math.round((correctTyped + correct) / total * 100));
  };

  const getCharColor = (char: string, index: number) => {
    if (index >= input.length) return 'text-gray-500';
    if (input[index] === char) return 'text-green-400';
    return 'text-red-400';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={miniMode ? '' : 'fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4'}
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ 
          scale: ghostEffect ? 1.05 : 1,
          x: screenShake ? [0, -5, 5, -5, 5, 0] : 0,
          y: screenShake ? [0, -5, 5, -5, 5, 0] : 0
        }}
        transition={{ duration: screenShake ? 0.5 : 0.3 }}
        className={`bg-gray-900 border-2 border-purple-500 rounded-xl ${miniMode ? 'w-full' : 'max-w-2xl w-full'} p-4 relative`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">⌨️ Haunted Typing Test</h2>
            <p className="text-gray-400 text-sm">Type security terms as fast as you can!</p>
          </div>
          {!miniMode && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Difficulty Selector */}
        {!gameActive && !gameOver && (
          <div className="mb-6">
            <p className="text-gray-400 text-sm mb-2 text-center">Select Difficulty:</p>
            <div className="grid grid-cols-3 gap-2">
              {(['easy', 'medium', 'hard'] as const).map(diff => (
                <button
                  key={diff}
                  onClick={() => setDifficulty(diff)}
                  className={`py-2 rounded-lg font-bold transition-all ${
                    difficulty === diff
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                  <div className="text-xs opacity-70">
                    {diff === 'easy' ? '60s, short words' : diff === 'medium' ? '45s, medium' : '30s, all words'}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-purple-400">{score}</div>
            <div className="text-xs text-gray-400">Score</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className={`text-lg font-bold ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-orange-400'}`}>
              {timeLeft}s
            </div>
            <div className="text-xs text-gray-400">Time</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-green-400">{wpm}</div>
            <div className="text-xs text-gray-400">WPM</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-blue-400">{accuracy}%</div>
            <div className="text-xs text-gray-400">Accuracy</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-yellow-400">{level}</div>
            <div className="text-xs text-gray-400">Level</div>
          </div>
        </div>

        {/* Typing Area */}
        {gameActive && (
          <div className="mb-6 relative">
            {/* Current Word Display */}
            <div className="bg-gray-800 rounded-lg p-4 mb-3 text-center">
              <div className="text-3xl font-mono font-bold mb-3">
                {currentWord.split('').map((char, i) => (
                  <span key={i} className={getCharColor(char, i)}>
                    {char}
                  </span>
                ))}
              </div>
              
              {/* Input Field */}
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={handleInputChange}
                className="w-full bg-gray-700 text-white text-xl font-mono text-center px-3 py-2 rounded-lg border-2 border-purple-500 focus:border-purple-400 focus:outline-none"
                placeholder="Type here..."
                autoComplete="off"
                spellCheck="false"
              />
            </div>

            {/* Ghost Distraction */}
            <AnimatePresence>
              {ghostEffect && (
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.5 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: [0, -10, 10, -10, 10, 0] }}
                  exit={{ opacity: 0, y: -50, scale: 0.5 }}
                  className="text-center"
                >
                  <Ghost className="w-16 h-16 text-purple-400 mx-auto animate-bounce" />
                  <p className="text-purple-400 font-bold text-2xl">BOO! 👻</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success Particles */}
            <AnimatePresence>
              {particles.map(particle => (
                <motion.div
                  key={particle.id}
                  initial={{ opacity: 1, scale: 0, x: '50%', y: '50%' }}
                  animate={{ 
                    opacity: 0, 
                    scale: 2,
                    x: `${particle.x + (Math.random() - 0.5) * 100}%`,
                    y: `${particle.y - 50}%`
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute pointer-events-none"
                >
                  <Sparkles className="w-8 h-8 text-green-400" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Game Over */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 text-center mb-4"
            >
              <Keyboard className="w-16 h-16 text-white mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-white mb-2">Time's Up!</h3>
              <div className="grid grid-cols-3 gap-4 mb-2 text-white">
                <div>
                  <div className="text-3xl font-bold">{score}</div>
                  <div className="text-sm opacity-80">Score</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">{wpm}</div>
                  <div className="text-sm opacity-80">WPM</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">{accuracy}%</div>
                  <div className="text-sm opacity-80">Accuracy</div>
                </div>
              </div>
              {(highScore > 0 || bestWpm > 0) && (
                <div className="text-white/70 text-sm mb-4">
                  {highScore > 0 && <span>🏆 High Score: {highScore} </span>}
                  {bestWpm > 0 && <span>⚡ Best WPM: {bestWpm}</span>}
                </div>
              )}
              <button
                onClick={startGame}
                className="bg-white text-purple-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors"
              >
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Button */}
        {!gameActive && !gameOver && (
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-6 h-6" />
            Start Typing Test
          </button>
        )}

        {/* Instructions */}
        {!gameActive && !gameOver && (
          <div className="mt-4 bg-gray-800/50 rounded-lg p-4 text-sm text-gray-300">
            <p className="mb-2"><strong>How to Play:</strong></p>
            <ul className="space-y-1">
              <li>• Type the security-related words as fast as you can</li>
              <li>• Press Enter or complete the word to move to the next</li>
              <li>• Ghosts will try to distract you!</li>
              <li>• Try to maintain high accuracy for better scores</li>
            </ul>
          </div>
        )}

        {miniMode && gameOver && (
          <button
            onClick={onClose}
            className="w-full mt-3 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-bold transition-colors"
          >
            Close
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}
