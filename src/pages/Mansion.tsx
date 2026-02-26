import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon, Shield, Lock, Grid, Settings, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useMusic } from '../hooks/useMusic';
import SecurityOverlay from '../components/SecurityOverlay';
import HelpChatbot from '../components/HelpChatbot';
import SettingsPanel from '../components/SettingsPanel';
import CyberSecurityVisualization from '../components/CyberSecurityVisualization';

export default function Mansion() {
  const { user, logout } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [showSettings, setShowSettings] = useState(false);
  useMusic('mansion');

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // Professional Theme Layout
  if (theme === 'professional') {
    const rooms = [
      {
        title: 'Phishing Detection',
        desc: 'Master the art of identifying malicious emails and social engineering attacks',
        details: 'Learn to spot suspicious links, analyze email headers, and recognize common phishing tactics',
        difficulty: 'Beginner',
        duration: '15-20 min',
        challenges: 12,
        status: 'secure',
        category: 'Social Engineering',
        color: 'emerald',
        icon: '🎣'
      },
      {
        title: 'Network Security',
        desc: 'Analyze network traffic patterns and identify potential security threats',
        details: 'Practice packet analysis, firewall configuration, and intrusion detection techniques',
        difficulty: 'Intermediate',
        duration: '20-25 min',
        challenges: 10,
        status: 'active',
        category: 'Infrastructure',
        color: 'blue',
        icon: '🌐'
      },
      {
        title: 'Password Security',
        desc: 'Understand password vulnerabilities and best practices for secure authentication',
        details: 'Explore password cracking techniques, hash functions, and multi-factor authentication',
        difficulty: 'Beginner',
        duration: '10-15 min',
        challenges: 8,
        status: 'secure',
        category: 'Authentication',
        color: 'violet',
        icon: '🔐'
      },
      {
        title: 'Cryptography',
        desc: 'Learn encryption methods and cryptographic protocols used in modern security',
        details: 'Study symmetric and asymmetric encryption, digital signatures, and key management',
        difficulty: 'Advanced',
        duration: '25-30 min',
        challenges: 15,
        status: 'active',
        category: 'Data Protection',
        color: 'cyan',
        icon: '🔒'
      },
      {
        title: 'Malware Analysis',
        desc: 'Detect, analyze, and understand various types of malicious software',
        details: 'Practice static and dynamic analysis, reverse engineering, and threat classification',
        difficulty: 'Advanced',
        duration: '30-35 min',
        challenges: 14,
        status: 'threat',
        category: 'Threat Analysis',
        color: 'rose',
        icon: '🦠'
      },
      {
        title: 'Web Security',
        desc: 'Identify and exploit common web application vulnerabilities',
        details: 'Learn about SQL injection, XSS, CSRF, and other OWASP Top 10 vulnerabilities',
        difficulty: 'Intermediate',
        duration: '20-25 min',
        challenges: 11,
        status: 'secure',
        category: 'Application Security',
        color: 'amber',
        icon: '🌍'
      },
    ];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
        {/* Subtle Grid Background */}
        <div className="fixed inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        {/* Professional Header */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-slate-900/80 backdrop-blur-md border-b border-lime-500/10 sticky top-0 z-50"
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <Shield className="w-7 h-7 text-lime-400" />
              </motion.div>
              <span className="text-xl font-bold text-white">HauntHub</span>
            </div>
            <div className="flex items-center gap-4">
              {user && (
                <>
                  <div className="bg-slate-800/50 px-4 py-2 rounded-lg border border-lime-500/20">
                    <div className="flex items-center gap-3 text-sm">
                      <UserIcon className="w-4 h-4 text-lime-400" />
                      <span className="font-medium text-slate-200">{user.name}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-cyan-400 font-medium">Lvl {user.level}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-lime-400 font-medium">{user.score}</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowSettings(true)}
                    className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors border border-transparent hover:border-lime-500/20"
                    title="Settings"
                  >
                    <Settings className="w-5 h-5 text-slate-400 hover:text-lime-400 transition-colors" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="p-2 hover:bg-red-900/20 rounded-lg transition-colors border border-transparent hover:border-red-500/20"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5 text-slate-400 hover:text-red-400 transition-colors" />
                  </motion.button>
                </>
              )}
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-lime-500/10 text-lime-400 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-lime-500/20"
            >
              <Shield className="w-4 h-4" />
              Secure Training Environment
            </motion.div>
            <h1 className="text-5xl font-bold text-white mb-4">Security Training Rooms</h1>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto">
              Hands-on cybersecurity challenges designed to build real-world skills
            </p>
          </motion.div>

          {/* Stats Bar - Scroll Triggered */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-indigo-900/50 via-purple-900/50 to-indigo-900/50 rounded-xl p-8 mb-16 border border-lime-500/10"
          >
            <div className="grid md:grid-cols-4 gap-6 text-center">
              {[
                { label: 'Total Challenges', value: '70+', icon: Grid, color: 'lime' },
                { label: 'Skill Levels', value: '3', icon: Shield, color: 'cyan' },
                { label: 'Training Hours', value: '12+', icon: Lock, color: 'lime' },
                { label: 'Success Rate', value: '94%', icon: ArrowRight, color: 'cyan' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="group"
                >
                  <stat.icon className={`w-7 h-7 mx-auto mb-2 ${
                    stat.color === 'lime' ? 'text-lime-400' : 'text-cyan-400'
                  }`} />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Training Rooms Grid - Scroll Triggered */}
          <div className="grid lg:grid-cols-2 gap-6 mb-16">
            {rooms.map((room, i) => {
              const colorClasses = {
                emerald: {
                  border: 'border-emerald-500/30 hover:border-emerald-400/50',
                  bg: 'bg-emerald-500/10',
                  text: 'text-emerald-400',
                  glow: 'from-emerald-500/5 to-emerald-500/0'
                },
                blue: {
                  border: 'border-blue-500/30 hover:border-blue-400/50',
                  bg: 'bg-blue-500/10',
                  text: 'text-blue-400',
                  glow: 'from-blue-500/5 to-blue-500/0'
                },
                violet: {
                  border: 'border-violet-500/30 hover:border-violet-400/50',
                  bg: 'bg-violet-500/10',
                  text: 'text-violet-400',
                  glow: 'from-violet-500/5 to-violet-500/0'
                },
                cyan: {
                  border: 'border-cyan-500/30 hover:border-cyan-400/50',
                  bg: 'bg-cyan-500/10',
                  text: 'text-cyan-400',
                  glow: 'from-cyan-500/5 to-cyan-500/0'
                },
                rose: {
                  border: 'border-rose-500/30 hover:border-rose-400/50',
                  bg: 'bg-rose-500/10',
                  text: 'text-rose-400',
                  glow: 'from-rose-500/5 to-rose-500/0'
                },
                amber: {
                  border: 'border-amber-500/30 hover:border-amber-400/50',
                  bg: 'bg-amber-500/10',
                  text: 'text-amber-400',
                  glow: 'from-amber-500/5 to-amber-500/0'
                }
              };

              const colors = colorClasses[room.color as keyof typeof colorClasses];

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  onClick={() => navigate('/rooms')}
                  className={`bg-slate-800/40 backdrop-blur-sm rounded-xl border ${colors.border} transition-all cursor-pointer overflow-hidden group relative`}
                >
                  {/* Gradient Glow on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${colors.glow} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />

                  <div className="p-6 relative z-10">
                    {/* Header with Icon and Category */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="text-4xl">{room.icon}</div>
                        <div className="flex-1">
                          <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${colors.bg} ${colors.text} border border-current/20`}>
                            {room.category}
                          </div>
                          <h3 className={`text-xl font-bold text-white mb-2 group-hover:${colors.text} transition-colors`}>
                            {room.title}
                          </h3>
                        </div>
                      </div>
                      
                      {/* Status Indicator */}
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                        room.status === 'secure' ? 'bg-lime-500/10 text-lime-400 border border-lime-500/20' :
                        room.status === 'active' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' :
                        'bg-red-500/10 text-red-400 border border-red-500/20'
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          room.status === 'secure' ? 'bg-lime-400' :
                          room.status === 'active' ? 'bg-cyan-400' : 'bg-red-400'
                        }`} />
                        {room.status === 'secure' ? 'Secure' : room.status === 'active' ? 'Active' : 'Threat'}
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm mb-3">{room.desc}</p>
                    <p className="text-slate-500 text-xs mb-4">{room.details}</p>

                    {/* Stats Row */}
                    <div className="flex flex-wrap gap-3 mb-4 pb-4 border-b border-slate-700/50">
                      <div className="flex items-center gap-2 text-xs">
                        <div className={`w-2 h-2 rounded-full ${
                          room.difficulty === 'Beginner' ? 'bg-lime-400' :
                          room.difficulty === 'Intermediate' ? 'bg-cyan-400' : 'bg-rose-400'
                        }`} />
                        <span className="text-slate-400">{room.difficulty}</span>
                      </div>
                      <div className="text-slate-600">•</div>
                      <div className="text-xs text-slate-400">⏱️ {room.duration}</div>
                      <div className="text-slate-600">•</div>
                      <div className="text-xs text-slate-400">🎯 {room.challenges} Challenges</div>
                    </div>

                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-xs text-slate-500 mb-2">
                        <span>Progress</span>
                        <span className={colors.text}>{Math.floor(Math.random() * 100)}%</span>
                      </div>
                      <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.floor(Math.random() * 100)}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: 'easeOut' }}
                          className={`h-full bg-gradient-to-r ${
                            room.color === 'emerald' ? 'from-emerald-500 to-lime-500' :
                            room.color === 'blue' ? 'from-blue-500 to-cyan-500' :
                            room.color === 'violet' ? 'from-violet-500 to-purple-500' :
                            room.color === 'cyan' ? 'from-cyan-500 to-teal-500' :
                            room.color === 'rose' ? 'from-rose-500 to-pink-500' :
                            'from-amber-500 to-yellow-500'
                          } rounded-full`}
                        />
                      </div>
                    </div>

                    {/* Arrow Indicator */}
                    <motion.div
                      className="absolute top-6 right-6"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className={`w-5 h-5 text-slate-500 group-hover:${colors.text} transition-colors`} />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CTA Section - Scroll Triggered */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center bg-slate-800/40 backdrop-blur-sm rounded-xl p-12 border border-lime-500/10"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Training?</h2>
            <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
              Choose any room to begin your cybersecurity journey. Track progress and compete on the leaderboard.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/rooms')}
              className="px-8 py-4 bg-gradient-to-r from-lime-500 to-cyan-500 text-slate-900 rounded-lg font-semibold text-lg shadow-lg hover:shadow-lime-500/20 transition-all inline-flex items-center gap-2"
            >
              Explore All Rooms
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>

        <HelpChatbot currentRoom="mansion" />
        <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} />
      </div>
    );
  }

  // Horror Theme Layout (Clean Cybersecurity Visualization)
  return (
    <div className="h-screen w-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      {/* Cybersecurity Visualization */}
      <div className="absolute inset-0" style={{ zIndex: 0 }}>
        <CyberSecurityVisualization />
      </div>

      {/* Clean UI Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 10 }}
      >
        {/* Top Bar - Clean Design */}
        <div className="p-8 pointer-events-auto flex justify-between items-center">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-lime-400 via-cyan-400 to-lime-500"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(16, 185, 129, 0.5))',
            }}
          >
            🛡️ HAUNTHUB
          </motion.h1>

          {user && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <div className="bg-slate-800/90 backdrop-blur-md px-5 py-3 rounded-xl border border-lime-500/30 shadow-lg">
                <div className="flex items-center gap-3 text-sm">
                  <UserIcon className="w-5 h-5 text-lime-400" />
                  <span className="text-white font-bold">{user.name}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-cyan-400 font-bold">Level {user.level}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-lime-400 font-bold">{user.score} pts</span>
                </div>
              </div>
              <motion.button
                onClick={() => setShowSettings(true)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="bg-slate-800/90 backdrop-blur-md p-3 rounded-xl border border-lime-500/30 hover:border-lime-400/50 transition-all"
                title="Settings"
              >
                <Settings className="w-6 h-6 text-lime-400" />
              </motion.button>
              <motion.button
                onClick={handleLogout}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-slate-800/90 backdrop-blur-md p-3 rounded-xl border border-red-500/30 hover:border-red-400/50 transition-all"
                title="Logout"
              >
                <LogOut className="w-6 h-6 text-red-400" />
              </motion.button>
            </motion.div>
          )}
        </div>

        {/* Center Action Button - Clean Design */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotateY: [0, 360],
              }}
              transition={{ 
                y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                rotateY: { duration: 20, repeat: Infinity, ease: 'linear' }
              }}
              className="mb-8"
            >
              <Shield className="w-32 h-32 text-blue-400 mx-auto" style={{
                filter: 'drop-shadow(0 0 30px rgba(59, 130, 246, 0.8))'
              }} />
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(59, 130, 246, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/rooms')}
              className="px-16 py-8 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 rounded-2xl font-black text-4xl text-white border-2 border-blue-400/50 flex items-center gap-4 mx-auto backdrop-blur-sm relative overflow-hidden group"
              style={{
                boxShadow: '0 0 40px rgba(59, 130, 246, 0.5), 0 10px 50px rgba(0, 0, 0, 0.5)'
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-30 transition-opacity"
              />
              <Shield className="w-12 h-12 relative z-10" />
              <span className="relative z-10">ENTER THE ROOMS</span>
              <Shield className="w-12 h-12 relative z-10" />
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="mt-6 text-xl text-cyan-300 font-mono"
            >
              🔒 SECURE TRAINING ENVIRONMENT ACTIVE
            </motion.p>
          </motion.div>
        </div>

        {/* Security Overlay */}
        <SecurityOverlay />

        {/* Clean Instructions */}
        <div className="absolute bottom-8 left-8 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-slate-800/90 backdrop-blur-md px-6 py-4 rounded-xl border border-lime-500/20"
          >
            <p className="text-sm text-lime-400 mb-2 font-bold">🌐 LIVE NETWORK STATUS:</p>
            <ul className="text-xs text-slate-300 space-y-1">
              <li>🟢 <span className="text-lime-400">Global Nodes</span> - Active</li>
              <li>🔵 <span className="text-cyan-400">Data Streams</span> - Flowing</li>
              <li>🛡️ <span className="text-lime-400">Threat Defense</span> - Enabled</li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      <HelpChatbot currentRoom="mansion" />
      <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
