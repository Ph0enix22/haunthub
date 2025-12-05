import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Zap, Star } from 'lucide-react';

interface ComboMultiplierProps {
  combo: number;
  show: boolean;
}

export default function ComboMultiplier({ combo, show }: ComboMultiplierProps) {
  if (!show || combo < 2) return null;

  const getMultiplierColor = () => {
    if (combo >= 10) return 'text-red-500';
    if (combo >= 5) return 'text-haunted-purple';
    if (combo >= 3) return 'text-haunted-orange';
    return 'text-haunted-green';
  };

  const getMultiplierIcon = () => {
    if (combo >= 10) return <Zap className="w-8 h-8" />;
    if (combo >= 5) return <Star className="w-8 h-8" />;
    return <Flame className="w-8 h-8" />;
  };

  const getMultiplierText = () => {
    if (combo >= 10) return 'LEGENDARY!';
    if (combo >= 5) return 'ON FIRE!';
    if (combo >= 3) return 'STREAK!';
    return 'COMBO!';
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0, rotate: 180 }}
        className="fixed top-1/4 right-8 z-50"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatDelay: 0.5,
          }}
          className={`${getMultiplierColor()} flex flex-col items-center gap-2 bg-gray-900 bg-opacity-90 p-6 rounded-lg border-2 border-current`}
        >
          {getMultiplierIcon()}
          <div className="text-4xl font-black">{combo}x</div>
          <div className="text-sm font-bold">{getMultiplierText()}</div>
        </motion.div>

        {/* Particle effects */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
            animate={{
              opacity: 0,
              scale: 1,
              x: Math.cos((i * 2 * Math.PI) / 5) * 50,
              y: Math.sin((i * 2 * Math.PI) / 5) * 50,
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.1,
            }}
            className={`absolute top-1/2 left-1/2 w-2 h-2 ${getMultiplierColor()} rounded-full`}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
