import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Ghost, Shield, Skull } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-haunted-dark to-black relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          backgroundImage: 'radial-gradient(circle, #8B5CF6 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="inline-block mb-8"
        >
          <Ghost className="w-24 h-24 text-haunted-green" />
        </motion.div>

        <h1 className="text-7xl font-bold mb-4 text-glow text-haunted-purple">
          👻 HauntHub
        </h1>
        
        <p className="text-2xl mb-8 text-haunted-orange">
          Where Hackers Get Haunted
        </p>

        <p className="text-lg mb-12 text-gray-300 max-w-2xl mx-auto px-4">
          Enter the haunted mansion and face your cybersecurity fears. 
          Learn to detect phishing, analyze threats, and become a master ghost hunter.
        </p>

        <div className="flex gap-6 justify-center flex-wrap px-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/mansion')}
            className="px-8 py-4 bg-haunted-purple text-white rounded-lg font-semibold text-lg box-glow hover:bg-opacity-90 transition-all"
          >
            <Shield className="inline-block mr-2" />
            Enter the Mansion
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login')}
            className="px-8 py-4 bg-haunted-orange text-white rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all"
          >
            <Skull className="inline-block mr-2" />
            Sign In
          </motion.button>
        </div>
      </motion.div>

      {/* Floating ghosts */}
      <motion.div
        className="absolute top-20 left-20 text-haunted-green opacity-30"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Ghost className="w-16 h-16" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-20 text-haunted-purple opacity-30"
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Ghost className="w-12 h-12" />
      </motion.div>
    </div>
  );
}
