import { motion } from 'framer-motion';
import { Mail, Network, Lock, Bug } from 'lucide-react';

interface Room {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}

const rooms: Room[] = [
  {
    id: 'phishing',
    name: 'Phishing Crypt',
    icon: <Mail className="w-6 h-6" />,
    description: 'Detect haunted emails',
    color: 'haunted-orange',
  },
  {
    id: 'network',
    name: 'Network Chamber',
    icon: <Network className="w-6 h-6" />,
    description: 'Track ghost footprints',
    color: 'haunted-green',
  },
  {
    id: 'password',
    name: 'Password Vault',
    icon: <Lock className="w-6 h-6" />,
    description: 'Test your defenses',
    color: 'haunted-purple',
  },
  {
    id: 'malware',
    name: 'Malware Laboratory',
    icon: <Bug className="w-6 h-6" />,
    description: 'Analyze cursed files',
    color: 'haunted-orange',
  },
];

interface RoomSelectorProps {
  onSelectRoom: (roomId: string) => void;
  selectedRoom: string | null;
}

export default function RoomSelector({ onSelectRoom, selectedRoom }: RoomSelectorProps) {
  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto">
      <div className="flex gap-4 bg-gray-900 bg-opacity-90 p-4 rounded-lg backdrop-blur-sm">
        {rooms.map((room) => (
          <motion.button
            key={room.id}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectRoom(room.id)}
            className={`
              flex flex-col items-center gap-2 p-4 rounded-lg transition-all
              ${selectedRoom === room.id 
                ? `bg-${room.color} box-glow` 
                : 'bg-gray-800 hover:bg-gray-700'
              }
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
