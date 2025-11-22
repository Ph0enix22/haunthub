import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import RoomSelector from '../components/RoomSelector';
import Leaderboard from '../components/Leaderboard';

export default function Rooms() {
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 opacity-10" style={{ zIndex: 0 }}>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #8B5CF6 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Header */}
      <div className="relative z-10 p-8">
        <div className="flex justify-between items-center mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/mansion')}
            className="flex items-center gap-2 px-6 py-3 eerie-button rounded-xl font-bold text-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Mansion
          </motion.button>

          <motion.h1 
            className="text-5xl font-black text-center"
            style={{
              color: '#8B5CF6',
              textShadow: '0 0 20px #8B5CF6, 0 0 40px #8B5CF6, 3px 3px 0 #000'
            }}
          >
            💀 CHOOSE YOUR NIGHTMARE 💀
          </motion.h1>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="px-6 py-3 eerie-button rounded-xl font-bold text-lg"
          >
            {showLeaderboard ? '🦇 Hide' : '👑 Show'} Leaderboard
          </motion.button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Room Selector - Takes 2 columns */}
          <div className="lg:col-span-2">
            <RoomSelector onSelectRoom={setSelectedRoom} selectedRoom={selectedRoom} standalone={true} />
          </div>

          {/* Leaderboard - Takes 1 column */}
          {showLeaderboard && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="lg:col-span-1"
            >
              <Leaderboard />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
