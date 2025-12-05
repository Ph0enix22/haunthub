import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skull, Flag, X, Sparkles } from 'lucide-react';
import { gameSounds } from '../../services/gameSounds';

interface Cell {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

interface GraveyardMinesweeperProps {
  onClose: () => void;
  miniMode?: boolean;
}

export default function GraveyardMinesweeper({ onClose, miniMode = false }: GraveyardMinesweeperProps) {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gridSize, setGridSize] = useState(8);
  const [mineCount, setMineCount] = useState(10);
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [flagsLeft, setFlagsLeft] = useState(mineCount);
  const [revealedCount, setRevealedCount] = useState(0);
  const [explosions, setExplosions] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [bestTime, setBestTime] = useState<number | null>(null);
  const [gamesWon, setGamesWon] = useState(0);

  useEffect(() => {
    initGame();
  }, []);

  useEffect(() => {
    if (!timerActive) return;
    
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive]);

  const initGame = (newDifficulty?: 'easy' | 'medium' | 'hard') => {
    const diff = newDifficulty || difficulty;
    const size = diff === 'easy' ? 8 : diff === 'medium' ? 10 : 12;
    const mines = diff === 'easy' ? 10 : diff === 'medium' ? 20 : 30;
    
    setGridSize(size);
    setMineCount(mines);
    setFlagsLeft(mines);
    setDifficulty(diff);
    setTimeElapsed(0);
    setTimerActive(true);
    
    gameSounds.powerUp();
    const newGrid: Cell[][] = Array(size).fill(null).map(() =>
      Array(size).fill(null).map(() => ({
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborMines: 0
      }))
    );

    // Place mines
    let minesPlaced = 0;
    while (minesPlaced < mines) {
      const x = Math.floor(Math.random() * size);
      const y = Math.floor(Math.random() * size);
      if (!newGrid[y][x].isMine) {
        newGrid[y][x].isMine = true;
        minesPlaced++;
      }
    }

    // Calculate neighbor mines
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!newGrid[y][x].isMine) {
          let count = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const ny = y + dy;
              const nx = x + dx;
              if (ny >= 0 && ny < size && nx >= 0 && nx < size && newGrid[ny][nx].isMine) {
                count++;
              }
            }
          }
          newGrid[y][x].neighborMines = count;
        }
      }
    }

    setGrid(newGrid);
    setGameOver(false);
    setGameWon(false);
    setRevealedCount(0);
    setExplosions([]);
  };

  const revealCell = (x: number, y: number) => {
    if (gameOver || gameWon || grid[y][x].isRevealed || grid[y][x].isFlagged) return;

    const newGrid = [...grid.map(row => [...row])];
    
    if (newGrid[y][x].isMine) {
      // Game over - reveal all mines
      gameSounds.explosion();
      gameSounds.gameOver();
      
      // Create explosion effect
      setExplosions([{ id: Date.now(), x: x * 12.5, y: y * 12.5 }]);
      
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          if (newGrid[i][j].isMine) {
            newGrid[i][j].isRevealed = true;
          }
        }
      }
      setGrid(newGrid);
      setGameOver(true);
      setTimerActive(false);
      return;
    }

    // Flood fill for empty cells
    const reveal = (x: number, y: number) => {
      if (x < 0 || x >= gridSize || y < 0 || y >= gridSize) return;
      if (newGrid[y][x].isRevealed || newGrid[y][x].isMine || newGrid[y][x].isFlagged) return;

      newGrid[y][x].isRevealed = true;
      setRevealedCount(prev => prev + 1);

      if (newGrid[y][x].neighborMines === 0) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            reveal(x + dx, y + dy);
          }
        }
      }
    };

    reveal(x, y);
    setGrid(newGrid);
    gameSounds.reveal();

    // Check win condition
    const totalCells = gridSize * gridSize;
    const safeCells = totalCells - mineCount;
    if (revealedCount + 1 >= safeCells) {
      setGameWon(true);
      setTimerActive(false);
      setGamesWon(prev => prev + 1);
      if (!bestTime || timeElapsed < bestTime) {
        setBestTime(timeElapsed);
      }
      gameSounds.victory();
    }
  };

  const toggleFlag = (x: number, y: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (gameOver || gameWon || grid[y][x].isRevealed) return;

    gameSounds.flag();
    const newGrid = [...grid.map(row => [...row])];
    newGrid[y][x].isFlagged = !newGrid[y][x].isFlagged;
    setGrid(newGrid);
    setFlagsLeft(prev => newGrid[y][x].isFlagged ? prev - 1 : prev + 1);
  };

  const getNumberColor = (num: number) => {
    const colors = [
      'text-gray-500',
      'text-blue-400',
      'text-green-400',
      'text-yellow-400',
      'text-orange-400',
      'text-red-400',
      'text-purple-400',
      'text-pink-400',
      'text-red-600'
    ];
    return colors[num] || 'text-white';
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
        className={`bg-gray-900 border-2 border-purple-500 rounded-xl ${miniMode ? 'w-full' : 'max-w-xl w-full max-h-[90vh] overflow-y-auto'} p-4`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">⚰️ Graveyard Minesweeper</h2>
            <p className="text-gray-400 text-sm">Find all safe graves!</p>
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
                    {diff === 'easy' ? '8x8, 10 mines' : diff === 'medium' ? '10x10, 20 mines' : '12x12, 30 mines'}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-red-400 flex items-center justify-center gap-1">
              <Skull className="w-4 h-4" />
              {mineCount}
            </div>
            <div className="text-xs text-gray-400">Mines</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-orange-400 flex items-center justify-center gap-1">
              <Flag className="w-4 h-4" />
              {flagsLeft}
            </div>
            <div className="text-xs text-gray-400">Flags</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-blue-400">{timeElapsed}s</div>
            <div className="text-xs text-gray-400">Time</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-green-400">{gamesWon}</div>
            <div className="text-xs text-gray-400">Wins</div>
          </div>
        </div>

        {/* Game Grid */}
        <div className="bg-gray-800/50 p-4 rounded-lg mb-6 relative">
          <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
            {grid.map((row, y) =>
              row.map((cell, x) => (
                <motion.button
                  key={`${x}-${y}`}
                  whileHover={{ scale: cell.isRevealed ? 1 : 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => revealCell(x, y)}
                  onContextMenu={(e) => toggleFlag(x, y, e)}
                  className={`aspect-square rounded flex items-center justify-center text-sm font-bold transition-all ${
                    cell.isRevealed
                      ? cell.isMine
                        ? 'bg-red-600'
                        : 'bg-gray-600'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                  disabled={gameOver || gameWon}
                >
                  {cell.isFlagged ? (
                    <Flag className="w-4 h-4 text-orange-400" />
                  ) : cell.isRevealed ? (
                    cell.isMine ? (
                      <Skull className="w-5 h-5 text-white" />
                    ) : cell.neighborMines > 0 ? (
                      <span className={getNumberColor(cell.neighborMines)}>
                        {cell.neighborMines}
                      </span>
                    ) : null
                  ) : (
                    <span className="text-gray-500">⚰️</span>
                  )}
                </motion.button>
              ))
            )}
          </div>
          
          {/* Explosion Effects */}
          <AnimatePresence>
            {explosions.map(explosion => (
              <motion.div
                key={explosion.id}
                initial={{ opacity: 1, scale: 0, x: `${explosion.x}%`, y: `${explosion.y}%` }}
                animate={{ opacity: 0, scale: 3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute pointer-events-none"
              >
                <div className="relative">
                  <Sparkles className="w-16 h-16 text-red-500" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <Sparkles className="w-16 h-16 text-orange-500" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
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
              <h3 className="text-2xl font-bold text-white mb-2">You Hit a Mine!</h3>
              <p className="text-white/90 mb-4">Better luck next time!</p>
              <button
                onClick={() => initGame()}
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
              <div className="text-4xl mb-2">🎉</div>
              <h3 className="text-2xl font-bold text-white mb-2">You Won!</h3>
              <p className="text-white/90 mb-2">Completed in {timeElapsed}s!</p>
              {bestTime && <p className="text-white/70 text-sm mb-4">🏆 Best Time: {bestTime}s</p>}
              <div className="flex gap-2 justify-center">
                <button
                  onClick={() => initGame()}
                  className="bg-white text-purple-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                >
                  Same Level
                </button>
                {difficulty !== 'hard' && (
                  <button
                    onClick={() => {
                      const nextDiff = difficulty === 'easy' ? 'medium' : 'hard';
                      initGame(nextDiff);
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

        {/* Instructions */}
        {!gameOver && !gameWon && !timerActive && (
          <div className="bg-gray-800/50 rounded-lg p-4 text-sm text-gray-300 mb-4">
            <p className="mb-2"><strong>Left Click:</strong> Reveal grave</p>
            <p className="mb-2"><strong>Right Click:</strong> Place/remove flag</p>
            <p className="text-xs text-gray-500">💡 Numbers show nearby mines. Flag all mines to win!</p>
          </div>
        )}

        {/* Start Button */}
        {!timerActive && !gameWon && !gameOver && (
          <button
            onClick={() => initGame()}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all mb-4"
          >
            Start Game
          </button>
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
