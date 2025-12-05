// Enhanced Gamification Types

export interface Streak {
  current: number;
  longest: number;
  lastActivity: Date;
  multiplier: number; // 1.0 - 3.0
  nextMilestone: number;
  rewards: StreakReward[];
}

export interface StreakReward {
  day: number;
  type: 'points' | 'item' | 'title' | 'cosmetic';
  value: string;
  claimed: boolean;
}

export interface DailyReward {
  day: number;
  type: 'points' | 'hint' | 'boost' | 'cosmetic';
  value: number | string;
  claimed: boolean;
  expiresAt: Date;
}

export interface BossBattle {
  id: string;
  name: string;
  type: 'phishing_lord' | 'malware_king' | 'crypto_demon' | 'network_beast';
  difficulty: 'normal' | 'hard' | 'nightmare' | 'impossible';
  health: number;
  maxHealth: number;
  phase: number;
  attacks: BossAttack[];
  rewards: BossReward[];
  unlocked: boolean;
  defeated: boolean;
}

export interface BossAttack {
  name: string;
  type: string;
  damage: number;
  description: string;
  counterHint: string;
}

export interface BossReward {
  type: 'points' | 'title' | 'cosmetic' | 'ability';
  value: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface PrestigeSystem {
  level: number;
  totalPrestiges: number;
  pointsRequired: number;
  currentPoints: number;
  bonuses: PrestigeBonus[];
  cosmetics: string[];
  titles: string[];
}

export interface PrestigeBonus {
  type: 'xp_boost' | 'point_multiplier' | 'hint_discount' | 'special_ability';
  value: number;
  description: string;
}

export interface SeasonalEvent {
  id: string;
  name: string;
  theme: string;
  startDate: Date;
  endDate: Date;
  active: boolean;
  challenges: SeasonalChallenge[];
  rewards: SeasonalReward[];
  leaderboard: boolean;
}

export interface SeasonalChallenge {
  id: string;
  name: string;
  description: string;
  progress: number;
  target: number;
  completed: boolean;
  points: number;
}

export interface SeasonalReward {
  id: string;
  name: string;
  type: 'cosmetic' | 'title' | 'emote' | 'badge';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
}

export interface ComboSystem {
  current: number;
  max: number;
  multiplier: number;
  lastAction: Date;
  timeWindow: number; // seconds
  active: boolean;
}

export interface PowerUp {
  id: string;
  name: string;
  type: 'double_points' | 'time_freeze' | 'hint_reveal' | 'shield' | 'vision';
  duration: number;
  active: boolean;
  cooldown: number;
  charges: number;
}
