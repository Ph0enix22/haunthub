import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { BookOpen, X, TrendingUp, Clock, Award, Lock } from 'lucide-react';

interface DifficultyGuideProps {
  show?: boolean;
  onClose?: () => void;
}

export default function DifficultyGuide({ show = false, onClose }: DifficultyGuideProps) {
  const [isOpen, setIsOpen] = useState(show);

  const handleClose = () => {
    setIsOpen(false);
    onClose?.();
  };

  const tiers = [
    {
      name: 'TIER 1: NOVICE',
      icon: '💀',
      color: 'text-haunted-green',
      bgColor: 'bg-green-900',
      borderColor: 'border-haunted-green',
      skulls: 1,
      description: 'Perfect for beginners with no prior security knowledge',
      timeRange: '5-10 minutes',
      prerequisites: 'None',
      unlockPoints: 0,
      rooms: ['Terminal Simulator', 'Phishing Crypt', 'Password Vault'],
      skills: ['Basic commands', 'Email analysis', 'Password security'],
      completion: 'Master these fundamentals before moving to Tier 2'
    },
    {
      name: 'TIER 2: APPRENTICE',
      icon: '🔥',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-900',
      borderColor: 'border-yellow-500',
      skulls: 3,
      description: 'Intermediate challenges requiring technical knowledge',
      timeRange: '10-20 minutes',
      prerequisites: '2 Tier 1 rooms',
      unlockPoints: 50,
      rooms: ['Network Chamber', 'Malware Lab', 'Social Engineering', 'Wireless Security'],
      skills: ['Network analysis', 'Malware detection', 'Social tactics', 'WiFi security'],
      completion: 'Complete 3 rooms + 500 pts to unlock Tier 3'
    },
    {
      name: 'TIER 3: EXPERT',
      icon: '⚡',
      color: 'text-haunted-orange',
      bgColor: 'bg-orange-900',
      borderColor: 'border-haunted-orange',
      skulls: 4,
      description: 'Advanced concepts and multi-step problem solving',
      timeRange: '20-30 minutes',
      prerequisites: '3 Tier 2 rooms + 500 pts',
      unlockPoints: 500,
      rooms: ['Web Security Quest', 'Cryptography', 'API Security', 'Forensics Lab'],
      skills: ['OWASP Top 10', 'Encryption', 'API vulnerabilities', 'Digital forensics'],
      completion: 'Complete 3 rooms + 1500 pts to unlock Tier 4'
    },
    {
      name: 'TIER 4: MASTER',
      icon: '☠️',
      color: 'text-haunted-purple',
      bgColor: 'bg-purple-900',
      borderColor: 'border-haunted-purple',
      skulls: 5,
      description: 'Elite challenges requiring comprehensive mastery',
      timeRange: '30-60 minutes',
      prerequisites: '3 Tier 3 rooms + 1500 pts',
      unlockPoints: 1500,
      rooms: ['Red Team Operations', 'Blue Team Defense'],
      skills: ['Penetration testing', 'Threat hunting', 'Incident response', 'Advanced exploitation'],
      completion: 'Complete all rooms + 3000 pts for Legendary tier'
    }
  ];

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 left-4 z-40 bg-haunted-purple hover:bg-opacity-90 p-4 rounded-full shadow-2xl border-2 border-haunted-orange"
          title="Difficulty Guide"
        >
          <BookOpen className="w-6 h-6 text-white" />
        </motion.button>
      )}

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4"
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto border-2 border-haunted-purple shadow-2xl"
            >
              {/* Header */}
              <div className="sticky top-0 bg-gray-900 border-b border-gray-700 px-8 py-6 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-3xl font-bold text-haunted-purple flex items-center gap-3">
                    <BookOpen className="w-8 h-8" />
                    Difficulty Guide
                  </h2>
                  <p className="text-gray-400 mt-1">Progressive learning path from beginner to master</p>
                </div>
                <button
                  onClick={handleClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>

              {/* Content */}
              <div className="p-8 space-y-6">
                {/* Learning Path Visualization */}
                <div className="bg-gray-800 rounded-lg p-6 border border-haunted-orange">
                  <h3 className="text-xl font-bold text-haunted-orange mb-4 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6" />
                    Your Learning Journey
                  </h3>
                  <div className="flex items-center justify-between">
                    {tiers.map((tier, index) => (
                      <div key={tier.name} className="flex items-center">
                        <div className="text-center">
                          <div className={`text-4xl mb-2 ${tier.color}`}>{tier.icon}</div>
                          <div className="text-xs font-bold text-gray-400">TIER {index + 1}</div>
                          <div className="flex gap-0.5 justify-center mt-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span 
                                key={i} 
                                className={`text-xs ${i < tier.skulls ? 'text-red-500' : 'text-gray-700'}`}
                              >
                                💀
                              </span>
                            ))}
                          </div>
                        </div>
                        {index < tiers.length - 1 && (
                          <div className="mx-4 text-gray-600 text-2xl">→</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tier Details */}
                {tiers.map((tier, index) => (
                  <motion.div
                    key={tier.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-gray-800 rounded-lg p-6 border-2 ${tier.borderColor}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`text-4xl ${tier.color}`}>{tier.icon}</div>
                        <div>
                          <h3 className={`text-2xl font-bold ${tier.color}`}>{tier.name}</h3>
                          <p className="text-gray-400 text-sm mt-1">{tier.description}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span 
                            key={i} 
                            className={`text-lg ${i < tier.skulls ? 'text-red-500' : 'text-gray-700'}`}
                          >
                            💀
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {/* Stats */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-haunted-green" />
                          <span className="text-gray-400">Time per challenge:</span>
                          <span className="text-white font-semibold">{tier.timeRange}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Lock className="w-4 h-4 text-yellow-500" />
                          <span className="text-gray-400">Prerequisites:</span>
                          <span className="text-white font-semibold">{tier.prerequisites}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Award className="w-4 h-4 text-haunted-orange" />
                          <span className="text-gray-400">Unlock points:</span>
                          <span className="text-white font-semibold">{tier.unlockPoints} pts</span>
                        </div>
                      </div>

                      {/* Skills */}
                      <div>
                        <h4 className="text-sm font-bold text-haunted-purple mb-2">Skills You'll Learn:</h4>
                        <div className="flex flex-wrap gap-2">
                          {tier.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-1 bg-gray-700 rounded text-xs text-gray-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Rooms */}
                    <div className="mb-4">
                      <h4 className="text-sm font-bold text-white mb-2">Available Rooms:</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {tier.rooms.map((room) => (
                          <div
                            key={room}
                            className={`px-3 py-2 ${tier.bgColor} bg-opacity-30 rounded text-xs text-center font-semibold text-white`}
                          >
                            {room}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Completion */}
                    <div className={`${tier.bgColor} bg-opacity-20 border ${tier.borderColor} rounded-lg p-3`}>
                      <p className="text-sm text-gray-300">
                        <span className="font-bold text-white">Next Step:</span> {tier.completion}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Tips Section */}
                <div className="bg-gradient-to-r from-purple-900 to-orange-900 bg-opacity-30 border border-haunted-purple rounded-lg p-6">
                  <h3 className="text-xl font-bold text-white mb-4">💡 Pro Tips</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-haunted-green">✓</span>
                      <span>Start with Tier 1 rooms to build a strong foundation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-haunted-green">✓</span>
                      <span>Complete daily challenges for bonus XP and faster progression</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-haunted-green">✓</span>
                      <span>Use the interactive tutorials in each room for guided learning</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-haunted-green">✓</span>
                      <span>Maintain streaks for combo multipliers and bonus points</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-haunted-green">✓</span>
                      <span>Don't rush - understanding concepts is more important than speed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
