import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Network, Lock, Bug, Key, Swords, Users } from 'lucide-react';

interface Room {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  color: string;
  path: string;
}

const rooms: Room[] = [
  {
    id: 'phishing',
    name: 'Phishing Crypt',
    icon: <Mail className="w-6 h-6" />,
    description: 'Detect haunted emails',
    color: 'haunted-orange',
    path: '/room/phishing',
  },
  {
    id: 'network',
    name: 'Network Chamber',
    icon: <Network className="w-6 h-6" />,
    description: 'Track ghost footprints',
    color: 'haunted-green',
    path: '/room/network',
  },
  {
    id: 'password',
    name: 'Password Vault',
    icon: <Lock className="w-6 h-6" />,
    description: 'Test your defenses',
    color: 'haunted-purple',
    path: '/room/password',
  },
  {
    id: 'malware',
    name: 'Malware Laboratory',
    icon: <Bug className="w-6 h-6" />,
    description: 'Analyze cursed files',
    color: 'haunted-orange',
    path: '/room/malware',
  },
  {
    id: 'crypto',
    name: 'Cryptography Chamber',
    icon: <Key className="w-6 h-6" />,
    description: 'Decrypt secret messages',
    color: 'haunted-purple',
    path: '/room/crypto',
  },
  {
    id: 'redteam',
    name: 'Red vs Blue Arena',
    icon: <Swords className="w-6 h-6" />,
    description: 'Attack or defend',
    color: 'haunted-orange',
    path: '/room/redteam',
  },
  {
    id: 'socialeng',
    name: 'Social Engineering Lab',
    icon: <Users className="w-6 h-6" />,
    description: 'Detect manipulation',
    color: 'haunted-purple',
    path: '/room/socialeng',
  },
];

interface RoomSelectorProps {
  onSelectRoom: (roomId: string) => void;
  selectedRoom: string | null;
}

export default function RoomSelector({ onSelectRoom, selectedRoom }: RoomSelectorProps) {
  const navigate = useNavigate();

  const handleRoomClick = (room: Room) => {
    onSelectRoom(room.id);
    if (room.path !== '#') {
      setTimeout(() => navigate(room.path), 500);
    }
  };

  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto">
      <div className="flex gap-4 bg-gray-900 bg-opacity-90 p-4 rounded-lg backdrop-blur-sm">
        {rooms.map((room) => (
          <motion.button
            key={room.id}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRoomClick(room)}
            disabled={room.path === '#'}
            className={`
              flex flex-col items-center gap-2 p-4 rounded-lg transition-all
              ${selectedRoom === room.id 
                ? `bg-${room.color} box-glow` 
                : 'bg-gray-800 hover:bg-gray-700'
              }
              ${room.path === '#' ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <div className={`text-${room.color}`}>
              {room.icon}
            </div>
            <div className="text-sm font-semibold">{room.name}</div>
            <div className="text-xs text-gray-400">{room.description}</div>

          </motion.button>
        ))}
      </div>
    </div>
  );
}
