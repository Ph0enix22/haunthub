import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Ghost, Skull, Zap, Trophy, Star, Flame, Brain, Hammer, Compass, Flag, Keyboard } from 'lucide-react';
import SpookyTetris from '../components/games/SpookyTetris';
import SpookyTicTacToe from '../components/games/SpookyTicTacToe';
import SpookySnake from '../components/games/SpookySnake';
import HauntedMemory from '../components/games/HauntedMemory';
import MalwareWhackAMole from '../components/games/MalwareWhackAMole';
import HauntedMaze from '../components/games/HauntedMaze';
import GraveyardMinesweeper from '../components/games/GraveyardMinesweeper';
import HauntedTypingTest from '../components/games/HauntedTypingTest';
import SpookyParticles from '../components/SpookyParticles';
import AmbientSounds from '../components/AmbientSounds';

export default function GamesArcade() {
  const [activeGame, setActiveGame] = useState<'tetris' | 'tictactoe' | 'snake' | 'memory' | 'whackamole' | 'maze' | 'minesweeper' | 'typing' | null>(null);

  const games = [
    {
      id: 'snake' as const,
      name: 'Spooky Snake',
      description: 'Eat skulls, grow longer, and avoid yourself in this classic game!',
      icon: Ghost,
      color: 'from-green-600 to-emerald-600',
      features: ['Power-Ups', 'High Score', 'Progressive Speed', 'Invincibility Mode'],
      difficulty: 'Easy to Hard',
      players: '1 Player'
    },
    {
      id: 'tetris' as const,
      name: 'Spooky Tetris',
      description: 'Clear haunted lines and survive the falling spirits!',
      icon: Skull,
      color: 'from-purple-600 to-pink-600',
      features: ['Combo System', 'Level Progression', 'Spooky Pieces', 'High Score'],
      difficulty: 'Medium',
      players: '1 Player'
    },
    {
      id: 'tictactoe' as const,
      name: 'Ghost vs Skull',
      description: 'Classic Tic-Tac-Toe with a spooky twist and AI opponent!',
      icon: Zap,
      color: 'from-red-600 to-orange-600',
      features: ['4 Difficulty Levels', 'Win Streaks', 'Smart AI', 'Score Tracking'],
      difficulty: 'Easy to Impossible',
      players: '1 Player vs AI'
    },
    {
      id: 'memory' as const,
      name: 'Haunted Memory Match',
      description: 'Match cybersecurity icons with ghostly animations and jump scares!',
      icon: Brain,
      color: 'from-blue-600 to-cyan-600',
      features: ['12 Cards', 'Jump Scares', 'Move Counter', 'Memory Training'],
      difficulty: 'Easy',
      players: '1 Player'
    },
    {
      id: 'whackamole' as const,
      name: 'Malware Whack-a-Mole',
      description: 'Hit the malware, avoid safe programs in this fast-paced game!',
      icon: Hammer,
      color: 'from-red-600 to-pink-600',
      features: ['Combo System', '30 Second Timer', 'Score Tracking', 'Fast Reflexes'],
      difficulty: 'Medium',
      players: '1 Player'
    },
    {
      id: 'maze' as const,
      name: 'Haunted Maze Runner',
      description: 'Navigate through a foggy maze while avoiding cyber threats!',
      icon: Compass,
      color: 'from-indigo-600 to-purple-600',
      features: ['10x10 Grid', 'Threats & Tokens', 'Keyboard Controls', 'Strategy'],
      difficulty: 'Medium',
      players: '1 Player'
    },
    {
      id: 'minesweeper' as const,
      name: 'Graveyard Minesweeper',
      description: 'Classic minesweeper with graves and hidden threats!',
      icon: Flag,
      color: 'from-orange-600 to-red-600',
      features: ['8x8 Grid', '10 Mines', 'Flag System', 'Logic Puzzle'],
      difficulty: 'Medium to Hard',
      players: '1 Player'
    },
    {
      id: 'typing' as const,
      name: 'Haunted Typing Test',
      description: 'Type security terms as fast as possible while ghosts distract you!',
      icon: Keyboard,
      color: 'from-purple-600 to-blue-600',
      features: ['WPM Tracking', 'Accuracy Score', 'Ghost Effects', 'Security Terms'],
      difficulty: 'Easy to Hard',
      players: '1 Player'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 p-8">
      {/* Ambient Effects */}
      <SpookyParticles />
      <AmbientSounds type="menu" />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Gamepad2 className="w-16 h-16 text-purple-400" />
            <h1 className="text-6xl font-bold text-white">Spooky Arcade</h1>
            <Gamepad2 className="w-16 h-16 text-purple-400" />
          </div>
          <p className="text-xl text-gray-400">
            Take a break and play some haunted games! 👻🎮
          </p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gray-800/50 border border-purple-500/30 rounded-xl p-4 text-center">
            <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">8</div>
            <div className="text-sm text-gray-400">Games Available</div>
          </div>
          <div className="bg-gray-800/50 border border-purple-500/30 rounded-xl p-4 text-center">
            <Zap className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">Fun</div>
            <div className="text-sm text-gray-400">Guaranteed</div>
          </div>
          <div className="bg-gray-800/50 border border-purple-500/30 rounded-xl p-4 text-center">
            <Star className="w-8 h-8 text-orange-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">Spooky</div>
            <div className="text-sm text-gray-400">Theme</div>
          </div>
          <div className="bg-gray-800/50 border border-purple-500/30 rounded-xl p-4 text-center">
            <Flame className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">Free</div>
            <div className="text-sm text-gray-400">To Play</div>
          </div>
        </motion.div>

        {/* Game Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games.map((game, index) => {
            const Icon = game.icon;
            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-800 border-2 border-purple-500/30 rounded-xl overflow-hidden hover:border-purple-500 transition-all"
              >
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${game.color} p-6`}>
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-16 h-16 text-white" />
                    <div className="text-right">
                      <div className="text-white/80 text-sm">{game.players}</div>
                      <div className="text-white font-bold">{game.difficulty}</div>
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">{game.name}</h2>
                  <p className="text-white/90">{game.description}</p>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400" />
                    Features
                  </h3>
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {game.features.map((feature, i) => (
                      <div
                        key={i}
                        className="bg-gray-700/50 rounded-lg px-3 py-2 text-sm text-gray-300 flex items-center gap-2"
                      >
                        <Zap className="w-4 h-4 text-purple-400" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Play Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveGame(game.id)}
                    className={`w-full bg-gradient-to-r ${game.color} text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2`}
                  >
                    <Gamepad2 className="w-6 h-6" />
                    Play Now
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gray-800/50 border border-purple-500/30 rounded-xl p-8"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Ghost className="w-6 h-6 text-purple-400" />
            About the Arcade
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-300">
            <div>
              <h3 className="text-white font-semibold mb-2">Why Play Games?</h3>
              <ul className="space-y-2 text-sm">
                <li>• Take a break from intense cybersecurity training</li>
                <li>• Improve problem-solving and strategic thinking</li>
                <li>• Enjoy the spooky Halloween atmosphere</li>
                <li>• Challenge yourself with different difficulty levels</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Game Tips</h3>
              <ul className="space-y-2 text-sm">
                <li>• <strong>Snake:</strong> Grab power-ups for invincibility!</li>
                <li>• <strong>Memory:</strong> Focus and remember patterns</li>
                <li>• <strong>Whack-a-Mole:</strong> Build combos for bonus points</li>
                <li>• <strong>Maze:</strong> Collect tokens before reaching exit</li>
                <li>• <strong>Typing:</strong> Don't let ghosts distract you!</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Back to Training */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center"
        >
          <a
            href="/rooms"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
          >
            ← Back to Training Rooms
          </a>
        </motion.div>
      </div>

      {/* Game Modals */}
      {activeGame === 'snake' && <SpookySnake onClose={() => setActiveGame(null)} />}
      {activeGame === 'tetris' && <SpookyTetris onClose={() => setActiveGame(null)} />}
      {activeGame === 'tictactoe' && <SpookyTicTacToe onClose={() => setActiveGame(null)} />}
      {activeGame === 'memory' && <HauntedMemory onClose={() => setActiveGame(null)} />}
      {activeGame === 'whackamole' && <MalwareWhackAMole onClose={() => setActiveGame(null)} />}
      {activeGame === 'maze' && <HauntedMaze onClose={() => setActiveGame(null)} />}
      {activeGame === 'minesweeper' && <GraveyardMinesweeper onClose={() => setActiveGame(null)} />}
      {activeGame === 'typing' && <HauntedTypingTest onClose={() => setActiveGame(null)} />}
    </div>
  );
}
