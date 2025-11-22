import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Skull, Ghost, Eye, Flame } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden flex items-center justify-center">
      {/* Animated parallax background pattern */}
      <motion.div 
        className="fixed inset-0 opacity-10" 
        style={{ zIndex: 0 }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear'
        }}
      >
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #dc2626 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Floating Skull */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="mb-8 inline-block"
        >
          <Skull className="w-32 h-32 text-red-600" style={{
            filter: 'drop-shadow(0 0 30px rgba(220, 38, 38, 1))'
          }} />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-8xl font-black mb-6 text-red-600"
          style={{
            textShadow: '0 0 20px #dc2626, 0 0 40px #dc2626, 5px 5px 0 #000'
          }}
        >
          HAUNTHUB
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-black text-red-500 mb-4"
        >
          ⚡ WHERE HACKERS FACE THEIR DOOM ⚡
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
        >
          Enter the realm of blood and thunder. Face cybersecurity nightmares in a haunted digital wasteland.
          Only the brave survive. Only the skilled escape.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/mansion')}
            className="px-12 py-6 bg-gradient-to-r from-red-900 to-red-700 rounded-xl font-black text-2xl text-white border-4 border-red-600 flex items-center justify-center gap-3"
          >
            <Flame className="w-8 h-8" />
            ENTER THE MANSION
            <Flame className="w-8 h-8" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login')}
            className="px-12 py-6 bg-gradient-to-r from-purple-900 to-purple-700 rounded-xl font-black text-2xl text-white border-4 border-purple-600 flex items-center justify-center gap-3"
          >
            <Eye className="w-8 h-8" />
            SIGN IN
          </motion.button>
        </motion.div>
      </div>

      {/* Floating Horror Elements */}
      <motion.div
        className="fixed top-20 left-10"
        style={{ zIndex: 5 }}
        animate={{
          y: [0, -30, 0],
          x: [0, 15, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Ghost className="w-20 h-20 text-red-600 opacity-30" style={{
          filter: 'drop-shadow(0 0 20px rgba(220, 38, 38, 0.8))'
        }} />
      </motion.div>

      <motion.div
        className="fixed bottom-20 right-10"
        style={{ zIndex: 5 }}
        animate={{
          y: [0, -25, 0],
          x: [0, -15, 0],
          rotate: [0, -10, 10, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
      >
        <Skull className="w-16 h-16 text-purple-600 opacity-30" style={{
          filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.8))'
        }} />
      </motion.div>
    </div>
  );
}
