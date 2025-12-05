import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Ghost, Skull, Zap, X, Minimize2, Maximize2, Brain, Hammer, Compass, Flag, Keyboard } from 'lucide-react';
import SpookyTetris from './games/SpookyTetris';
import SpookyTicTacToe from './games/SpookyTicTacToe';
import SpookySnake from './games/SpookySnake';
import HauntedMemory from './games/HauntedMemory';
import MalwareWhackAMole from './games/MalwareWhackAMole';
import HauntedMaze from './games/HauntedMaze';
import GraveyardMinesweeper from './games/GraveyardMinesweeper';
import HauntedTypingTest from './games/HauntedTypingTest';

type GameType = 'tetris' | 'tictactoe' | 'snake' | 'memory' | 'whackamole' | 'maze' | 'minesweeper' | 'typing' | null;

export default function MiniGamesWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeGame, setActiveGame] = useState<GameType>(null);
  const [showMenu, setShowMenu] = useState(true);

  const games = [
    {
      id: 'snake' as const,
      name: 'Snake',
      icon: Ghost,
      color: 'from-green-500 to-emerald-600',
      emoji: '🐍'
    },
    {
      id: 'tetris' as const,
      name: 'Tetris',
      icon: Skull,
      color: 'from-purple-500 to-pink-600',
      emoji: '🎮'
    },
    {
      id: 'tictactoe' as const,
      name: 'Tic-Tac-Toe',
      icon: Zap,
      color: 'from-red-500 to-orange-600',
      emoji: '👻'
    },
    {
      id: 'memory' as const,
      name: 'Memory Match',
      icon: Brain,
      color: 'from-blue-500 to-cyan-600',
      emoji: '🧠'
    },
    {
      id: 'whackamole' as const,
      name: 'Whack-a-Mole',
      icon: Hammer,
      color: 'from-red-500 to-pink-600',
      emoji: '🔨'
    },
    {
      id: 'maze' as const,
      name: 'Maze Runner',
      icon: Compass,
      color: 'from-indigo-500 to-purple-600',
      emoji: '🌫️'
    },
    {
      id: 'minesweeper' as const,
      name: 'Minesweeper',
      icon: Flag,
      color: 'from-orange-500 to-red-600',
      emoji: '⚰️'
    },
    {
      id: 'typing' as const,
      name: 'Typing Test',
      icon: Keyboard,
      color: 'from-purple-500 to-blue-600',
      emoji: '⌨️'
    }
  ];

  const handleGameSelect = (gameId: GameType) => {
    setActiveGame(gameId);
    setShowMenu(false);
    // Games that can be played in widget
    const widgetGames = ['snake', 'memory', 'whackamole'];
    if (widgetGames.includes(gameId as string)) {
      setIsMinimized(false);
    }
  };

  const handleCloseGame = () => {
    setActiveGame(null);
    setShowMenu(true);
    setIsMinimized(false); // Reset minimize state
  };

  const handleClose = () => {
    setIsOpen(false);
    setActiveGame(null);
    setShowMenu(true);
    setIsMinimized(false); // Reset all states
  };

  return (
    <>
      {/* Floating Button */}
      <motion.div
        className="fixed top-4 left-4 z-40"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.button
          whileHover={{ scale: 1.1, rotate: [0, -10, 10, -10, 10, 0] }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative group"
        >
          <motion.div
            animate={{
              boxShadow: [
                '0 0 20px rgba(139, 92, 246, 0.5)',
                '0 0 40px rgba(139, 92, 246, 0.8)',
                '0 0 20px rgba(139, 92, 246, 0.5)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-4"
          >
            <Gamepad2 className="w-8 h-8 text-white" />
          </motion.div>
          
          {/* Badge */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center"
          >
            8
          </motion.div>

          {/* Tooltip */}
          <div className="absolute top-full left-0 mt-2 hidden group-hover:block bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap shadow-xl border border-purple-500/30">
            Mini Games 🎮
          </div>
        </motion.button>
      </motion.div>

      {/* Widget Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            className={`fixed ${isMinimized ? 'top-20' : 'top-4'} left-4 z-50 ${
              isMinimized ? 'w-80' : !showMenu ? 'w-96' : 'w-96'
            }`}
          >
            <div className="bg-gray-900 border-2 border-purple-500 rounded-xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="w-5 h-5 text-white" />
                  <span className="text-white font-bold">
                    {activeGame ? games.find(g => g.id === activeGame)?.name : 'Mini Games'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {activeGame && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCloseGame();
                      }}
                      className="text-white/80 hover:text-white transition-colors hover:bg-white/10 rounded px-2 py-1"
                      title="Back to menu"
                    >
                      ←
                    </button>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMinimized(!isMinimized);
                    }}
                    className="text-white/80 hover:text-white transition-colors hover:bg-white/10 rounded p-1"
                    title={isMinimized ? "Maximize" : "Minimize"}
                  >
                    {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClose();
                    }}
                    className="text-white/80 hover:text-white transition-colors hover:bg-white/10 rounded p-1"
                    title="Close widget"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              {!isMinimized && (
                <div className="p-4">
                  {showMenu ? (
                    /* Game Menu */
                    <div className="space-y-3">
                      <p className="text-gray-400 text-sm text-center mb-4">
                        Take a quick break! 🎮
                      </p>
                      {games.map((game, index) => {
                        const Icon = game.icon;
                        return (
                          <motion.button
                            key={game.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleGameSelect(game.id)}
                            className={`w-full bg-gradient-to-r ${game.color} rounded-lg p-4 text-white flex items-center justify-between group hover:shadow-lg transition-all`}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="w-6 h-6" />
                              <div className="text-left">
                                <div className="font-bold">{game.name}</div>
                                <div className="text-xs opacity-80">Click to play</div>
                              </div>
                            </div>
                            <span className="text-2xl group-hover:scale-110 transition-transform">
                              {game.emoji}
                            </span>
                          </motion.button>
                        );
                      })}

                      {/* Full Arcade Link */}
                      <motion.a
                        href="/games"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="block text-center text-purple-400 hover:text-purple-300 text-sm mt-4 transition-colors"
                      >
                        View Full Arcade →
                      </motion.a>
                    </div>
                  ) : activeGame === 'snake' ? (
                    <SpookySnake onClose={handleCloseGame} miniMode={true} />
                  ) : activeGame === 'memory' ? (
                    <HauntedMemory onClose={handleCloseGame} miniMode={true} />
                  ) : activeGame === 'whackamole' ? (
                    <MalwareWhackAMole onClose={handleCloseGame} miniMode={true} />
                  ) : null}
                </div>
              )}

              {isMinimized && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-3"
                >
                  {activeGame ? (
                    <div className="text-center">
                      <div className="text-gray-400 text-xs mb-2">
                        {games.find(g => g.id === activeGame)?.emoji} Playing {games.find(g => g.id === activeGame)?.name}
                      </div>
                      <button
                        onClick={() => setIsMinimized(false)}
                        className="text-purple-400 hover:text-purple-300 text-sm transition-colors"
                      >
                        Click to expand ↑
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsMinimized(false)}
                      className="w-full text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      Click to expand ↑
                    </button>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Games */}
      {activeGame === 'tetris' && <SpookyTetris onClose={handleCloseGame} />}
      {activeGame === 'tictactoe' && <SpookyTicTacToe onClose={handleCloseGame} />}
      {activeGame === 'maze' && <HauntedMaze onClose={handleCloseGame} />}
      {activeGame === 'minesweeper' && <GraveyardMinesweeper onClose={handleCloseGame} />}
      {activeGame === 'typing' && <HauntedTypingTest onClose={handleCloseGame} />}
    </>
  );
}
