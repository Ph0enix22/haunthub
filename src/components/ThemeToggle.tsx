import { motion } from 'framer-motion';
import { Palette, Skull } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  // Only show theme toggle when user is logged in
  if (!user) {
    return null;
  }

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="fixed bottom-4 right-4 z-50 bg-gray-800 border-2 border-blue-500 rounded-full p-3 hover:bg-gray-700 transition-colors group"
      title={`Switch to ${theme === 'horror' ? 'Professional' : 'Horror'} Theme`}
    >
      <motion.div
        animate={{ rotate: theme === 'horror' ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {theme === 'horror' ? (
          <Palette className="w-6 h-6 text-blue-400" />
        ) : (
          <Skull className="w-6 h-6 text-purple-400" />
        )}
      </motion.div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap shadow-xl border border-blue-500/30">
        {theme === 'horror' ? '🎃 Horror Mode' : '💼 Professional Mode'}
      </div>

      {/* Pulse effect */}
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5]
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 rounded-full bg-blue-500"
        style={{ opacity: 0.3 }}
      />
    </motion.button>
  );
}
