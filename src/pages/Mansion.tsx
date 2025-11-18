import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon } from 'lucide-react';
import HauntedMansion from '../components/HauntedMansion';
import RoomSelector from '../components/RoomSelector';
import Leaderboard from '../components/Leaderboard';
import { useAuth } from '../contexts/AuthContext';

export default function Mansion() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="h-screen w-screen relative">
      {/* 3D Canvas */}
      <Canvas className="absolute inset-0">
        <PerspectiveCamera makeDefault position={[0, 5, 10]} />
        <OrbitControls enableZoom={true} maxDistance={20} minDistance={5} />
        
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#8B5CF6" />
        <pointLight position={[-10, 5, -10]} intensity={0.5} color="#F97316" />
        <spotLight position={[0, 15, 0]} intensity={1} color="#10B981" angle={0.3} />
        
        {/* Fog effect */}
        <fog attach="fog" args={['#1F2937', 5, 30]} />
        
        <HauntedMansion selectedRoom={selectedRoom} />
      </Canvas>

      {/* UI Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="p-8 pointer-events-auto flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-haunted-purple text-glow mb-2">
              👻 The Haunted Mansion
            </h1>
            <p className="text-gray-300">Choose a room to begin your training...</p>
          </div>

          {user && (
            <div className="flex items-center gap-4">
              <div className="bg-gray-900 bg-opacity-90 px-4 py-2 rounded-lg backdrop-blur-sm">
                <div className="flex items-center gap-2 text-sm">
                  <UserIcon className="w-4 h-4 text-haunted-green" />
                  <span className="text-white font-semibold">{user.name}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-haunted-orange">Level {user.level}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-haunted-green">{user.score} pts</span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="bg-gray-900 bg-opacity-90 p-2 rounded-lg backdrop-blur-sm hover:bg-gray-800 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>
          )}
        </div>

        <RoomSelector onSelectRoom={setSelectedRoom} selectedRoom={selectedRoom} />

        {/* Leaderboard Toggle */}
        <div className="absolute top-8 right-8 pointer-events-auto">
          <button
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="bg-haunted-purple px-4 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
          >
            {showLeaderboard ? 'Hide' : 'Show'} Leaderboard
          </button>
        </div>

        {/* Leaderboard Panel */}
        {showLeaderboard && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="absolute right-8 top-24 w-96 pointer-events-auto"
          >
            <Leaderboard />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
