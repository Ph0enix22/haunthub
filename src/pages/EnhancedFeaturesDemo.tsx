import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Flame, Skull, Zap, Trophy, Star } from 'lucide-react';
import AdaptiveDifficultyPanel from '../components/AdaptiveDifficultyPanel';
import StreakSystem from '../components/StreakSystem';
import BossBattleArena from '../components/BossBattleArena';
import PowerUpBar from '../components/PowerUpBar';
import HorrorAtmosphere from '../components/HorrorAtmosphere';

export default function EnhancedFeaturesDemo() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);
  const [recentScores] = useState([65, 70, 75, 80, 85]);
  const [showBossBattle, setShowBossBattle] = useState(false);

  const features = [
    {
      id: 'ai',
      name: 'AI/ML Adaptive Learning',
      icon: Brain,
      color: 'from-purple-600 to-pink-600',
      description: 'Smart difficulty adjustment, personalized hints, and learning path recommendations',
    },
    {
      id: 'gamification',
      name: 'Advanced Gamification',
      icon: Flame,
      color: 'from-orange-600 to-red-600',
      description: 'Streaks, daily rewards, boss battles, prestige system, and power-ups',
    },
    {
      id: 'horror',
      name: 'Enhanced Horror',
      icon: Skull,
      color: 'from-red-600 to-purple-900',
      description: 'Dynamic fear system, haunting entities, atmospheric effects, and psychological horror',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-4">
            <Zap className="w-12 h-12 text-purple-400" />
            Enhanced Features Demo
            <Zap className="w-12 h-12 text-purple-400" />
          </h1>
          <p className="text-xl text-gray-400">
            Experience AI/ML, Horror, and Gamification enhancements
          </p>
        </motion.div>

        {/* Feature Cards */}
        {!activeDemo && (
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveDemo(feature.id)}
                className={`bg-gradient-to-br ${feature.color} rounded-xl p-8 cursor-pointer shadow-2xl hover:shadow-purple-500/50 transition-all`}
              >
                <feature.icon className="w-16 h-16 text-white mb-4" />
                <h2 className="text-2xl font-bold text-white mb-3">{feature.name}</h2>
                <p className="text-white/80">{feature.description}</p>
                <div className="mt-6 text-white font-semibold flex items-center gap-2">
                  Try it now <Star className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* AI/ML Demo */}
        {activeDemo === 'ai' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <button
              onClick={() => setActiveDemo(null)}
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg mb-4"
            >
              ← Back to Features
            </button>

            <div className="bg-gray-900/90 border border-purple-500/30 rounded-xl p-8">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Brain className="w-8 h-8 text-purple-400" />
                AI/ML Adaptive Learning System
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">Features:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Adaptive Difficulty:</strong> AI analyzes your performance and recommends optimal challenge levels</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Learning Rate Tracking:</strong> Monitors how fast you're improving</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Personalized Hints:</strong> Progressive hint system that adapts to your skill level</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Learning Path:</strong> AI-generated roadmap based on your strengths and weaknesses</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Predictive Analytics:</strong> Suggests optimal practice times and detects burnout risk</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <AdaptiveDifficultyPanel
                    userId="demo-user"
                    roomId="phishing"
                    recentScores={recentScores}
                    onDifficultyChange={(diff) => alert(`Difficulty changed to: ${diff}`)}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Gamification Demo */}
        {activeDemo === 'gamification' && !showBossBattle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <button
              onClick={() => setActiveDemo(null)}
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg mb-4"
            >
              ← Back to Features
            </button>

            <div className="bg-gray-900/90 border border-orange-500/30 rounded-xl p-8">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Flame className="w-8 h-8 text-orange-400" />
                Advanced Gamification System
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">Features:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Streak System:</strong> Daily login rewards with up to 3x multiplier</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Boss Battles:</strong> Epic encounters with unique mechanics and rewards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Prestige System:</strong> Reset progress for permanent bonuses</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Power-Ups:</strong> Tactical abilities with cooldowns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Combo System:</strong> Chain successes for multipliers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Seasonal Events:</strong> Limited-time challenges and exclusive rewards</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <StreakSystem
                    userId="demo-user"
                    lastActivity={new Date()}
                    currentStreak={7}
                  />
                </div>
              </div>

              {/* Boss Battle Button */}
              <div className="text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowBossBattle(true)}
                  className="bg-gradient-to-r from-red-600 to-purple-600 text-white px-8 py-4 rounded-xl text-xl font-bold shadow-2xl hover:shadow-red-500/50 flex items-center gap-3 mx-auto"
                >
                  <Trophy className="w-6 h-6" />
                  Challenge a Boss Battle
                  <Trophy className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Power-Up Bar Demo */}
              <div className="mt-8">
                <PowerUpBar onActivate={(id) => alert(`Activated: ${id}`)} />
              </div>
            </div>
          </motion.div>
        )}

        {/* Boss Battle */}
        {showBossBattle && (
          <BossBattleArena
            bossType="phishing_lord"
            difficulty="normal"
            onVictory={(rewards) => {
              alert(`Victory! Rewards: ${JSON.stringify(rewards)}`);
              setShowBossBattle(false);
            }}
            onDefeat={() => {
              alert('Defeated! Try again?');
              setShowBossBattle(false);
            }}
          />
        )}

        {/* Horror Demo */}
        {activeDemo === 'horror' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <button
              onClick={() => setActiveDemo(null)}
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg mb-4"
            >
              ← Back to Features
            </button>

            <div className="bg-gray-900/90 border border-red-500/30 rounded-xl p-8">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Skull className="w-8 h-8 text-red-400" />
                Enhanced Horror Atmosphere System
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">Features:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Dynamic Fear System:</strong> Fear level increases with failures and time</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Haunting Entities:</strong> Spawn based on fear level with unique behaviors</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Atmospheric Effects:</strong> Dynamic lighting, fog, and glitch effects</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Horror Events:</strong> Random ambient, psychological, and jumpscare events</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Cursed Items:</strong> Risk/reward items with visual effects</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span><strong>Psychological Effects:</strong> Paranoia, confusion, dread, and madness</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-6">
                  <h4 className="text-white font-semibold mb-4">Horror Intensity Levels:</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">😌</div>
                      <div>
                        <div className="text-white font-medium">Calm (0-25)</div>
                        <div className="text-sm text-gray-400">Minimal effects</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">😰</div>
                      <div>
                        <div className="text-white font-medium">Tense (25-50)</div>
                        <div className="text-sm text-gray-400">Ambient sounds, shadows</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">😱</div>
                      <div>
                        <div className="text-white font-medium">Anxious (50-75)</div>
                        <div className="text-sm text-gray-400">Entities spawn, fog increases</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">💀</div>
                      <div>
                        <div className="text-white font-medium">Terrified (75-100)</div>
                        <div className="text-sm text-gray-400">Full horror experience</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Horror Demo */}
              <HorrorAtmosphere
                roomType="phishing"
                failureCount={3}
                timeInRoom={120}
                onFearChange={(level) => console.log('Fear level:', level)}
              />
            </div>
          </motion.div>
        )}

        {/* Info Footer */}
        {!activeDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center text-gray-400 mt-12"
          >
            <p className="mb-2">Click on any feature card to explore the enhancements</p>
            <p className="text-sm">All systems are fully integrated and ready to use across HauntHub</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
