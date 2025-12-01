import { RoomId, DifficultyLevel } from './gameStore';

// ============================================================================
// ROOM METADATA & CONFIGURATION
// ============================================================================

export interface RoomMetadata {
  id: RoomId;
  name: string;
  description: string;
  difficulty: DifficultyLevel;
  requiredLevel: number;
  unlockRequirements: {
    roomsToComplete?: RoomId[];
    minSoulPoints?: number;
    minLevel?: number;
  };
  rewards: {
    soulPoints: number;
    experiencePoints: number;
    items?: string[];
  };
  theme: {
    primaryColor: string;
    accentColor: string;
    ambientSound?: string;
    backgroundMusic?: string;
  };
  challengeCount: number;
  estimatedTime: number; // minutes
}

export const ROOM_CONFIGS: Record<RoomId, RoomMetadata> = {
  'entrance': {
    id: 'entrance',
    name: '🏚️ Haunted Entrance',
    description: 'Welcome to HauntHub. Choose your path through the mansion...',
    difficulty: 'beginner',
    requiredLevel: 1,
    unlockRequirements: {},
    rewards: { soulPoints: 0, experiencePoints: 0 },
    theme: { primaryColor: '#8B5CF6', accentColor: '#F97316' },
    challengeCount: 0,
    estimatedTime: 0
  },
  'phishing-parlor': {
    id: 'phishing-parlor',
    name: '🎣 Phishing Parlor',
    description: 'Detect malicious emails before they claim your soul',
    difficulty: 'beginner',
    requiredLevel: 1,
    unlockRequirements: {},
    rewards: { soulPoints: 100, experiencePoints: 500, items: ['phishing-detector'] },
    theme: { primaryColor: '#EF4444', accentColor: '#F59E0B', ambientSound: 'whispers.mp3' },
    challengeCount: 10,
    estimatedTime: 15
  },
  'anomaly-attic': {
    id: 'anomaly-attic',
    name: '👁️ Anomaly Attic',
    description: 'Spot the anomalies in network traffic patterns',
    difficulty: 'intermediate',
    requiredLevel: 2,
    unlockRequirements: { roomsToComplete: ['phishing-parlor'], minSoulPoints: 50 },
    rewards: { soulPoints: 200, experiencePoints: 800, items: ['anomaly-scanner'] },
    theme: { primaryColor: '#8B5CF6', accentColor: '#10B981', ambientSound: 'static.mp3' },
    challengeCount: 8,
    estimatedTime: 20
  },
  'password-crypt': {
    id: 'password-crypt',
    name: '🔐 Password Crypt',
    description: 'Crack weak passwords and learn entropy secrets',
    difficulty: 'intermediate',
    requiredLevel: 3,
    unlockRequirements: { roomsToComplete: ['phishing-parlor'], minLevel: 2 },
    rewards: { soulPoints: 150, experiencePoints: 700, items: ['password-cracker'] },
    theme: { primaryColor: '#6366F1', accentColor: '#EC4899', ambientSound: 'chains.mp3' },
    challengeCount: 12,
    estimatedTime: 25
  },
  'network-dungeon': {
    id: 'network-dungeon',
    name: '🕸️ Network Dungeon',
    description: 'Navigate through packet captures and protocol analysis',
    difficulty: 'advanced',
    requiredLevel: 4,
    unlockRequirements: { roomsToComplete: ['anomaly-attic'], minSoulPoints: 200 },
    rewards: { soulPoints: 300, experiencePoints: 1200, items: ['packet-analyzer'] },
    theme: { primaryColor: '#0EA5E9', accentColor: '#10B981', ambientSound: 'dripping.mp3' },
    challengeCount: 15,
    estimatedTime: 30
  },
  'social-engineering-chamber': {
    id: 'social-engineering-chamber',
    name: '🎭 Social Engineering Chamber',
    description: 'Resist manipulation tactics and psychological attacks',
    difficulty: 'advanced',
    requiredLevel: 5,
    unlockRequirements: { roomsToComplete: ['phishing-parlor', 'password-crypt'], minLevel: 4 },
    rewards: { soulPoints: 250, experiencePoints: 1000, items: ['manipulation-shield'] },
    theme: { primaryColor: '#EC4899', accentColor: '#F59E0B', ambientSound: 'voices.mp3' },
    challengeCount: 10,
    estimatedTime: 20
  },
  'crypto-vault': {
    id: 'crypto-vault',
    name: '🔮 Cryptography Vault',
    description: 'Decrypt ancient ciphers and modern encryption',
    difficulty: 'expert',
    requiredLevel: 6,
    unlockRequirements: { roomsToComplete: ['password-crypt', 'network-dungeon'], minSoulPoints: 400 },
    rewards: { soulPoints: 400, experiencePoints: 1500, items: ['crypto-key'] },
    theme: { primaryColor: '#7C3AED', accentColor: '#10B981', ambientSound: 'mystical.mp3' },
    challengeCount: 20,
    estimatedTime: 40
  },
  'web-security-lab': {
    id: 'web-security-lab',
    name: '🧪 Web Security Lab',
    description: 'Exploit and defend against web vulnerabilities',
    difficulty: 'expert',
    requiredLevel: 7,
    unlockRequirements: { roomsToComplete: ['network-dungeon', 'social-engineering-chamber'], minLevel: 6 },
    rewards: { soulPoints: 350, experiencePoints: 1400, items: ['web-scanner'] },
    theme: { primaryColor: '#10B981', accentColor: '#F97316', ambientSound: 'electricity.mp3' },
    challengeCount: 25,
    estimatedTime: 45
  },
  'wireless-tower': {
    id: 'wireless-tower',
    name: '📡 Wireless Tower',
    description: 'Intercept and secure wireless communications',
    difficulty: 'expert',
    requiredLevel: 8,
    unlockRequirements: { roomsToComplete: ['network-dungeon', 'crypto-vault'], minSoulPoints: 600 },
    rewards: { soulPoints: 450, experiencePoints: 1600, items: ['wifi-jammer'] },
    theme: { primaryColor: '#0EA5E9', accentColor: '#8B5CF6', ambientSound: 'radio-static.mp3' },
    challengeCount: 18,
    estimatedTime: 35
  },
  'redteam-arena': {
    id: 'redteam-arena',
    name: '⚔️ Red Team Arena',
    description: 'The ultimate challenge: full penetration testing scenarios',
    difficulty: 'expert',
    requiredLevel: 10,
    unlockRequirements: { 
      roomsToComplete: ['web-security-lab', 'wireless-tower', 'crypto-vault'], 
      minSoulPoints: 1000,
      minLevel: 9
    },
    rewards: { soulPoints: 1000, experiencePoints: 3000, items: ['red-team-badge'] },
    theme: { primaryColor: '#DC2626', accentColor: '#F97316', ambientSound: 'battle.mp3' },
    challengeCount: 30,
    estimatedTime: 60
  }
};

// ============================================================================
// ROOM UNLOCK LOGIC
// ============================================================================

export const canUnlockRoom = (
  roomId: RoomId,
  playerLevel: number,
  soulPoints: number,
  completedRooms: RoomId[]
): { canUnlock: boolean; reason?: string } => {
  const config = ROOM_CONFIGS[roomId];
  
  if (config.unlockRequirements.minLevel && playerLevel < config.unlockRequirements.minLevel) {
    return { canUnlock: false, reason: `Requires level ${config.unlockRequirements.minLevel}` };
  }
  
  if (config.unlockRequirements.minSoulPoints && soulPoints < config.unlockRequirements.minSoulPoints) {
    return { canUnlock: false, reason: `Requires ${config.unlockRequirements.minSoulPoints} soul points` };
  }
  
  if (config.unlockRequirements.roomsToComplete) {
    const missingRooms = config.unlockRequirements.roomsToComplete.filter(
      reqRoom => !completedRooms.includes(reqRoom)
    );
    if (missingRooms.length > 0) {
      return { 
        canUnlock: false, 
        reason: `Complete ${missingRooms.map(r => ROOM_CONFIGS[r].name).join(', ')} first` 
      };
    }
  }
  
  return { canUnlock: true };
};
