import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon, Skull, Flame, ZoomIn, ZoomOut, Maximize2, Settings } from 'lucide-react';
import HauntedMansion from '../components/HauntedMansion';
import SecurityOverlay from '../components/SecurityOverlay';
import { useAuth } from '../contexts/AuthContext';
import { useRef, useState } from 'react';
import HelpChatbot from '../components/HelpChatbot';
import SpookyParticles from '../components/SpookyParticles';
import AmbientSounds from '../components/AmbientSounds';
import SettingsPanel from '../components/SettingsPanel';
import { useMusic } from '../hooks/useMusic';

export default function Mansion() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const controlsRef = useRef<any>(null);
  const [showSettings, setShowSettings] = useState(false);
  useMusic('mansion');

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleZoomIn = () => {
    if (controlsRef.current) {
      controlsRef.current.dollyIn(1.2);
      controlsRef.current.update();
    }
  };

  const handleZoomOut = () => {
    if (controlsRef.current) {
      controlsRef.current.dollyOut(1.2);
      controlsRef.current.update();
    }
  };

  const handleResetZoom = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div className="h-screen w-screen relative overflow-hidden">
      {/* Ambient Effects */}
      <SpookyParticles />
      <AmbientSounds type="mansion" />
      
      {/* 3D Parallax Canvas */}
      <Canvas className="absolute inset-0" style={{ zIndex: 0 }}>
        <PerspectiveCamera makeDefault position={[0, 5, 10]} />
        <OrbitControls 
          ref={controlsRef}
          enableZoom={true}
          zoomSpeed={1.2}
          maxDistance={30}
          minDistance={3}
          autoRotate={true}
          autoRotateSpeed={0.5}
          enablePan={false}
          enableRotate={true}
          rotateSpeed={0.5}
        />
        
        {/* Enhanced Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#8B5CF6" />
        <pointLight position={[-10, 5, -10]} intensity={1.0} color="#dc2626" />
        <pointLight position={[5, -5, 5]} intensity={0.8} color="#F97316" />
        <spotLight position={[0, 15, 0]} intensity={2.0} color="#10B981" angle={0.3} penumbra={0.5} />
        <pointLight position={[0, -10, 0]} intensity={0.6} color="#dc2626" />
        
        {/* Atmospheric Effects */}
        <fog attach="fog" args={['#0a0a0a', 8, 30]} />
        
        {/* Floating Particles */}
        <Stars 
          radius={100} 
          depth={50} 
          count={3000} 
          factor={4} 
          saturation={0.5} 
          fade 
          speed={1}
        />
        
        {/* Main Mansion with Float Effect */}
        <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
          <HauntedMansion selectedRoom={null} />
        </Float>
      </Canvas>

      {/* UI Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 10 }}
      >
        {/* Top Bar */}
        <div className="p-8 pointer-events-auto flex justify-between items-center">
          <motion.h1 
            className="text-6xl font-black blood-text creepy-text"
            animate={{ 
              textShadow: [
                '0 0 10px #dc2626, 0 0 20px #dc2626, 3px 3px 0 #000',
                '0 0 20px #dc2626, 0 0 40px #dc2626, 3px 3px 0 #000',
                '0 0 10px #dc2626, 0 0 20px #dc2626, 3px 3px 0 #000'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💀 HAUNTHUB 💀
          </motion.h1>

          {user && (
            <div className="flex items-center gap-4">
              <div className="haunted-card px-5 py-3 rounded-lg shadow-creature">
                <div className="flex items-center gap-3 text-sm relative z-10">
                  <UserIcon className="w-5 h-5 text-haunted-green drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                  <span className="text-white font-bold text-glow text-base">{user.name}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-haunted-orange font-bold creepy-text">Level {user.level}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-haunted-green font-bold creepy-text">{user.score} pts</span>
                </div>
              </div>
              <motion.button
                onClick={() => setShowSettings(true)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="eerie-button p-3 rounded-lg group nightmare-glow"
                title="⚙️ Settings"
              >
                <Settings className="w-6 h-6 text-haunted-purple group-hover:text-haunted-orange transition-colors drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
              </motion.button>
              <motion.button
                onClick={handleLogout}
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                className="eerie-button p-3 rounded-lg group nightmare-glow"
                title="💀 Escape the Mansion"
              >
                <LogOut className="w-6 h-6 text-red-500 group-hover:text-red-400 transition-colors drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
              </motion.button>
            </div>
          )}
        </div>

        {/* Center Action Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-6"
            >
              <Skull className="w-32 h-32 text-red-600 mx-auto" style={{
                filter: 'drop-shadow(0 0 40px rgba(220, 38, 38, 1))'
              }} />
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/rooms')}
              className="px-16 py-8 bg-gradient-to-r from-red-900 to-red-700 rounded-2xl font-black text-4xl text-white border-4 border-red-600 flex items-center gap-4 mx-auto"
              style={{
                boxShadow: '0 0 40px rgba(220, 38, 38, 0.8), 0 10px 50px rgba(0, 0, 0, 0.9)'
              }}
            >
              <Flame className="w-12 h-12" />
              ENTER THE ROOMS
              <Flame className="w-12 h-12" />
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="mt-6 text-xl text-gray-300 font-mono"
            >
              ⚠️ SYSTEM COMPROMISED - INVESTIGATE SECURITY ZONES ⚠️
            </motion.p>
          </motion.div>
        </div>

        {/* Security Overlay */}
        <SecurityOverlay />

        {/* Zoom Controls */}
        <div className="absolute bottom-8 right-8 pointer-events-auto flex flex-col gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleZoomIn}
            className="haunted-card p-4 rounded-lg group"
            title="Zoom In (Scroll Up)"
          >
            <ZoomIn className="w-6 h-6 text-haunted-green drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleResetZoom}
            className="haunted-card p-4 rounded-lg group"
            title="Reset View"
          >
            <Maximize2 className="w-6 h-6 text-haunted-orange drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleZoomOut}
            className="haunted-card p-4 rounded-lg group"
            title="Zoom Out (Scroll Down)"
          >
            <ZoomOut className="w-6 h-6 text-haunted-purple drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
          </motion.button>
        </div>

        {/* Instructions */}
        <div className="absolute bottom-8 left-8 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="haunted-card px-6 py-4 rounded-lg"
          >
            <p className="text-sm text-gray-400 mb-2 font-bold text-haunted-green">🎮 CONTROLS:</p>
            <ul className="text-xs text-gray-500 space-y-1">
              <li>🖱️ <span className="text-haunted-orange">Scroll</span> - Zoom In/Out</li>
              <li>🖱️ <span className="text-haunted-purple">Drag</span> - Rotate View</li>
              <li>🔄 <span className="text-haunted-green">Auto-Rotate</span> - Always On</li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      <HelpChatbot currentRoom="mansion" />
      <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
