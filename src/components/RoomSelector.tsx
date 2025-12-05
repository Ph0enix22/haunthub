import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Network, Lock, Bug, Key, Swords, Users, Terminal, Globe, Zap, Wifi } from 'lucide-react';

interface Room {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  color: string;
  path: string;
  difficulty: 'novice' | 'apprentice' | 'expert' | 'master';
  skulls: number;
  estimatedTime: string;
}

const roomsByDifficulty = {
  novice: [
    {
      id: 'terminal',
      name: 'Terminal Simulator',
      icon: <Terminal className="w-6 h-6" />,
      description: '41 Linux commands • Foundation',
      color: 'haunted-green',
      path: '/room/terminal',
      difficulty: 'novice' as const,
      skulls: 1,
      estimatedTime: '5-10 min',
    },
    {
      id: 'phishing',
      name: 'Phishing Crypt',
      icon: <Mail className="w-6 h-6" />,
      description: 'Email threats • Pattern recognition',
      color: 'haunted-green',
      path: '/room/phishing',
      difficulty: 'novice' as const,
      skulls: 2,
      estimatedTime: '5-10 min',
    },
    {
      id: 'password',
      name: 'Password Vault',
      icon: <Lock className="w-6 h-6" />,
      description: 'Strength analysis • Best practices',
      color: 'haunted-green',
      path: '/room/password',
      difficulty: 'novice' as const,
      skulls: 2,
      estimatedTime: '5-10 min',
    },
  ],
  apprentice: [
    {
      id: 'network',
      name: 'Network Chamber',
      icon: <Network className="w-6 h-6" />,
      description: 'Traffic analysis • Anomaly detection',
      color: 'yellow-500',
      path: '/room/network',
      difficulty: 'apprentice' as const,
      skulls: 3,
      estimatedTime: '10-20 min',
    },
    {
      id: 'malware',
      name: 'Malware Laboratory',
      icon: <Bug className="w-6 h-6" />,
      description: 'Behavior analysis • Threat classification',
      color: 'yellow-500',
      path: '/room/malware',
      difficulty: 'apprentice' as const,
      skulls: 3,
      estimatedTime: '10-20 min',
    },
    {
      id: 'socialeng',
      name: 'Social Engineering Lab',
      icon: <Users className="w-6 h-6" />,
      description: 'Manipulation tactics • Psychology',
      color: 'yellow-500',
      path: '/room/socialeng',
      difficulty: 'apprentice' as const,
      skulls: 3,
      estimatedTime: '10-20 min',
    },
    {
      id: 'wireless',
      name: 'Wireless Security Hunt',
      icon: <Wifi className="w-6 h-6" />,
      description: 'WiFi protocols • Rogue AP detection',
      color: 'yellow-500',
      path: '/room/wireless',
      difficulty: 'apprentice' as const,
      skulls: 3,
      estimatedTime: '10-20 min',
    },
  ],
  expert: [
    {
      id: 'websec',
      name: 'Web Security Quest',
      icon: <Globe className="w-6 h-6" />,
      description: '50 quests • OWASP Top 10',
      color: 'haunted-orange',
      path: '/room/websec',
      difficulty: 'expert' as const,
      skulls: 4,
      estimatedTime: '20-30 min',
    },
    {
      id: 'crypto',
      name: 'Cryptography Chamber',
      icon: <Key className="w-6 h-6" />,
      description: 'Ciphers • Modern encryption',
      color: 'haunted-orange',
      path: '/room/crypto',
      difficulty: 'expert' as const,
      skulls: 4,
      estimatedTime: '20-30 min',
    },
    {
      id: 'apisec',
      name: 'API Security Dungeon',
      icon: <Zap className="w-6 h-6" />,
      description: '30 levels • JWT • OAuth',
      color: 'haunted-orange',
      path: '/room/apisec',
      difficulty: 'expert' as const,
      skulls: 4,
      estimatedTime: '20-30 min',
    },
    {
      id: 'forensics',
      name: 'Forensics Lab',
      icon: <Terminal className="w-6 h-6" />,
      description: 'Digital investigation • Evidence analysis',
      color: 'haunted-orange',
      path: '/room/forensics',
      difficulty: 'expert' as const,
      skulls: 4,
      estimatedTime: '20-30 min',
    },
  ],
  master: [
    {
      id: 'redteam',
      name: 'Red Team Operations',
      icon: <Swords className="w-6 h-6" />,
      description: 'Penetration testing • Exploitation',
      color: 'haunted-purple',
      path: '/room/redteam',
      difficulty: 'master' as const,
      skulls: 5,
      estimatedTime: '30-60 min',
    },
  ],
};

