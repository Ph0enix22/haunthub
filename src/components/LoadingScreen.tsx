import { motion } from 'framer-motion';
import { Ghost } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="inline-block mb-4"
        >
          <Ghost className="w-24 h-24 text-haunted-green" />
        </motion.div>
        <h2 className="text-2xl font-bold text-haunted-purple mb-2">
          Loading...
        </h2>
        <p className="text-gray-400">Summoning the spirits...</p>
      </motion.div>
    </div>
  );
}
