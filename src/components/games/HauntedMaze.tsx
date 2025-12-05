import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ghost, Trophy, Skull, Shield, X } from 'lucide-react';
import { gameSounds } from '../../services/gameSounds';

interface Position {
  x: number;
  y: number;
}

interface HauntedMazeProps {
  onClose: () => void;
  miniMode?: boolean;
}

export default function HauntedMaze({ onClose, miniMode = false }: HauntedMazeProps) {
  const gridSize = 10;
  const [playerPos, setPlayerPos] = useState<Position>({ x: 0, y: 0 });
  const [exitPos] = useState<Position>({ x: gridSize - 1, y: gridSize - 1 });
  const [threats, setThreats] = useState<Position[]>([]);
  const [tokens, setTokens] = useState<Position[]>([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [trail, setTrail] = useState<Position[]>([]);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [timeLeft, setTimeLeft] = useState(90);
  const [timerActive, setTimerActive] = useState(false);
  const [powerUps, setPowerUps] = useState<Position[]>([]);
  const [invincible, setInvincible] = useState(false);
  const [bestTime, setBestTime] = useState<number | null>(null);

  useEffect(() => {
    initGame();
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameWon || gameOver) return;
      
      let newX = playerPos.x;
      let newY = playerPos.y;

      switch(e.key) {
        case 'ArrowUp':
        case 'w':
          newY = Math.max(0, playerPos.y - 1);
          break;
        case 'ArrowDown':
        case 's':
          newY = Math.min(gridSize - 1, playerPos.y + 1);
          break;
        case 'ArrowLeft':
        case 'a':
          newX = Math.max(0, playerPos.x - 1);
          break;
        case 'ArrowRight':
        case 'd':
          newX = Math.min(gridSize - 1, playerPos.x + 1);
          break;
        default:
          return;
      }

      if (newX !== playerPos.x || newY !== playerPos.y) {
        movePlayer(newX, newY);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [playerPos, gameWon, gameOver, tokens, threats]);

  const initGame = () => {
    setPlayerPos({ x: 0, y: 0 });
    setScore(0);
    setMoves(0);
    setGameWon(false);
    setGameOver(false);
    setTrail([]);
    setInvincible(false);
    setTimeLeft(difficulty === 'easy' ? 90 : difficulty === 'medium' ? 60 : 45);
    setTimerActive(true);
    gameSounds.powerUp();

    // Generate threats
    const newThreats: Position[] = [];
    for (let i = 0; i < 8; i++) {
      let pos: Position;
      do {
        pos = {
          x: Math.floor(Math.random() * gridSize),
          y: Math.floor(Math.random() * gridSize)
        };
      } while (
        (pos.x === 0 && pos.y === 0) ||
        (pos.x === gridSize - 1 && pos.y === gridSize - 1) ||
        newThreats.some(t => t.x === pos.x && t.y === pos.y)
      );
      newThreats.push(pos);
    }
    setThreats(newThreats);

    // Generate tokens
    const newTokens: Position[] = [];
    for (let i = 0; i < 5; i++) {
      let pos: Position;
      do {
        pos = {
          x: Math.floor(Math.random() * gridSize),
          y: Math.floor(Math.random() * gridSize)
        };
      } while (
        (pos.x === 0 && pos.y === 0) ||
        (pos.x === gridSize - 1 && pos.y === gridSize - 1) ||
        newThreats.some(t => t.x === pos.x && t.y === pos.y) ||
        newTokens.some(t => t.x === pos.x && t.y === pos.y)
      );
      newTokens.push(pos);
    }
    setTokens(newTokens);

    // Generate power-ups
    const newPowerUps: Position[] = [];
    for (let i = 0; i < 2; i++) {
      let pos: Position;
      do {
        pos = {
          x: Math.floor(Math.random() * gridSize),
          y: Math.floor(Math.random() * gridSize)
        };
      } while (
        (pos.x === 0 && pos.y === 0) ||
        (pos.x === gridSize - 1 && pos.y === gridSize - 1) ||
        newThreats.some(t => t.x === pos.x && t.y === pos.y) ||
        newTokens.some(t => t.x === pos.x && t.y === pos.y) ||
        newPowerUps.some(p => p.x === pos.x && p.y === pos.y)
      );
      newPowerUps.push(pos);
    }
    setPowerUps(newPowerUps);
  };

  useEffect(() => {
    if (!timerActive || gameWon || gameOver) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setTimerActive(false);
          setGameOver(true);
          gameSounds.gameOver();
          return 0;
        }
        if (prev <= 10) gameSounds.tick();
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive, gameWon, gameOver]);

  const movePlayer = (newX: number, newY: number) => {
    setPlayerPos({ x: newX, y: newY });
    setMoves(prev => prev + 1);
    gameSounds.whoosh();

    // Add trail effect
    setTrail(prev => [...prev, { x: newX, y: newY }]);
    setTimeout(() => {
      setTrail(prev => prev.slice(1));
    }, 300);

    // Check for token collection
    const tokenIndex = tokens.findIndex(t => t.x === newX && t.y === newY);
    if (tokenIndex !== -1) {
      setTokens(prev => prev.filter((_, i) => i !== tokenIndex));
      setScore(prev => prev + 10);
      gameSounds.collect();
    }

    // Check for power-up collection
    const powerUpIndex = powerUps.findIndex(p => p.x === newX && p.y === newY);
    if (powerUpIndex !== -1) {
      setPowerUps(prev => prev.filter((_, i) => i !== powerUpIndex));
      setInvincible(true);
      gameSounds.powerUp();
      setTimeout(() => setInvincible(false), 5000); // 5 seconds invincibility
    }

    // Check for threat collision
    if (threats.some(t => t.x === newX && t.y === newY) && !invincible) {
      setGameOver(true);
      setTimerActive(false);
      gameSounds.explosion();
      gameSounds.gameOver();
    }

    // Check for exit
    if (newX === exitPos.x && newY === exitPos.y) {
      setGameWon(true);
      setTimerActive(false);
      const timeBonus = timeLeft * 2;
      const moveBonus = Math.max(0, (100 - moves) * 5);
      setScore(prev => prev + 100 + timeBonus + moveBonus);
      gameSounds.victory();
      if (!bestTime || timeLeft > bestTime) {
        setBestTime(timeLeft);
      }
    }
  };

  const getCellContent = (x: number, y: number) => {
    if (playerPos.x === x && playerPos.y === y) {
      return <Shield className="w-4 h-4 text-blue-400" />;
    }
    if (exitPos.x === x && exitPos.y === y) {
      return <Trophy className="w-4 h-4 text-yellow-400" />;
    }
    if (threats.some(t => t.x === x && t.y === y)) {
      return <Ghost className="w-4 h-4 text-red-400" />;
    }
    if (tokens.some(t => t.x === x && t.y === y)) {
      return <span className="text-sm">🔒</span>;
    }
    if (powerUps.some(p => p.x === x && p.y === y)) {
      return <span className="text-sm">⭐</span>;
    }
    return null;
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
        animate={{ scale: 1 }}
        className={`bg-gray-900 border-2 border-purple-500 rounded-xl ${miniMode ? 'w-full' : 'max-w-2xl w-full max-h-[90vh] overflow-y-auto'} p-4`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-xl font-bold text-white">🌫️ Haunted Maze Runner</h2>
            <p className="text-gray-400 text-xs">Reach the exit, avoid threats!</p>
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
        {!timerActive && !gameWon && !gameOver && (
          <div className="mb-3">
            <p className="text-gray-400 text-xs mb-1 text-center">Select Difficulty:</p>
            <div className="grid grid-cols-3 gap-2">
              {(['easy', 'medium', 'hard'] as const).map(diff => (
                <button
                  key={diff}
                  onClick={() => setDifficulty(diff)}
                  className={`py-1.5 rounded-lg text-sm font-bold transition-all ${
                    difficulty === diff
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                  <div className="text-xs opacity-70">
                    {diff === 'easy' ? '90s' : diff === 'medium' ? '60s' : '45s'}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mb-3">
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
            <div className="text-lg font-bold text-green-400">{tokens.length}</div>
            <div className="text-xs text-gray-400">Tokens</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className={`text-lg font-bold ${invincible ? 'text-yellow-400 animate-pulse' : 'text-blue-400'}`}>
              {invincible ? '⭐' : moves}
            </div>
            <div className="text-xs text-gray-400">{invincible ? 'Shield!' : 'Moves'}</div>
          </div>
        </div>

        {/* Maze Grid */}
        <div className="bg-gray-800/50 p-2 rounded-lg mb-3 relative">
          <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
            {Array.from({ length: gridSize * gridSize }).map((_, i) => {
              const x = i % gridSize;
              const y = Math.floor(i / gridSize);
              const content = getCellContent(x, y);
              
              return (
                <motion.div
                  key={i}
                  className={`aspect-square bg-gray-700 rounded flex items-center justify-center relative ${
                    playerPos.x === x && playerPos.y === y ? (invincible ? 'bg-yellow-600' : 'bg-blue-600') : ''
                  } ${trail.some(t => t.x === x && t.y === y) ? 'bg-blue-800/50' : ''}`}
                  whileHover={{ scale: 1.1 }}
                  animate={playerPos.x === x && playerPos.y === y ? {
                    boxShadow: ['0 0 0px rgba(59, 130, 246, 0.5)', '0 0 20px rgba(59, 130, 246, 0.8)', '0 0 0px rgba(59, 130, 246, 0.5)']
                  } : {}}
                  transition={{ duration: 0.5, repeat: playerPos.x === x && playerPos.y === y ? Infinity : 0 }}
                >
                  {content}
                  {threats.some(t => t.x === x && t.y === y) && (
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Ghost className="w-4 h-4 text-red-400" />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Game Over */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-6 text-center mb-4"
            >
              <Skull className="w-16 h-16 text-white mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-white mb-2">Caught by a Threat!</h3>
              <p className="text-white/90 mb-4">Score: {score}</p>
              <button
                onClick={initGame}
                className="bg-white text-red-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Win Screen */}
        <AnimatePresence>
          {gameWon && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 text-center mb-4"
            >
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-2" />
              <h3 className="text-2xl font-bold text-white mb-2">You Escaped!</h3>
              <p className="text-white/90 mb-2">Final Score: {score} in {moves} moves</p>
              {bestTime && <p className="text-white/70 text-sm mb-4">🏆 Best Time: {bestTime}s remaining</p>}
              <div className="flex gap-2 justify-center">
                <button
                  onClick={initGame}
                  className="bg-white text-purple-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                >
                  Play Again
                </button>
                {difficulty !== 'hard' && (
                  <button
                    onClick={() => {
                      setDifficulty(difficulty === 'easy' ? 'medium' : 'hard');
                      initGame();
                    }}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors"
                  >
                    Next Level
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        {!gameWon && !gameOver && !timerActive && (
          <div className="bg-gray-800/50 rounded-lg p-3 text-xs text-gray-300">
            <p className="mb-1"><strong>Controls:</strong> Arrow Keys or WASD</p>
            <div className="flex gap-2 flex-wrap">
              <span><Shield className="w-3 h-3 inline text-blue-400" /> You</span>
              <span><Trophy className="w-3 h-3 inline text-yellow-400" /> Exit</span>
              <span><Ghost className="w-3 h-3 inline text-red-400" /> Threat</span>
              <span>🔒 Token</span>
              <span>⭐ Shield</span>
            </div>
          </div>
        )}

        {/* Time Up Message */}
        {timeLeft === 0 && !gameWon && !gameOver && (
          <div className="bg-red-600/20 border border-red-500 rounded-lg p-4 mb-4 text-center">
            <p className="text-red-400 font-bold">⏰ Time's Up! Try again!</p>
          </div>
        )}

        {miniMode && (gameWon || gameOver) && (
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
