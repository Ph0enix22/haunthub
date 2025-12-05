import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ghost, Skull, Zap, Flame, X } from 'lucide-react';

// Tetris pieces (tetrominoes) with spooky names
const PIECES = {
  I: { shape: [[1, 1, 1, 1]], color: '#8B5CF6', name: 'Ghost Line' },
  O: { shape: [[1, 1], [1, 1]], color: '#F97316', name: 'Pumpkin Block' },
  T: { shape: [[0, 1, 0], [1, 1, 1]], color: '#10B981', name: 'Witch Hat' },
  S: { shape: [[0, 1, 1], [1, 1, 0]], color: '#EF4444', name: 'Blood Drip' },
  Z: { shape: [[1, 1, 0], [0, 1, 1]], color: '#3B82F6', name: 'Lightning' },
  J: { shape: [[1, 0, 0], [1, 1, 1]], color: '#EC4899', name: 'Scythe' },
  L: { shape: [[0, 0, 1], [1, 1, 1]], color: '#F59E0B', name: 'Candy Corn' }
};

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const INITIAL_SPEED = 1000;

interface SpookyTetrisProps {
  onClose: () => void;
}

export default function SpookyTetris({ onClose }: SpookyTetrisProps) {
  const [board, setBoard] = useState<(string | null)[][]>(
    Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null))
  );
  const [currentPiece, setCurrentPiece] = useState<any>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [nextPiece, setNextPiece] = useState<any>(null);
  const [combo, setCombo] = useState(0);
  const [showGhost, setShowGhost] = useState(false);
  const gameLoopRef = useRef<number | null>(null);

  // Initialize game
  useEffect(() => {
    spawnPiece();
    spawnNextPiece();
  }, []);

  // Game loop
  useEffect(() => {
    if (gameOver || paused) return;

    const speed = Math.max(100, INITIAL_SPEED - (level - 1) * 100);
    gameLoopRef.current = window.setInterval(() => {
      moveDown();
    }, speed);

    return () => {
      if (gameLoopRef.current) window.clearInterval(gameLoopRef.current);
    };
  }, [currentPiece, position, gameOver, paused, level]);

  const spawnPiece = () => {
    const pieces = Object.values(PIECES);
    const piece = pieces[Math.floor(Math.random() * pieces.length)];
    const newPiece = {
      ...piece,
      shape: piece.shape.map(row => [...row])
    };
    setCurrentPiece(newPiece);
    setPosition({ x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 });
  };

  const spawnNextPiece = () => {
    const pieces = Object.values(PIECES);
    const piece = pieces[Math.floor(Math.random() * pieces.length)];
    setNextPiece(piece);
  };

  const rotatePiece = () => {
    if (!currentPiece) return;
    const rotated = currentPiece.shape[0].map((_: any, i: number) =>
      currentPiece.shape.map((row: any[]) => row[i]).reverse()
    );
    const newPiece = { ...currentPiece, shape: rotated };
    if (!checkCollision(newPiece, position)) {
      setCurrentPiece(newPiece);
    }
  };

  const checkCollision = (piece: any, pos: { x: number; y: number }) => {
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x]) {
          const newX = pos.x + x;
          const newY = pos.y + y;
          if (
            newX < 0 ||
            newX >= BOARD_WIDTH ||
            newY >= BOARD_HEIGHT ||
            (newY >= 0 && board[newY][newX])
          ) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const mergePiece = () => {
    const newBoard = board.map(row => [...row]);
    currentPiece.shape.forEach((row: any[], y: number) => {
      row.forEach((cell, x) => {
        if (cell && position.y + y >= 0) {
          newBoard[position.y + y][position.x + x] = currentPiece.color;
        }
      });
    });
    setBoard(newBoard);
    checkLines(newBoard);
    
    // Spawn next piece
    setCurrentPiece(nextPiece);
    spawnNextPiece();
    setPosition({ x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 });

    // Check game over
    if (checkCollision(nextPiece, { x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 })) {
      setGameOver(true);
      setShowGhost(true);
    }
  };

  const checkLines = (newBoard: (string | null)[][]) => {
    let linesCleared = 0;
    const clearedBoard = newBoard.filter(row => {
      if (row.every(cell => cell !== null)) {
        linesCleared++;
        return false;
      }
      return true;
    });

    while (clearedBoard.length < BOARD_HEIGHT) {
      clearedBoard.unshift(Array(BOARD_WIDTH).fill(null));
    }

    if (linesCleared > 0) {
      setBoard(clearedBoard);
      setLines(prev => prev + linesCleared);
      
      // Combo system
      const newCombo = combo + linesCleared;
      setCombo(newCombo);
      
      // Score calculation with combo multiplier
      const baseScore = [0, 100, 300, 500, 800][linesCleared];
      const comboBonus = newCombo * 50;
      setScore(prev => prev + baseScore + comboBonus);
      
      // Level up every 10 lines
      const newLevel = Math.floor((lines + linesCleared) / 10) + 1;
      if (newLevel > level) {
        setLevel(newLevel);
        setShowGhost(true);
        setTimeout(() => setShowGhost(false), 2000);
      }
    } else {
      setCombo(0);
    }
  };

  const moveDown = () => {
    if (!currentPiece) return;
    const newPos = { ...position, y: position.y + 1 };
    if (checkCollision(currentPiece, newPos)) {
      mergePiece();
    } else {
      setPosition(newPos);
    }
  };

  const moveLeft = () => {
    if (!currentPiece) return;
    const newPos = { ...position, x: position.x - 1 };
    if (!checkCollision(currentPiece, newPos)) {
      setPosition(newPos);
    }
  };

  const moveRight = () => {
    if (!currentPiece) return;
    const newPos = { ...position, x: position.x + 1 };
    if (!checkCollision(currentPiece, newPos)) {
      setPosition(newPos);
    }
  };

  const hardDrop = () => {
    if (!currentPiece) return;
    let newPos = { ...position };
    while (!checkCollision(currentPiece, { ...newPos, y: newPos.y + 1 })) {
      newPos.y++;
    }
    setPosition(newPos);
    mergePiece();
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameOver || paused) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          moveLeft();
          break;
        case 'ArrowRight':
          moveRight();
          break;
        case 'ArrowDown':
          moveDown();
          break;
        case 'ArrowUp':
        case ' ':
          rotatePiece();
          break;
        case 'Enter':
          hardDrop();
          break;
        case 'p':
        case 'P':
          setPaused(!paused);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPiece, position, gameOver, paused]);

  const getGhostPosition = () => {
    if (!currentPiece) return null;
    let ghostY = position.y;
    while (!checkCollision(currentPiece, { ...position, y: ghostY + 1 })) {
      ghostY++;
    }
    return ghostY;
  };

  const renderBoard = () => {
    const displayBoard = board.map(row => [...row]);
    const ghostY = getGhostPosition();
    
    // Add ghost piece (preview where it will land)
    if (currentPiece && ghostY !== null && ghostY !== position.y) {
      currentPiece.shape.forEach((row: any[], y: number) => {
        row.forEach((cell, x) => {
          if (cell && ghostY + y >= 0 && ghostY + y < BOARD_HEIGHT) {
            if (!displayBoard[ghostY + y][position.x + x]) {
              displayBoard[ghostY + y][position.x + x] = 'ghost';
            }
          }
        });
      });
    }
    
    // Add current piece to display
    if (currentPiece) {
      currentPiece.shape.forEach((row: any[], y: number) => {
        row.forEach((cell, x) => {
          if (cell && position.y + y >= 0 && position.y + y < BOARD_HEIGHT) {
            displayBoard[position.y + y][position.x + x] = currentPiece.color;
          }
        });
      });
    }

    return displayBoard;
  };

  const resetGame = () => {
    setBoard(Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(null)));
    setScore(0);
    setLevel(1);
    setLines(0);
    setCombo(0);
    setGameOver(false);
    setShowGhost(false);
    spawnPiece();
    spawnNextPiece();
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
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gray-900 border-2 border-purple-500 rounded-xl p-6 max-w-4xl w-full mx-4 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Ghost className="w-8 h-8 text-purple-400" />
            <div>
              <h2 className="text-2xl font-bold text-white">👻 Spooky Tetris</h2>
              <p className="text-sm text-gray-400">Clear lines to survive the haunting!</p>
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
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Stats Panel */}
          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">Score</div>
              <div className="text-3xl font-bold text-purple-400">{score}</div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">Level</div>
              <div className="text-2xl font-bold text-orange-400 flex items-center gap-2">
                <Flame className="w-5 h-5" />
                {level}
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">Lines</div>
              <div className="text-2xl font-bold text-green-400">{lines}</div>
            </div>

            {combo > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg p-4"
              >
                <div className="text-white text-sm mb-1">Combo!</div>
                <div className="text-2xl font-bold text-white flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  {combo}x
                </div>
              </motion.div>
            )}

            {/* Next Piece */}
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-2">Next Piece</div>
              {nextPiece && (
                <div>
                  <div className="text-xs text-purple-400 mb-2">{nextPiece.name}</div>
                  <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(4, 1fr)` }}>
                    {Array(4).fill(null).map((_, y) => (
                      Array(4).fill(null).map((_, x) => {
                        const cell = nextPiece.shape[y]?.[x];
                        return (
                          <div
                            key={`${y}-${x}`}
                            className="w-6 h-6 rounded"
                            style={{
                              backgroundColor: cell ? nextPiece.color : '#1F2937'
                            }}
                          />
                        );
                      })
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Game Board */}
          <div className="col-span-2">
            <div className="bg-gray-800 rounded-lg p-4 relative">
              <div
                className="grid gap-1 mx-auto"
                style={{
                  gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
                  maxWidth: '400px'
                }}
              >
                {renderBoard().map((row, y) =>
                  row.map((cell, x) => (
                    <motion.div
                      key={`${y}-${x}`}
                      className="w-8 h-8 rounded border border-gray-700"
                      style={{
                        backgroundColor: cell === 'ghost' ? 'transparent' : cell || '#1F2937',
                        border: cell === 'ghost' ? '2px dashed rgba(139, 92, 246, 0.5)' : undefined,
                        boxShadow: cell && cell !== 'ghost' ? `0 0 10px ${cell}` : 'none'
                      }}
                      animate={cell && cell !== 'ghost' ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    />
                  ))
                )}
              </div>

              {/* Game Over Overlay */}
              <AnimatePresence>
                {gameOver && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/90 flex items-center justify-center rounded-lg"
                  >
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Skull className="w-20 h-20 text-red-500 mx-auto mb-4" />
                      </motion.div>
                      <h3 className="text-3xl font-bold text-white mb-2">Game Over!</h3>
                      <p className="text-gray-400 mb-4">Final Score: {score}</p>
                      <button
                        onClick={resetGame}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold"
                      >
                        Play Again
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Paused Overlay */}
              <AnimatePresence>
                {paused && !gameOver && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/80 flex items-center justify-center rounded-lg"
                  >
                    <div className="text-center">
                      <Ghost className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-2">Paused</h3>
                      <p className="text-gray-400">Press P to continue</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Ghost Effect */}
              <AnimatePresence>
                {showGhost && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  >
                    <Ghost className="w-32 h-32 text-purple-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-4 bg-gray-800 rounded-lg p-4">
              <div className="text-sm text-gray-400 space-y-1">
                <div><kbd className="bg-gray-700 px-2 py-1 rounded">←→</kbd> Move</div>
                <div><kbd className="bg-gray-700 px-2 py-1 rounded">↑ / Space</kbd> Rotate</div>
                <div><kbd className="bg-gray-700 px-2 py-1 rounded">↓</kbd> Soft Drop</div>
                <div><kbd className="bg-gray-700 px-2 py-1 rounded">Enter</kbd> Hard Drop</div>
                <div><kbd className="bg-gray-700 px-2 py-1 rounded">P</kbd> Pause</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
