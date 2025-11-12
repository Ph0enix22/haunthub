import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useState } from 'react';
import HauntedMansion from '../components/HauntedMansion';
import RoomSelector from '../components/RoomSelector';

export default function Mansion() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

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
        <div className="p-8 pointer-events-auto">
          <h1 className="text-4xl font-bold text-haunted-purple text-glow mb-2">
            👻 The Haunted Mansion
          </h1>
          <p className="text-gray-300">Choose a room to begin your training...</p>
        </div>

        <RoomSelector onSelectRoom={setSelectedRoom} selectedRoom={selectedRoom} />
      </motion.div>
    </div>
  );
}
