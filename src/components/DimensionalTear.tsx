import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Skull, Zap, Ghost, Flame } from 'lucide-react';

interface DimensionalTearProps {
  isOpen: boolean;
  onEnter: () => void;
  onClose: () => void;
  questTitle: string;
  questDescription: string;
}

export function DimensionalTear({ isOpen, onEnter, onClose, questTitle, questDescription }: DimensionalTearProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    if (isOpen) {
      // Generate particles
      const newParticles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100
      }));
      setParticles(newParticles);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[9990]"
          />

          {/* Dimensional tear effect */}
          <motion.div
            initial={{ scale: 0, rotate: 0 }}
            animate={{ 
              scale: 1,
              rotate: 360
            }}
            exit={{ scale: 0, rotate: -360 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="fixed inset-0 flex items-center justify-center z-[9991] pointer-events-none"
          >
            {/* Outer ring - pulsing */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 360]
              }}
              transition={{ 
                scale: { duration: 2, repeat: Infinity },
                rotate: { duration: 20, repeat: Infinity, ease: "linear" }
              }}
              className="absolute w-[600px] h-[600px] rounded-full border-8 border-purple-500"
              style={{
                boxShadow: '0 0 100px rgba(139, 92, 246, 0.8), inset 0 0 100px rgba(139, 92, 246, 0.5)'
              }}
            />

            {/* Middle ring - counter-rotating */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [360, 0]
              }}
              transition={{ 
                scale: { duration: 1.5, repeat: Infinity },
                rotate: { duration: 15, repeat: Infinity, ease: "linear" }
              }}
              className="absolute w-[450px] h-[450px] rounded-full border-6 border-red-500"
              style={{
                boxShadow: '0 0 80px rgba(220, 38, 38, 0.8), inset 0 0 80px rgba(220, 38, 38, 0.5)'
              }}
            />

            {/* Inner ring - fast rotation */}
            <motion.div
              animate={{ 
                scale: [1, 1.15, 1],
                rotate: [0, 360]
              }}
              transition={{ 
                scale: { duration: 1, repeat: Infinity },
                rotate: { duration: 10, repeat: Infinity, ease: "linear" }
              }}
              className="absolute w-[300px] h-[300px] rounded-full border-4 border-green-500"
              style={{
                boxShadow: '0 0 60px rgba(16, 185, 129, 0.8), inset 0 0 60px rgba(16, 185, 129, 0.5)'
              }}
            />

            {/* Center portal - swirling void */}
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 360]
              }}
              transition={{ 
                scale: { duration: 0.8, repeat: Infinity },
                rotate: { duration: 8, repeat: Infinity, ease: "linear" }
              }}
              className="absolute w-[200px] h-[200px] rounded-full"
              style={{
                background: 'radial-gradient(circle, #000000 0%, #8B5CF6 50%, #dc2626 100%)',
                boxShadow: '0 0 100px rgba(0, 0, 0, 1), inset 0 0 50px rgba(139, 92, 246, 0.8)'
              }}
            />

            {/* Floating particles */}
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{ 
                  x: `${particle.x - 50}vw`, 
                  y: `${particle.y - 50}vh`,
                  opacity: 0 
                }}
                animate={{ 
                  x: [
                    `${particle.x - 50}vw`,
                    `${(particle.x - 50) * 0.5}vw`,
                    '0vw'
                  ],
                  y: [
                    `${particle.y - 50}vh`,
                    `${(particle.y - 50) * 0.5}vh`,
                    '0vh'
                  ],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: particle.id * 0.05
                }}
                className="absolute w-2 h-2 bg-purple-500 rounded-full"
                style={{
                  boxShadow: '0 0 10px rgba(139, 92, 246, 1)'
                }}
              />
            ))}

            {/* Lightning bolts */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`lightning-${i}`}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  rotate: [i * 45, i * 45 + 360]
                }}
                transition={{ 
                  opacity: { duration: 0.2, repeat: Infinity, delay: i * 0.3 },
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                }}
                className="absolute w-1 h-[300px] bg-gradient-to-b from-purple-500 via-red-500 to-transparent"
                style={{
                  transformOrigin: 'center',
                  filter: 'blur(2px)'
                }}
              />
            ))}
          </motion.div>

          {/* Quest notification */}
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ delay: 0.5 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[9992] pointer-events-auto"
          >
            <div className="bg-gradient-to-r from-purple-900 to-red-900 border-4 border-purple-500 rounded-xl p-8 max-w-2xl"
              style={{
                boxShadow: '0 0 60px rgba(139, 92, 246, 0.8), 0 20px 80px rgba(0, 0, 0, 0.9)'
              }}
            >
              <motion.div
                animate={{ 
                  textShadow: [
                    '0 0 20px #8B5CF6',
                    '0 0 40px #8B5CF6',
                    '0 0 20px #8B5CF6'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-center mb-6"
              >
                <h2 className="text-5xl font-black text-purple-300 mb-2">
                  🌀 DIMENSIONAL TEAR DETECTED 🌀
                </h2>
                <p className="text-xl text-red-400 font-bold">
                  A HIDDEN QUEST HAS BEEN REVEALED
                </p>
              </motion.div>

              <div className="bg-black/50 rounded-lg p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <Ghost className="w-8 h-8 text-purple-400" />
                  <h3 className="text-3xl font-black text-white">{questTitle}</h3>
                  <Skull className="w-8 h-8 text-red-400" />
                </div>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {questDescription}
                </p>
              </div>

              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onEnter}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-red-600 text-white px-8 py-4 rounded-lg font-black text-xl border-2 border-purple-400 flex items-center justify-center gap-3"
                  style={{
                    boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)'
                  }}
                >
                  <Zap className="w-6 h-6" />
                  ENTER THE TEAR
                  <Flame className="w-6 h-6" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="px-8 py-4 bg-gray-800 text-gray-300 rounded-lg font-bold text-lg border-2 border-gray-600 hover:bg-gray-700 transition-colors"
                >
                  Maybe Later
                </motion.button>
              </div>

              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-center mt-4 text-sm text-purple-400"
              >
                ⚠️ Hidden quests offer DOUBLE POINTS but are EXTREMELY DIFFICULT ⚠️
              </motion.p>
            </div>
          </motion.div>

          {/* Ambient effects */}
          <motion.div
            animate={{ 
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="fixed inset-0 z-[9989] pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 70%)'
            }}
          />
        </>
      )}
    </AnimatePresence>
  );
}

// Hook for managing dimensional tears
export function useDimensionalTear(scoreThreshold: number = 100) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  const checkForTear = (score: number) => {
    if (score >= scoreThreshold && !hasTriggered) {
      setIsOpen(true);
      setHasTriggered(true);
    }
  };

  const closeTear = () => {
    setIsOpen(false);
  };

  const resetTear = () => {
    setHasTriggered(false);
    setIsOpen(false);
  };

  return {
    isOpen,
    checkForTear,
    closeTear,
    resetTear,
    hasTriggered
  };
}
