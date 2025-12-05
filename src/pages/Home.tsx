import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Skull, Eye, Flame } from 'lucide-react';
import { useState, useEffect } from 'react';
import SpookyParticles from '../components/SpookyParticles';
import AmbientSounds from '../components/AmbientSounds';
import { useMusic } from '../hooks/useMusic';

export default function Home() {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isShaking, setIsShaking] = useState(false);
  useMusic('menu');

  // Mouse tracking for flashlight effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Screen shake effect
  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handleEnterMansion = () => {
    triggerShake();
    setTimeout(() => navigate('/mansion'), 300);
  };

  const handleSignIn = () => {
    triggerShake();
    setTimeout(() => navigate('/login'), 300);
  };

  return (
    <div className={`min-h-screen bg-[#0a0a0a] relative overflow-hidden crt-scanlines digital-noise ${isShaking ? 'animate-[screen-shake_0.5s_ease-in-out]' : ''}`}>
      {/* Ambient Effects */}
      <SpookyParticles />
      <AmbientSounds type="menu" />
      
      {/* Interactive Flashlight Effect */}
      <div
        className="fixed pointer-events-none z-30 mix-blend-screen"
        style={{
          left: mousePosition.x - 200,
          top: mousePosition.y - 200,
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Hidden Binary/Ghost Text Background */}
      <div className="fixed inset-0 opacity-5 text-[10px] font-mono text-red-600 overflow-hidden select-none pointer-events-none">
        <div className="whitespace-pre-wrap leading-3">
          {Array.from({ length: 100 }).map((_, i) => (
            <div key={i}>
              {Array.from({ length: 200 }).map(() => Math.random() > 0.5 ? '1' : '0').join('')}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Wireframe Shapes */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed pointer-events-none"
          style={{
            left: `${20 + i * 15}%`,
            top: `${10 + i * 20}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 30, 0],
            rotateX: [0, 360],
            rotateY: [0, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        >
          <div className="w-16 h-16 border border-red-600/20" style={{ transform: 'rotateX(45deg) rotateZ(45deg)' }} />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="text-center max-w-5xl mx-auto">
          {/* Glitch Wireframe Skull Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
            className="mb-8 inline-block"
          >
            <motion.div
              animate={{
                rotate: [0, 2, -2, 0],
              }}
              transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
            >
              <Skull 
                className="w-40 h-40 text-red-600 drop-shadow-[0_0_30px_rgba(220,38,38,0.8)]" 
                strokeWidth={1}
                style={{
                  filter: 'drop-shadow(0 0 40px rgba(220, 38, 38, 0.6))',
                }}
              />
            </motion.div>
          </motion.div>

          {/* Main Title with Breathing Glow */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="text-8xl md:text-9xl font-black mb-8 text-red-600 chromatic-aberration tracking-tighter"
            style={{
              animation: 'breathe-glow 3s ease-in-out infinite',
              fontWeight: 900,
              letterSpacing: '-0.05em',
            }}
          >
            HAUNTHUB
          </motion.h1>

          {/* Typewriter Terminal Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mb-4 font-mono text-xl md:text-2xl text-green-500"
          >
            <div className="inline-block overflow-hidden whitespace-nowrap border-r-2 border-red-600 pr-1" style={{
              animation: 'typewriter 2s steps(40) 1s forwards, blink-caret 0.75s step-end infinite',
              maxWidth: '100%',
            }}>
              &gt; INITIALIZING_DOOM_SEQUENCE...
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-500 mb-12 max-w-3xl mx-auto font-mono uppercase tracking-wider"
          >
            Where hackers face their doom. Enter the haunted digital wasteland.
          </motion.p>

          {/* Portal CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            {/* Enter Mansion Button */}
            <motion.button
              onClick={handleEnterMansion}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-12 py-6 bg-transparent border-4 border-red-600 rounded-lg font-black text-2xl text-red-600 overflow-hidden transition-all duration-300"
            >
              {/* Glitch Liquid Fill Effect */}
              <motion.div
                className="absolute inset-0 bg-red-600 origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />
              
              {/* Static Noise Overlay on Hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-20"
                style={{
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
                }}
              />
              
              <span className="relative z-10 flex items-center justify-center gap-3 group-hover:text-white transition-colors duration-300">
                <Flame className="w-6 h-6" />
                ENTER THE MANSION
                <Flame className="w-6 h-6" />
              </span>
            </motion.button>

            {/* Sign In Button */}
            <motion.button
              onClick={handleSignIn}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-12 py-6 bg-transparent border-4 border-purple-600 rounded-lg font-black text-2xl text-purple-600 overflow-hidden transition-all duration-300"
            >
              <motion.div
                className="absolute inset-0 bg-purple-600 origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />
              
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-20"
                style={{
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
                }}
              />
              
              <span className="relative z-10 flex items-center justify-center gap-3 group-hover:text-white transition-colors duration-300">
                <Eye className="w-6 h-6" />
                SIGN IN
              </span>
            </motion.button>
          </motion.div>

          {/* Enhanced Features Demo Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4, duration: 0.8 }}
            className="mt-8"
          >
            <button
              onClick={() => navigate('/enhanced-features')}
              className="text-green-500 hover:text-green-400 font-mono text-sm uppercase tracking-wider transition-colors duration-300 flex items-center gap-2 mx-auto border border-green-500/30 px-6 py-3 rounded hover:border-green-400/50 hover:bg-green-500/5"
            >
              <Skull className="w-4 h-4" />
              View Enhanced Features Demo
              <Skull className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}