interface RoomSelectorProps {
  onSelectRoom: (roomId: string) => void;
  selectedRoom: string | null;
  standalone?: boolean;
}

export default function RoomSelector({ onSelectRoom, selectedRoom, standalone = false }: RoomSelectorProps) {
  const navigate = useNavigate();

  const handleRoomClick = (room: Room) => {
    onSelectRoom(room.id);
    if (room.path !== '#') {
      setTimeout(() => navigate(room.path), 500);
    }
  };

  const difficultyLabels = {
    novice: { 
      label: '💀 TIER 1: NOVICE NIGHTMARES', 
      color: 'text-haunted-green screaming-text',
      subtitle: 'Foundation • Perfect for beginners • 5-10 min'
    },
    apprentice: { 
      label: '🔥 TIER 2: APPRENTICE HORRORS', 
      color: 'text-yellow-500 screaming-text',
      subtitle: 'Technical skills • Intermediate level • 10-20 min'
    },
    expert: { 
      label: '⚡ TIER 3: EXPERT TERRORS', 
      color: 'text-haunted-orange screaming-text',
      subtitle: 'Advanced concepts • Complex challenges • 20-30 min'
    },
    master: { 
      label: '☠️ TIER 4: MASTER NIGHTMARES', 
      color: 'text-haunted-purple screaming-text',
      subtitle: 'Elite challenges • Ultimate test • 30-60 min'
    },
  };

  return (
    <div className={standalone ? "w-full" : "absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto max-w-7xl"}>
      <div className="haunted-card p-8 rounded-xl shadow-creature relative overflow-hidden">
        <div className="fog-effect opacity-40" />
        <motion.div 
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"
          animate={{ 
            opacity: [0.3, 1, 0.3],
            scaleX: [0.8, 1, 0.8]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        <div className="flex flex-col gap-8 relative z-10">
          {Object.entries(roomsByDifficulty).map(([difficulty, rooms]) => (
            <div key={difficulty}>
              <div className="mb-4">
                <motion.div 
                  className={`text-base font-black ${difficultyLabels[difficulty as keyof typeof difficultyLabels].color}`}
                  animate={{ 
                    scale: [1, 1.02, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {difficultyLabels[difficulty as keyof typeof difficultyLabels].label}
                </motion.div>
                <div className="text-xs text-gray-400 mt-1 font-semibold">
                  {difficultyLabels[difficulty as keyof typeof difficultyLabels].subtitle}
                </div>
              </div>
              <div className="blood-drip mb-4" />
              
              <div className="flex gap-4">
                {rooms.map((room) => (
                  <motion.button
                    key={room.id}
                    whileHover={{ 
                      scale: 1.08, 
                      y: -8,
                      rotateY: 5,
                      rotateX: 5
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleRoomClick(room)}
                    disabled={room.path === '#'}
                    className={`
                      haunted-card ghost-hover flex flex-col items-center gap-3 p-4 rounded-xl transition-all min-w-[150px] relative overflow-hidden
                      ${selectedRoom === room.id 
                        ? 'nightmare-glow border-2' 
                        : 'haunted-glow'
                      }
                      ${room.path === '#' ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    <div className="fog-effect opacity-0 group-hover:opacity-60 transition-opacity" />
                    <motion.div 
                      className={`text-${room.color} relative z-10`}
                      animate={selectedRoom === room.id ? { 
                        rotate: [0, -5, 5, 0],
                        scale: [1, 1.1, 1]
                      } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {room.icon}
                    </motion.div>
                    
                    {/* Skull Difficulty Indicator */}
                    <div className="flex gap-0.5 justify-center mb-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span 
                          key={i} 
                          className={`text-xs ${i < room.skulls ? 'text-red-500' : 'text-gray-700'}`}
                        >
                          💀
                        </span>
                      ))}
                    </div>
                    
                    <div className="text-sm font-bold text-center creepy-text relative z-10">{room.name}</div>
                    <div className="text-xs text-gray-400 text-center relative z-10 mb-1">{room.description}</div>
                    
                    {/* Time Estimate */}
                    <div className="text-xs text-haunted-green font-semibold relative z-10">
                      ⏱️ {room.estimatedTime}
                    </div>
                    
                    {selectedRoom === room.id && (
                      <motion.div
                        className="absolute inset-0 border-2 border-red-600 rounded-xl"
                        animate={{ 
                          opacity: [0.3, 1, 0.3],
                          scale: [0.95, 1, 0.95]
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
