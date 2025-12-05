import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ghost, Skull, Zap, X } from 'lucide-react';

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type Position = { x: number; y: number };

interface SpookySnakeProps {
  onClose: () => void;
  miniMode?: boolean;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 200; // Reduced from 150 to 200ms (slower)

export default function SpookySnake({ onClose, miniMode = false }: SpookySnakeProps) {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [nextDirection, setNextDirection] = useState<Direction>('RIGHT');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [powerUp, setPowerUp] = useState<Position | null>(null);
  const [invincible, setInvincible] = useState(false);
  const gameLoopRef = useRef<number | null>(null);

  useEffect(() => {
    const savedHighScore = localStorage.getItem('snakeHighScore');
    if (savedHighScore) setHighScore(parseInt(savedHighScore));
  }, []);

  useEffect(() => {
    if (gameOver || paused) return;

    gameLoopRef.current = window.setInterval(() => {
      moveSnake();
    }, speed);

    return () => {
      if (gameLoopRef.current) window.clearInterval(gameLoopRef.current);
    };
  }, [snake, direction, gameOver, paused, speed]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameOver) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (direction !== 'DOWN') setNextDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (direction !== 'UP') setNextDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (direction !== 'RIGHT') setNextDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (direction !== 'LEFT') setNextDirection('RIGHT');
          break;
        case ' ':
        case 'p':
        case 'P':
          setPaused(!paused);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction, gameOver, paused]);

  const generateFood = () => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  };

  const generatePowerUp = () => {
    if (Math.random() > 0.7) { // 30% chance
      let newPowerUp: Position;
      do {
        newPowerUp = {
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE)
        };
      } while (
        snake.some(segment => segment.x === newPowerUp.x && segment.y === newPowerUp.y) ||
        (food.x === newPowerUp.x && food.y === newPowerUp.y)
      );
      setPowerUp(newPowerUp);
      setTimeout(() => setPowerUp(null), 5000); // Disappears after 5 seconds
    }
  };

  const moveSnake = () => {
    setDirection(nextDirection);
    
    const head = { ...snake[0] };

    switch (nextDirection) {
      case 'UP':
        head.y -= 1;
        break;
      case 'DOWN':
        head.y += 1;
        break;
      case 'LEFT':
        head.x -= 1;
        break;
      case 'RIGHT':
        head.x += 1;
        break;
    }

    // Check wall collision
    if (!invincible && (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE)) {
      endGame();
      return;
    }

    // Wrap around if invincible
    if (invincible) {
      if (head.x < 0) head.x = GRID_SIZE - 1;
      if (head.x >= GRID_SIZE) head.x = 0;
      if (head.y < 0) head.y = GRID_SIZE - 1;
      if (head.y >= GRID_SIZE) head.y = 0;
    }

    // Check self collision
    if (!invincible && snake.some(segment => segment.x === head.x && segment.y === head.y)) {
      endGame();
      return;
    }

    const newSnake = [head, ...snake];

    // Check food collision
    if (head.x === food.x && head.y === food.y) {
      setScore(prev => prev + 10);
      setFood(generateFood());
      generatePowerUp();
      
      // Increase speed every 5 foods (more gradual)
      if ((score + 10) % 50 === 0) {
        setSpeed(prev => Math.max(80, prev - 8)); // Min speed 80ms instead of 50ms
      }
    } else {
      newSnake.pop();
    }

    // Check power-up collision
    if (powerUp && head.x === powerUp.x && head.y === powerUp.y) {
      setScore(prev => prev + 50);
      setInvincible(true);
      setPowerUp(null);
      setTimeout(() => setInvincible(false), 3000);
    }

    setSnake(newSnake);
  };

  const endGame = () => {
    setGameOver(true);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snakeHighScore', score.toString());
    }
  };

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection('RIGHT');
    setNextDirection('RIGHT');
    setScore(0);
    setGameOver(false);
    setPaused(false);
    setSpeed(INITIAL_SPEED);
    setPowerUp(null);
    setInvincible(false);
  };

  const gridSize = miniMode ? 300 : 400;
  const cellSize = gridSize / GRID_SIZE;

  return (
    <div className={miniMode ? '' : 'fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm'}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`bg-gray-900 border-2 border-green-500 rounded-xl p-4 ${miniMode ? 'w-full' : 'max-w-2xl w-full mx-4'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Ghost className="w-6 h-6 text-green-400" />
            <div>
              <h3 className={`${miniMode ? 'text-lg' : 'text-2xl'} font-bold text-white`}>🐍 Spooky Snake</h3>
              {!miniMode && <p className="text-xs text-gray-400">Eat the skulls, avoid yourself!</p>}
            </div>
          </div>
          {!miniMode && (
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-xs text-gray-400">Score</div>
            <div className={`${miniMode ? 'text-lg' : 'text-xl'} font-bold text-green-400`}>{score}</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-xs text-gray-400">High Score</div>
            <div className={`${miniMode ? 'text-lg' : 'text-xl'} font-bold text-yellow-400`}>{highScore}</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-xs text-gray-400">Length</div>
            <div className={`${miniMode ? 'text-lg' : 'text-xl'} font-bold text-purple-400`}>{snake.length}</div>
          </div>
        </div>

        {/* Game Board */}
        <div className="relative bg-gray-800 rounded-lg p-2 mx-auto" style={{ width: gridSize + 16, height: gridSize + 16 }}>
          <div
            className="relative bg-black rounded"
            style={{
              width: gridSize,
              height: gridSize,
              backgroundImage: 'radial-gradient(circle, #1F2937 1px, transparent 1px)',
              backgroundSize: `${cellSize}px ${cellSize}px`
            }}
          >
            {/* Snake */}
            {snake.map((segment, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`absolute rounded ${
                  invincible ? 'bg-gradient-to-r from-yellow-400 to-orange-400' : 'bg-gradient-to-r from-green-500 to-emerald-500'
                }`}
                style={{
                  left: segment.x * cellSize,
                  top: segment.y * cellSize,
                  width: cellSize - 2,
                  height: cellSize - 2,
                  boxShadow: invincible ? '0 0 10px #F59E0B' : '0 0 10px #10B981',
                  opacity: index === 0 ? 1 : 0.8 - (index * 0.01)
                }}
              />
            ))}

            {/* Food */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="absolute"
              style={{
                left: food.x * cellSize,
                top: food.y * cellSize,
                width: cellSize,
                height: cellSize
              }}
            >
              <Skull className="w-full h-full text-red-500" />
            </motion.div>

            {/* Power-Up */}
            {powerUp && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.3, 1], rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute"
                style={{
                  left: powerUp.x * cellSize,
                  top: powerUp.y * cellSize,
                  width: cellSize,
                  height: cellSize
                }}
              >
                <Zap className="w-full h-full text-yellow-400" />
              </motion.div>
            )}

            {/* Invincible Overlay */}
            {invincible && (
              <motion.div
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="absolute inset-0 bg-yellow-400 rounded pointer-events-none"
              />
            )}

            {/* Game Over */}
            <AnimatePresence>
              {gameOver && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/90 flex items-center justify-center rounded"
                >
                  <div className="text-center">
                    <Ghost className="w-16 h-16 text-red-500 mx-auto mb-2" />
                    <h3 className="text-2xl font-bold text-white mb-1">Game Over!</h3>
                    <p className="text-gray-400 mb-3">Score: {score}</p>
                    <button
                      onClick={resetGame}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold"
                    >
                      Play Again
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Paused */}
            <AnimatePresence>
              {paused && !gameOver && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/80 flex items-center justify-center rounded"
                >
                  <div className="text-center">
                    <Ghost className="w-12 h-12 text-green-400 mx-auto mb-2" />
                    <h3 className="text-xl font-bold text-white">Paused</h3>
                    <p className="text-gray-400 text-sm">Press P or Space</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Controls */}
        {!miniMode && (
          <div className="mt-3 bg-gray-800 rounded-lg p-3">
            <div className="text-xs text-gray-400 space-y-1">
              <div><kbd className="bg-gray-700 px-2 py-1 rounded">↑↓←→</kbd> or <kbd className="bg-gray-700 px-2 py-1 rounded">WASD</kbd> Move</div>
              <div><kbd className="bg-gray-700 px-2 py-1 rounded">Space / P</kbd> Pause</div>
              <div className="text-yellow-400">⚡ Power-up: Invincibility for 3s!</div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
