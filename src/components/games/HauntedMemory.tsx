import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Bug, Wifi, Key, Database, Server, AlertTriangle, X, Sparkles } from 'lucide-react';
import { gameSounds } from '../../services/gameSounds';

interface Card {
  id: number;
  icon: any;
  matched: boolean;
  flipped: boolean;
}

interface HauntedMemoryProps {
  onClose: () => void;
  miniMode?: boolean;
}

export default function HauntedMemory({ onClose, miniMode = false }: HauntedMemoryProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [jumpScare, setJumpScare] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [timeLeft, setTimeLeft] = useState(60);
  const [timerActive, setTimerActive] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestMoves, setBestMoves] = useState<number | null>(null);

  const icons = [Shield, Lock, Bug, Wifi, Key, Database, Server, AlertTriangle];

  useEffect(() => {
    initGame();
  }, []);

  useEffect(() => {
    if (!timerActive || gameWon) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setTimerActive(false);
          gameSounds.gameOver();
          return 0;
        }
        if (prev <= 5) gameSounds.tick();
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive, gameWon, timeLeft]);

  const initGame = (newDifficulty?: 'easy' | 'medium' | 'hard') => {
    const diff = newDifficulty || difficulty;
    const pairCount = diff === 'easy' ? 6 : diff === 'medium' ? 8 : 10;
    const timeLimit = diff === 'easy' ? 60 : diff === 'medium' ? 45 : 30;
    
    const gameIcons = icons.slice(0, pairCount);
    const cardPairs = [...gameIcons, ...gameIcons]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        matched: false,
        flipped: false
      }));
    setCards(cardPairs);
    setFlippedIndices([]);
    setMoves(0);
    setMatches(0);
    setGameWon(false);
    setTimeLeft(timeLimit);
    setTimerActive(true);
    setDifficulty(diff);
  };

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].flipped || cards[index].matched) return;

    gameSounds.click();
    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;
      
      if (cards[first].icon === cards[second].icon) {
        // Match!
        gameSounds.success();
        
        // Create particle effect
        const newParticles = [
          { id: Date.now(), x: (first % 4) * 25, y: Math.floor(first / 4) * 25 },
          { id: Date.now() + 1, x: (second % 4) * 25, y: Math.floor(second / 4) * 25 }
        ];
        setParticles(newParticles);
        setTimeout(() => setParticles([]), 1000);
        
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[first].matched = true;
          matchedCards[second].matched = true;
          setCards(matchedCards);
          setMatches(matches + 1);
          setFlippedIndices([]);

          const totalPairs = difficulty === 'easy' ? 6 : difficulty === 'medium' ? 8 : 10;
          if (matches + 1 === totalPairs) {
            setGameWon(true);
            setTimerActive(false);
            gameSounds.victory();
            setStreak(prev => prev + 1);
            if (!bestMoves || moves + 1 < bestMoves) {
              setBestMoves(moves + 1);
            }
          }
        }, 500);
      } else {
        // No match - trigger jump scare
        gameSounds.error();
        gameSounds.ghost();
        setJumpScare(true);
        setTimeout(() => setJumpScare(false), 300);
        
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[first].flipped = false;
          resetCards[second].flipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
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
        animate={{ scale: jumpScare ? 1.1 : 1 }}
        className={`bg-gray-900 border-2 border-purple-500 rounded-xl ${miniMode ? 'w-full' : 'max-w-xl w-full'} p-4`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-xl font-bold text-white">🧠 Haunted Memory</h2>
            <p className="text-gray-400 text-xs">Match the cybersecurity icons!</p>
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
        {!timerActive && !gameWon && (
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
                    {diff === 'easy' ? '12 cards' : diff === 'medium' ? '16 cards' : '20 cards'}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-purple-400">{moves}</div>
            <div className="text-xs text-gray-400">Moves</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-green-400">
              {matches}/{difficulty === 'easy' ? 6 : difficulty === 'medium' ? 8 : 10}
            </div>
            <div className="text-xs text-gray-400">Matches</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className={`text-lg font-bold ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-orange-400'}`}>
              {timeLeft}s
            </div>
            <div className="text-xs text-gray-400">Time</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-blue-400">{streak}</div>
            <div className="text-xs text-gray-400">Streak</div>
          </div>
        </div>

        {/* Game Board */}
        <div className={`grid ${difficulty === 'hard' ? 'grid-cols-5' : 'grid-cols-4'} gap-2 mb-3 relative`}>
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                whileHover={{ scale: card.matched ? 1 : 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCardClick(index)}
                className={`aspect-square rounded-lg flex items-center justify-center transition-all ${
                  card.matched
                    ? 'bg-green-600 border-2 border-green-400'
                    : card.flipped
                    ? 'bg-purple-600 border-2 border-purple-400'
                    : 'bg-gray-800 border-2 border-gray-700 hover:border-purple-500'
                }`}
                disabled={card.matched}
              >
                <AnimatePresence mode="wait">
                  {card.flipped || card.matched ? (
                    <motion.div
                      key="icon"
                      initial={{ rotateY: 90 }}
                      animate={{ rotateY: 0 }}
                      exit={{ rotateY: 90 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ rotateY: 90 }}
                      animate={{ rotateY: 0 }}
                      className="text-2xl"
                    >
                      👻
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
          
          {/* Particle Effects */}
          <AnimatePresence>
            {particles.map(particle => (
              <motion.div
                key={particle.id}
                initial={{ opacity: 1, scale: 0, x: `${particle.x}%`, y: `${particle.y}%` }}
                animate={{ opacity: 0, scale: 2, y: `${particle.y - 20}%` }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute pointer-events-none"
              >
                <Sparkles className="w-8 h-8 text-green-400" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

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
              <p className="text-white/90 mb-2">Completed in {moves} moves with {timeLeft}s left</p>
              {bestMoves && <p className="text-white/70 text-sm mb-4">🏆 Best: {bestMoves} moves</p>}
              <div className="flex gap-2 justify-center">
                <button
                  onClick={() => initGame()}
                  className="bg-white text-purple-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                >
                  Same Level
                </button>
                {difficulty !== 'hard' && (
                  <button
                    onClick={() => initGame(difficulty === 'easy' ? 'medium' : 'hard')}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors"
                  >
                    Next Level
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Time Up Message */}
        {timeLeft === 0 && !gameWon && (
          <div className="bg-red-600/20 border border-red-500 rounded-lg p-4 mb-4 text-center">
            <p className="text-red-400 font-bold">⏰ Time's Up! Try again!</p>
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-3">
          <button
            onClick={() => initGame()}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-bold transition-colors"
          >
            {timerActive ? 'Restart' : 'Start Game'}
          </button>
          {miniMode && (
            <button
              onClick={onClose}
              className="px-6 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-bold transition-colors"
            >
              Close
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
