import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Skull, AlertTriangle, Bug, Zap, Eye, Ghost } from 'lucide-react';

interface HorrorEffectsProps {
  trigger: 'error' | 'warning' | 'breach' | 'malware' | 'phishing' | null;
  message?: string;
  onComplete?: () => void;
}

export default function HorrorEffects({ trigger, message, onComplete }: HorrorEffectsProps) {
  const [showEffect, setShowEffect] = useState(false);

  useEffect(() => {
    if (trigger) {
      setShowEffect(true);
      const timer = setTimeout(() => {
        setShowEffect(false);
        onComplete?.();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [trigger, onComplete]);

  if (!showEffect || !trigger) return null;

  const effects = {
    error: {
      icon: <Skull className="w-32 h-32" />,
      color: '#dc2626',
      title: '💀 CRITICAL ERROR 💀',
      particles: 20,
      shake: true,
    },
    warning: {
      icon: <AlertTriangle className="w-32 h-32" />,
      color: '#f59e0b',
      title: '⚠️ WARNING ⚠️',
      particles: 15,
      shake: false,
    },
    breach: {
      icon: <Zap className="w-32 h-32" />,
      color: '#dc2626',
      title: '🚨 SECURITY BREACH 🚨',
      particles: 25,
      shake: true,
    },
    malware: {
      icon: <Bug className="w-32 h-32" />,
      color: '#10b981',
      title: '🦠 MALWARE DETECTED 🦠',
      particles: 30,
      shake: true,
    },
    phishing: {
      icon: <Eye className="w-32 h-32" />,
      color: '#8b5cf6',
      title: '🎣 PHISHING TRAP 🎣',
      particles: 20,
      shake: false,
    },
  };

  const effect = effects[trigger];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] pointer-events-none"
      >
        {/* Screen Flash */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ duration: 0.3, times: [0, 0.5, 1] }}
          className="absolute inset-0"
          style={{ backgroundColor: effect.color }}
        />

        {/* Glitch Effect */}
        <motion.div
          animate={{
            x: [0, -10, 10, -5, 5, 0],
            opacity: [0, 1, 0, 1, 0],
          }}
          transition={{ duration: 0.5, repeat: 3 }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-red-900/20 to-transparent"
        />

        {/* Scan Lines */}
        <motion.div
          animate={{ y: ['-100%', '100%'] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
          }}
        />

        {/* Central Horror Entity */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{
              scale: effect.shake ? [1, 1.2, 0.9, 1.1, 1] : [1, 1.1, 1],
              rotate: effect.shake ? [0, -5, 5, -3, 3, 0] : 0,
            }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Glow Effect */}
            <motion.div
              animate={{
                boxShadow: [
                  `0 0 20px ${effect.color}`,
                  `0 0 60px ${effect.color}`,
                  `0 0 20px ${effect.color}`,
                ],
              }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute inset-0 rounded-full blur-3xl"
              style={{ backgroundColor: effect.color, opacity: 0.5 }}
            />

            {/* Icon */}
            <motion.div
              animate={{
                y: effect.shake ? [0, -10, 5, -5, 0] : [0, -5, 0],
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
              style={{ color: effect.color }}
              className="relative z-10"
            >
              {effect.icon}
            </motion.div>
          </motion.div>
        </div>

        {/* Title */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute top-20 left-0 right-0 text-center"
        >
          <motion.h2
            animate={{
              scale: [1, 1.05, 1],
              textShadow: [
                `0 0 10px ${effect.color}`,
                `0 0 30px ${effect.color}`,
                `0 0 10px ${effect.color}`,
              ],
            }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="text-5xl font-black"
            style={{ color: effect.color }}
          >
            {effect.title}
          </motion.h2>
        </motion.div>

        {/* Message */}
        {message && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute bottom-32 left-0 right-0 text-center px-8"
          >
            <motion.p
              animate={{
                opacity: [0.8, 1, 0.8],
              }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-2xl font-bold text-white creepy-text"
            >
              {message}
            </motion.p>
          </motion.div>
        )}

        {/* Particle System */}
        {Array.from({ length: effect.particles }).map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: '50vw',
              y: '50vh',
              scale: 0,
              opacity: 1,
            }}
            animate={{
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100}vh`,
              scale: [0, Math.random() * 2 + 1, 0],
              opacity: [1, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 2 + 1,
              ease: 'easeOut',
            }}
            className="absolute w-2 h-2 rounded-full"
            style={{ backgroundColor: effect.color }}
          />
        ))}

        {/* Digital Corruption Effect */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 0] }}
          transition={{ duration: 1, times: [0, 0.5, 1] }}
          className="absolute top-0 left-0 right-0 h-1"
          style={{ backgroundColor: effect.color }}
        />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 0] }}
          transition={{ duration: 1, times: [0, 0.5, 1], delay: 0.2 }}
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{ backgroundColor: effect.color }}
        />

        {/* Corner Entities */}
        {effect.shake && (
          <>
            <motion.div
              initial={{ x: -100, y: -100, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: [0, 0.6, 0] }}
              transition={{ duration: 1 }}
              className="absolute top-0 left-0 p-8"
            >
              <Ghost className="w-16 h-16" style={{ color: effect.color }} />
            </motion.div>
            <motion.div
              initial={{ x: 100, y: -100, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: [0, 0.6, 0] }}
              transition={{ duration: 1 }}
              className="absolute top-0 right-0 p-8"
            >
              <Ghost className="w-16 h-16" style={{ color: effect.color }} />
            </motion.div>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
