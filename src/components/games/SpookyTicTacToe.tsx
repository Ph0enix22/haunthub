import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ghost, Skull, X as XIcon, Trophy, Zap, Brain } from 'lucide-react';

type Player = 'ghost' | 'skull' | null;
type Difficulty = 'easy' | 'medium' | 'hard' | 'impossible';

interface SpookyTicTacToeProps {
  onClose: () => void;
}

export default function SpookyTicTacToe({ onClose }: SpookyTicTacToeProps) {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState<Player | 'draw' | null>(null);
  const [winningLine, setWinningLine] = useState<number[]>([]);
  const [score, setScore] = useState({ player: 0, ai: 0, draws: 0 });
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [showHorror, setShowHorror] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  const [streak, setStreak] = useState(0);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
  ];

  useEffect(() => {
    if (!isPlayerTurn && !winner) {
      setAiThinking(true);
      const delay = difficulty === 'easy' ? 500 : difficulty === 'medium' ? 800 : 1200;
      setTimeout(() => {
        makeAIMove();
        setAiThinking(false);
      }, delay);
    }
  }, [isPlayerTurn, winner]);

  useEffect(() => {
    checkWinner();
  }, [board]);

  const checkWinner = () => {
    for (const combo of WINNING_COMBINATIONS) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a]);
        setWinningLine(combo);
        
        if (board[a] === 'ghost') {
          setScore(prev => ({ ...prev, player: prev.player + 1 }));
          setStreak(prev => prev + 1);
          if (streak >= 2) setShowHorror(true);
        } else {
          setScore(prev => ({ ...prev, ai: prev.ai + 1 }));
          setStreak(0);
          setShowHorror(true);
        }
        setTimeout(() => setShowHorror(false), 2000);
        return;
      }
    }

    if (board.every(cell => cell !== null)) {
      setWinner('draw');
      setScore(prev => ({ ...prev, draws: prev.draws + 1 }));
      setStreak(0);
    }
  };

  const makeAIMove = () => {
    const emptyCells = board.map((cell, i) => cell === null ? i : null).filter(i => i !== null) as number[];
    if (emptyCells.length === 0) return;

    let move: number;

    switch (difficulty) {
      case 'easy':
        // Random move
        move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        break;
      
      case 'medium':
        // 50% optimal, 50% random
        move = Math.random() > 0.5 ? getBestMove() : emptyCells[Math.floor(Math.random() * emptyCells.length)];
        break;
      
      case 'hard':
        // 80% optimal, 20% random
        move = Math.random() > 0.2 ? getBestMove() : emptyCells[Math.floor(Math.random() * emptyCells.length)];
        break;
      
      case 'impossible':
        // Always optimal (minimax)
        move = getBestMove();
        break;
      
      default:
        move = emptyCells[0];
    }

    const newBoard = [...board];
    newBoard[move] = 'skull';
    setBoard(newBoard);
    setIsPlayerTurn(true);
  };

  const getBestMove = (): number => {
    // Check for winning move
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        const testBoard = [...board];
        testBoard[i] = 'skull';
        if (checkWinnerForBoard(testBoard) === 'skull') return i;
      }
    }

    // Block player's winning move
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        const testBoard = [...board];
        testBoard[i] = 'ghost';
        if (checkWinnerForBoard(testBoard) === 'ghost') return i;
      }
    }

    // Take center if available
    if (board[4] === null) return 4;

    // Take corners
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(i => board[i] === null);
    if (availableCorners.length > 0) {
      return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }

    // Take any available space
    const emptyCells = board.map((cell, i) => cell === null ? i : null).filter(i => i !== null) as number[];
    return emptyCells[0];
  };

  const checkWinnerForBoard = (testBoard: Player[]): Player | null => {
    for (const combo of WINNING_COMBINATIONS) {
      const [a, b, c] = combo;
      if (testBoard[a] && testBoard[a] === testBoard[b] && testBoard[a] === testBoard[c]) {
        return testBoard[a];
      }
    }
    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || !isPlayerTurn || winner || aiThinking) return;

    const newBoard = [...board];
    newBoard[index] = 'ghost';
    setBoard(newBoard);
    setIsPlayerTurn(false);

    // Add particle effect
    const row = Math.floor(index / 3);
    const col = index % 3;
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: col * 33.33 + 16.66,
      y: row * 33.33 + 16.66
    }));
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1000);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setWinner(null);
    setWinningLine([]);
  };

  const resetScore = () => {
    setScore({ player: 0, ai: 0, draws: 0 });
    setStreak(0);
    resetGame();
  };

  const renderCell = (index: number) => {
    const cell = board[index];
    const isWinning = winningLine.includes(index);

    return (
      <motion.button
        key={index}
        onClick={() => handleCellClick(index)}
        disabled={!!cell || !isPlayerTurn || !!winner || aiThinking}
        whileHover={!cell && isPlayerTurn && !winner ? { scale: 1.05 } : {}}
        whileTap={!cell && isPlayerTurn && !winner ? { scale: 0.95 } : {}}
        className={`aspect-square rounded-xl border-2 flex items-center justify-center transition-all ${
          isWinning
            ? 'border-yellow-400 bg-yellow-900/30'
            : cell
            ? 'border-purple-500 bg-gray-800'
            : 'border-gray-700 bg-gray-800/50 hover:border-purple-400 hover:bg-gray-700'
        } ${!cell && isPlayerTurn && !winner ? 'cursor-pointer' : 'cursor-not-allowed'}`}
      >
        <AnimatePresence>
          {cell === 'ghost' && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <Ghost className={`w-16 h-16 ${isWinning ? 'text-yellow-400' : 'text-purple-400'}`} />
            </motion.div>
          )}
          {cell === 'skull' && (
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: -180 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <Skull className={`w-16 h-16 ${isWinning ? 'text-yellow-400' : 'text-red-400'}`} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    );
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        // Close if clicking backdrop
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gray-900 border-2 border-purple-500 rounded-xl p-6 max-w-4xl w-full mx-4"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Ghost className="w-8 h-8 text-purple-400" />
              <span className="text-2xl">vs</span>
              <Skull className="w-8 h-8 text-red-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Spooky Tic-Tac-Toe</h2>
              <p className="text-sm text-gray-400">Ghost vs Skull - Who will haunt the board?</p>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="text-gray-400 hover:text-white transition-colors hover:bg-gray-800 rounded-lg p-2"
            title="Close game"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left Panel - Stats */}
          <div className="space-y-4">
            {/* Score */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                Score
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Ghost className="w-5 h-5 text-purple-400" />
                    <span className="text-gray-300">You</span>
                  </div>
                  <span className="text-xl font-bold text-purple-400">{score.player}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Skull className="w-5 h-5 text-red-400" />
                    <span className="text-gray-300">AI</span>
                  </div>
                  <span className="text-xl font-bold text-red-400">{score.ai}</span>
                </div>
                <div className="flex items-center justify-between text-gray-400">
                  <span>Draws</span>
                  <span>{score.draws}</span>
                </div>
              </div>
            </div>

            {/* Streak */}
            {streak > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-white" />
                  <span className="text-white font-bold">Win Streak!</span>
                </div>
                <div className="text-3xl font-bold text-white">{streak}</div>
              </motion.div>
            )}

            {/* Difficulty */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <Brain className="w-5 h-5 text-blue-400" />
                Difficulty
              </h3>
              <div className="space-y-2">
                {(['easy', 'medium', 'hard', 'impossible'] as Difficulty[]).map(diff => (
                  <button
                    key={diff}
                    onClick={() => {
                      setDifficulty(diff);
                      resetScore();
                    }}
                    className={`w-full py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      difficulty === diff
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {diff.charAt(0).toUpperCase() + diff.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={resetScore}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold transition-colors"
            >
              Reset Score
            </button>
          </div>

          {/* Center - Game Board */}
          <div className="col-span-2">
            <div className="bg-gray-800 rounded-lg p-6 relative">
              {/* Turn Indicator */}
              <div className="mb-4 text-center">
                {aiThinking ? (
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-red-400 font-bold flex items-center justify-center gap-2"
                  >
                    <Skull className="w-5 h-5" />
                    AI is thinking...
                  </motion.div>
                ) : winner ? (
                  <div className="text-xl font-bold">
                    {winner === 'ghost' && (
                      <span className="text-purple-400 flex items-center justify-center gap-2">
                        <Ghost className="w-6 h-6" />
                        You Win! 🎉
                      </span>
                    )}
                    {winner === 'skull' && (
                      <span className="text-red-400 flex items-center justify-center gap-2">
                        <Skull className="w-6 h-6" />
                        AI Wins! 💀
                      </span>
                    )}
                    {winner === 'draw' && (
                      <span className="text-gray-400">It's a Draw! 👻💀</span>
                    )}
                  </div>
                ) : (
                  <div className="text-white font-bold flex items-center justify-center gap-2">
                    {isPlayerTurn ? (
                      <>
                        <Ghost className="w-5 h-5 text-purple-400" />
                        Your Turn
                      </>
                    ) : (
                      <>
                        <Skull className="w-5 h-5 text-red-400" />
                        AI's Turn
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Board */}
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto relative">
                {board.map((_, index) => renderCell(index))}
                
                {/* Particle Effects */}
                {particles.map((particle, i) => (
                  <motion.div
                    key={particle.id}
                    initial={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                    animate={{
                      scale: 0,
                      opacity: 0,
                      x: Math.cos((i / 8) * Math.PI * 2) * 50,
                      y: Math.sin((i / 8) * Math.PI * 2) * 50
                    }}
                    transition={{ duration: 1 }}
                    className="absolute w-2 h-2 bg-purple-400 rounded-full pointer-events-none"
                    style={{
                      left: `${particle.x}%`,
                      top: `${particle.y}%`
                    }}
                  />
                ))}
              </div>

              {/* Play Again Button */}
              {winner && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 text-center"
                >
                  <button
                    onClick={resetGame}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-bold transition-colors"
                  >
                    Play Again
                  </button>
                </motion.div>
              )}

              {/* Horror Effect */}
              <AnimatePresence>
                {showHorror && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg"
                  >
                    {winner === 'skull' ? (
                      <motion.div
                        animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Skull className="w-32 h-32 text-red-500" />
                      </motion.div>
                    ) : (
                      <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Ghost className="w-32 h-32 text-purple-400" />
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Tips */}
            <div className="mt-4 bg-gray-800 rounded-lg p-4">
              <h4 className="text-white font-semibold mb-2">Tips:</h4>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Control the center for better positioning</li>
                <li>• Block AI's winning moves</li>
                <li>• Create multiple winning threats</li>
                <li>• Win streaks give bonus points!</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
