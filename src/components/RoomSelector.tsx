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
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const roomsByDifficulty = {
  beginner: [
    {
      id: 'terminal',
      name: 'Terminal Simulator',
      icon: <Terminal className="w-6 h-6" />,
      description: 'Master Linux commands',
      color: 'haunted-green',
      path: '/room/terminal',
      difficulty: 'beginner' as const,
    },
    {
      id: 'phishing',
      name: 'Phishing Crypt',
      icon: <Mail className="w-6 h-6" />,
      description: 'Detect haunted emails',
      color: 'haunted-green',
      path: '/room/phishing',
      difficulty: 'beginner' as const,
    },
    {
      id: 'password',
      name: 'Password Vault',
      icon: <Lock className="w-6 h-6" />,
      description: 'Test your defenses',
      color: 'haunted-green',
      path: '/room/password',
      difficulty: 'beginner' as const,
    },
  ],
  intermediate: [
    {
      id: 'network',
      name: 'Network Chamber',
      icon: <Network className="w-6 h-6" />,
      description: 'Track ghost footprints',
      color: 'haunted-orange',
      path: '/room/network',
      difficulty: 'intermediate' as const,
    },
    {
      id: 'websec',
      name: 'Web Security Quest',
      icon: <Globe className="w-6 h-6" />,
      description: 'Epic web security quests',
      color: 'haunted-orange',
      path: '/room/websec',
      difficulty: 'intermediate' as const,
    },
    {
      id: 'malware',
      name: 'Malware Laboratory',
      icon: <Bug className="w-6 h-6" />,
      description: 'Analyze cursed files',
      color: 'haunted-orange',
      path: '/room/malware',
      difficulty: 'intermediate' as const,
    },
    {
      id: 'socialeng',
      name: 'Social Engineering Lab',
      icon: <Users className="w-6 h-6" />,
      description: 'Detect manipulation',
      color: 'haunted-orange',
      path: '/room/socialeng',
      difficulty: 'intermediate' as const,
    },
    {
      id: 'wireless',
      name: 'Wireless Security Hunt',
      icon: <Wifi className="w-6 h-6" />,
      description: 'Hunt rogue networks',
      color: 'haunted-orange',
      path: '/room/wireless',
      difficulty: 'intermediate' as const,
    },
  ],
  advanced: [
    {
      id: 'crypto',
      name: 'Cryptography Chamber',
      icon: <Key className="w-6 h-6" />,
      description: 'Decrypt secret messages',
      color: 'haunted-purple',
      path: '/room/crypto',
      difficulty: 'advanced' as const,
    },
    {
      id: 'apisec',
      name: 'API Security Dungeon',
      icon: <Zap className="w-6 h-6" />,
      description: '30 haunted API levels',
      color: 'haunted-purple',
      path: '/room/apisec',
      difficulty: 'advanced' as const,
    },
    {
      id: 'redteam',
      name: 'Red vs Blue Arena',
      icon: <Swords className="w-6 h-6" />,
      description: 'Attack or defend',
      color: 'haunted-purple',
      path: '/room/redteam',
      difficulty: 'advanced' as const,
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
    beginner: { label: '💀 BEGINNER NIGHTMARES', color: 'text-haunted-green screaming-text' },
    intermediate: { label: '🔥 INTERMEDIATE HORRORS', color: 'text-haunted-orange screaming-text' },
    advanced: { label: '☠️ ADVANCED TERRORS', color: 'text-haunted-purple screaming-text' },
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
              <motion.div 
                className={`text-base font-black mb-4 ${difficultyLabels[difficulty as keyof typeof difficultyLabels].color}`}
                animate={{ 
                  scale: [1, 1.02, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {difficultyLabels[difficulty as keyof typeof difficultyLabels].label}
              </motion.div>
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
                    <div className="text-sm font-bold text-center creepy-text relative z-10">{room.name}</div>
                    <div className="text-xs text-gray-400 text-center relative z-10">{room.description}</div>
                    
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
