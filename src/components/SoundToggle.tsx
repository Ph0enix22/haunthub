import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useSound } from '../contexts/SoundContext';
import { gameSounds } from '../services/gameSounds';

export default function SoundToggle() {
  const { soundEnabled, toggleSound } = useSound();

  const handleToggle = () => {
    if (soundEnabled) {
      // Play a sound before disabling
      gameSounds.click();
    }
    toggleSound();
    if (!soundEnabled) {
      // Play a sound after enabling
      setTimeout(() => gameSounds.notification(), 100);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      className="fixed bottom-4 left-4 z-50 bg-gray-800 border-2 border-purple-500 rounded-full p-3 hover:bg-gray-700 transition-colors group"
      title={soundEnabled ? 'Disable Sound' : 'Enable Sound'}
    >
      <motion.div
        animate={{ rotate: soundEnabled ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {soundEnabled ? (
          <Volume2 className="w-6 h-6 text-purple-400" />
        ) : (
          <VolumeX className="w-6 h-6 text-gray-500" />
        )}
      </motion.div>

      {/* Tooltip */}
      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap shadow-xl border border-purple-500/30">
        {soundEnabled ? 'Sound On 🔊' : 'Sound Off 🔇'}
      </div>

      {/* Pulse effect when enabled */}
      {soundEnabled && (
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-purple-500"
        />
      )}
    </motion.button>
  );
}
