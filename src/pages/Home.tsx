import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Skull, Eye, Flame, Shield, Lock, Target, Award, Users, TrendingUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import SpookyParticles from '../components/SpookyParticles';
import AmbientSounds from '../components/AmbientSounds';
import { useMusic } from '../hooks/useMusic';
import { useTheme } from '../contexts/ThemeContext';

export default function Home() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isShaking, setIsShaking] = useState(false);
  useMusic('menu');

  // Mouse tracking for flashlight effect (horror theme only)
  useEffect(() => {
    if (theme === 'horror') {
      const handleMouseMove = (e: MouseEvent) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [theme]);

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

  // Professional Theme Layout
  if (theme === 'professional') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden relative">
        {/* Animated Background Grid */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
            animate={{
              backgroundPosition: ['0px 0px', '50px 50px'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </div>

        {/* Floating Shield Icons */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${5 + i * 12}%`,
                top: `${10 + (i % 3) * 30}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 0.05, 0],
                scale: [0.8, 1.2, 0.8],
                y: [0, -40, 0],
                x: [0, 15, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 12 + i * 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.8,
              }}
            >
              <Shield className="w-24 h-24 text-blue-600" />
            </motion.div>
          ))}
        </div>

        {/* Animated Gradient Orbs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`orb-${i}`}
              className="absolute rounded-full blur-3xl"
              style={{
                width: '400px',
                height: '400px',
                background: i === 0 ? 'radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent)' :
                           i === 1 ? 'radial-gradient(circle, rgba(99, 102, 241, 0.12), transparent)' :
                           'radial-gradient(circle, rgba(6, 182, 212, 0.1), transparent)',
              }}
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 2,
              }}
              initial={{
                left: `${i * 40}%`,
                top: `${i * 30}%`,
              }}
            />
          ))}
        </div>

        {/* Professional Header */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="bg-white/90 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50 shadow-sm"
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6, ease: 'backOut' }}
              className="flex items-center gap-3"
            >
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="relative"
              >
                <Shield className="w-8 h-8 text-blue-600" />
                <motion.div
                  className="absolute inset-0 bg-blue-400 rounded-full blur-xl opacity-30"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </motion.div>
              <motion.span 
                className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0%', '100%', '0%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                HauntHub
              </motion.span>
            </motion.div>
            <motion.button
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6, ease: 'backOut' }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSignIn}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium shadow-lg relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400"
                initial={{ x: '-100%' }}
                whileHover={{ x: '0%' }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10">Sign In</span>
            </motion.button>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="text-center mb-20">
            {/* Animated Shield Logo */}
            <motion.div
              initial={{ scale: 0, opacity: 0, rotateY: -180 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
              className="mb-10 relative"
            >
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotateZ: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="inline-block relative"
              >
                <Shield className="w-28 h-28 text-blue-600 mx-auto drop-shadow-2xl relative z-10" />
                
                {/* Pulsing Rings */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 border-2 border-blue-400 rounded-full"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                    }}
                    animate={{
                      scale: [1, 2.5, 2.5],
                      opacity: [0.6, 0, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 1,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Main Heading with Letter Animation */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="text-6xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight"
            >
              {'Master Cybersecurity'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.03, duration: 0.3 }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
              <br />
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.8, ease: 'backOut' }}
                className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent inline-block"
                style={{
                  backgroundSize: '200% auto',
                }}
              >
                <motion.span
                  animate={{
                    backgroundPosition: ['0%', '100%', '0%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{
                    backgroundImage: 'linear-gradient(90deg, #2563eb, #4f46e5, #06b6d4, #2563eb)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Through Gamification
                </motion.span>
              </motion.span>
            </motion.h1>

            {/* Subtitle with Typewriter Effect */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              Interactive training platform for security professionals. Learn phishing detection, 
              threat analysis, and vulnerability assessment through engaging challenges.
            </motion.p>

            {/* CTA Buttons with Advanced Hover Effects */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="flex gap-5 justify-center flex-wrap"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 20px 50px rgba(59, 130, 246, 0.4)',
                }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEnterMansion}
                className="group px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold text-lg shadow-xl relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400"
                  initial={{ x: '-100%', opacity: 0 }}
                  whileHover={{ x: '100%', opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <Shield className="w-5 h-5" />
                  </motion.div>
                  Start Training
                </span>
              </motion.button>

              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  borderColor: 'rgb(59, 130, 246)',
                  backgroundColor: 'rgba(59, 130, 246, 0.05)',
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/enhanced-features')}
                className="px-10 py-4 bg-white text-blue-600 border-2 border-slate-300 rounded-xl hover:bg-blue-50 transition-all font-semibold text-lg shadow-lg relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <span className="relative z-10">View Features</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Features Grid with 3D Card Effects */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { 
                icon: Target, 
                title: 'Hands-On Training', 
                desc: 'Practice real-world security scenarios with interactive challenges',
                color: 'from-blue-500 to-indigo-500',
                delay: 0.2 
              },
              { 
                icon: Award, 
                title: 'Skill Progression', 
                desc: 'Track your growth with achievements and level up your expertise',
                color: 'from-indigo-500 to-purple-500',
                delay: 0.3 
              },
              { 
                icon: Users, 
                title: 'Leaderboards', 
                desc: 'Compete with security professionals worldwide',
                color: 'from-cyan-500 to-blue-500',
                delay: 0.4 
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60, rotateX: 45 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  delay: 2.1 + feature.delay, 
                  duration: 0.8, 
                  ease: [0.19, 1, 0.22, 1] 
                }}
                whileHover={{
                  y: -12,
                  rotateY: 5,
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
                  transition: { duration: 0.3 },
                }}
                className="bg-white p-8 rounded-2xl shadow-xl transition-all relative overflow-hidden group"
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
              >
                {/* Gradient Overlay on Hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />
                
                {/* Animated Corner Accent */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-transparent rounded-bl-full"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 2.3 + feature.delay, duration: 0.5 }}
                />

                {/* Icon with Rotation */}
                <motion.div
                  whileHover={{ 
                    scale: 1.15, 
                    rotate: [0, -10, 10, 0],
                  }}
                  transition={{ duration: 0.5 }}
                  className="relative z-10 mb-5"
                >
                  <div className="relative inline-block">
                    <feature.icon className="w-14 h-14 text-blue-600" />
                    <motion.div
                      className="absolute inset-0 bg-blue-400 rounded-full blur-xl opacity-0 group-hover:opacity-40"
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </div>
                </motion.div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 relative z-10 leading-relaxed">
                  {feature.desc}
                </p>

                {/* Animated Bottom Border */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${feature.color}`}
                  initial={{ width: '0%' }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            ))}
          </div>

          {/* Stats Section with Advanced Animations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 2.8, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 rounded-3xl p-12 text-white text-center relative overflow-hidden shadow-2xl"
            style={{
              backgroundSize: '200% 100%',
            }}
          >
            {/* Animated Mesh Background */}
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(255,255,255,0.1) 15px, rgba(255,255,255,0.1) 30px)',
                backgroundSize: '200% 200%',
              }}
            />

            {/* Floating Particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: 'easeInOut',
                }}
              />
            ))}

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3, duration: 0.6 }}
              className="text-4xl font-bold mb-10 relative z-10"
            >
              Training Modules
            </motion.h2>

            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {[
                { label: 'Phishing Detection', value: '12+', icon: Shield, delay: 0 },
                { label: 'Network Security', value: '8+', icon: Lock, delay: 0.1 },
                { label: 'Cryptography', value: '10+', icon: Target, delay: 0.2 },
                { label: 'Forensics', value: '6+', icon: Eye, delay: 0.3 },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotateY: -90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{
                    delay: 3.2 + stat.delay,
                    duration: 0.6,
                    type: 'spring',
                    stiffness: 150,
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                  className="relative"
                >
                  {/* Icon */}
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="mb-3"
                  >
                    <stat.icon className="w-10 h-10 mx-auto opacity-80" />
                  </motion.div>

                  {/* Value with Counter Effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3.4 + stat.delay, duration: 0.5 }}
                    className="text-5xl font-black mb-2"
                  >
                    {stat.value}
                  </motion.div>

                  {/* Label */}
                  <div className="text-blue-100 font-medium">{stat.label}</div>

                  {/* Glow Effect */}
                  <motion.div
                    className="absolute inset-0 bg-white rounded-lg blur-xl opacity-0"
                    whileHover={{ opacity: 0.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Bottom Wave Decoration */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </motion.div>
        </div>
      </div>
    );
  }

  // Horror Theme Layout (Original)
  return (
    <div className={`min-h-screen bg-[#0a0a0a] relative overflow-hidden ${isShaking ? 'animate-[screen-shake_0.5s_ease-in-out]' : ''}`}>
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
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Hidden Binary Background */}
      <div className="fixed inset-0 opacity-5 text-[10px] font-mono text-blue-600 overflow-hidden select-none pointer-events-none">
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
          <div className="w-16 h-16 border border-blue-600/20" style={{ transform: 'rotateX(45deg) rotateZ(45deg)' }} />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="text-center max-w-5xl mx-auto">
          {/* Logo */}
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
              <Shield 
                className="w-40 h-40 text-blue-500 drop-shadow-[0_0_30px_rgba(59,130,246,0.6)]" 
                strokeWidth={1.5}
              />
            </motion.div>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="text-8xl md:text-9xl font-black mb-8 text-blue-500 tracking-tighter"
            style={{
              animation: 'breathe-glow 3s ease-in-out infinite',
              fontWeight: 900,
              letterSpacing: '-0.05em',
            }}
          >
            HAUNTHUB
          </motion.h1>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mb-4 font-mono text-xl md:text-2xl text-cyan-400"
          >
            <div className="inline-block overflow-hidden whitespace-nowrap border-r-2 border-blue-500 pr-1" style={{
              animation: 'typewriter 2s steps(40) 1s forwards, blink-caret 0.75s step-end infinite',
              maxWidth: '100%',
            }}>
              &gt; INITIALIZING_SECURITY_TRAINING...
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto font-mono uppercase tracking-wider"
          >
            Master cybersecurity through interactive challenges
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.button
              onClick={handleEnterMansion}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-12 py-6 bg-transparent border-4 border-blue-500 rounded-lg font-black text-2xl text-blue-500 overflow-hidden transition-all duration-300"
            >
              <motion.div
                className="absolute inset-0 bg-blue-500 origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />
              
              <span className="relative z-10 flex items-center justify-center gap-3 group-hover:text-white transition-colors duration-300">
                <Shield className="w-6 h-6" />
                START TRAINING
                <Shield className="w-6 h-6" />
              </span>
            </motion.button>

            <motion.button
              onClick={handleSignIn}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-12 py-6 bg-transparent border-4 border-cyan-500 rounded-lg font-black text-2xl text-cyan-500 overflow-hidden transition-all duration-300"
            >
              <motion.div
                className="absolute inset-0 bg-cyan-500 origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />
              
              <span className="relative z-10 flex items-center justify-center gap-3 group-hover:text-white transition-colors duration-300">
                <Lock className="w-6 h-6" />
                SIGN IN
              </span>
            </motion.button>
          </motion.div>

          {/* Features Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4, duration: 0.8 }}
            className="mt-8"
          >
            <button
              onClick={() => navigate('/enhanced-features')}
              className="text-cyan-400 hover:text-cyan-300 font-mono text-sm uppercase tracking-wider transition-colors duration-300 flex items-center gap-2 mx-auto border border-cyan-500/30 px-6 py-3 rounded hover:border-cyan-400/50 hover:bg-cyan-500/5"
            >
              <TrendingUp className="w-4 h-4" />
              View Enhanced Features Demo
              <TrendingUp className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}