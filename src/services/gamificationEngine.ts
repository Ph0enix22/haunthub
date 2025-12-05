// Gamification Engine
import type { 
  Streak, DailyReward, BossBattle, PrestigeSystem, 
  ComboSystem, PowerUp, SeasonalEvent 
} from '../types/gamification';

class GamificationEngine {
  // Streak Management
  updateStreak(lastActivity: Date, currentStreak: number): Streak {
    const now = new Date();
    const hoursSinceLastActivity = (now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60);
    
    let newStreak = currentStreak;
    let multiplier = 1.0;

    if (hoursSinceLastActivity < 24) {
      // Continue streak
      newStreak = currentStreak + 1;
    } else if (hoursSinceLastActivity < 48) {
      // Grace period - maintain streak
      newStreak = currentStreak;
    } else {
      // Streak broken
      newStreak = 1;
    }

    // Calculate multiplier (max 3x at 30 day streak)
    multiplier = Math.min(3.0, 1.0 + (newStreak * 0.066));

    // Generate rewards
    const rewards = this.generateStreakRewards(newStreak);

    return {
      current: newStreak,
      longest: Math.max(newStreak, currentStreak),
      lastActivity: now,
      multiplier: Math.round(multiplier * 100) / 100,
      nextMilestone: this.getNextMilestone(newStreak),
      rewards,
    };
  }

  private generateStreakRewards(streak: number): any[] {
    const rewards = [];
    const milestones = [7, 14, 30, 60, 100, 365];
    
    milestones.forEach(milestone => {
      if (streak >= milestone) {
        rewards.push({
          day: milestone,
          type: milestone >= 100 ? 'title' : milestone >= 30 ? 'cosmetic' : 'points',
          value: milestone >= 100 ? 'Streak Master' : milestone >= 30 ? 'flame_aura' : (milestone * 100).toString(),
          claimed: false,
        });
      }
    });

    return rewards;
  }

  private getNextMilestone(current: number): number {
    const milestones = [7, 14, 30, 60, 100, 365];
    return milestones.find(m => m > current) || 365;
  }

  // Daily Rewards
  generateDailyRewards(dayNumber: number): DailyReward[] {
    const rewards: DailyReward[] = [];
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    for (let day = 1; day <= 7; day++) {
      let reward: DailyReward;
      
      if (day === 7) {
        // Week 7 bonus
        reward = {
          day,
          type: 'cosmetic',
          value: 'weekly_chest',
          claimed: day < dayNumber,
          expiresAt,
        };
      } else if (day % 3 === 0) {
        // Every 3rd day - boost
        reward = {
          day,
          type: 'boost',
          value: 200,
          claimed: day < dayNumber,
          expiresAt,
        };
      } else {
        // Regular days - points
        reward = {
          day,
          type: 'points',
          value: 100 * day,
          claimed: day < dayNumber,
          expiresAt,
        };
      }
      
      rewards.push(reward);
    }

    return rewards;
  }

  // Boss Battle System
  createBossBattle(type: string, difficulty: string): BossBattle {
    const bosses = {
      phishing_lord: {
        name: 'The Phishing Lord',
        maxHealth: 1000,
        attacks: [
          { name: 'Deceptive Email Barrage', type: 'phishing', damage: 100, description: 'Sends 5 phishing emails', counterHint: 'Identify all phishing indicators' },
          { name: 'Domain Spoofing', type: 'technical', damage: 150, description: 'Creates fake domains', counterHint: 'Check the actual domain carefully' },
          { name: 'Social Engineering', type: 'psychological', damage: 200, description: 'Uses urgency and fear', counterHint: 'Stay calm and verify' },
        ],
      },
      malware_king: {
        name: 'The Malware King',
        maxHealth: 1200,
        attacks: [
          { name: 'Polymorphic Virus', type: 'malware', damage: 120, description: 'Changes signature constantly', counterHint: 'Look for behavioral patterns' },
          { name: 'Ransomware Encryption', type: 'crypto', damage: 180, description: 'Encrypts your files', counterHint: 'Identify encryption algorithm' },
          { name: 'Rootkit Installation', type: 'stealth', damage: 250, description: 'Hides deep in system', counterHint: 'Check system integrity' },
        ],
      },
      crypto_demon: {
        name: 'The Crypto Demon',
        maxHealth: 1500,
        attacks: [
          { name: 'Cipher Storm', type: 'encryption', damage: 140, description: 'Multiple encryption layers', counterHint: 'Decrypt layer by layer' },
          { name: 'Hash Collision', type: 'hashing', damage: 160, description: 'Creates hash conflicts', counterHint: 'Use stronger algorithms' },
          { name: 'Key Corruption', type: 'keys', damage: 300, description: 'Corrupts encryption keys', counterHint: 'Backup and verify keys' },
        ],
      },
      network_beast: {
        name: 'The Network Beast',
        maxHealth: 1800,
        attacks: [
          { name: 'DDoS Flood', type: 'network', damage: 150, description: 'Overwhelms with traffic', counterHint: 'Implement rate limiting' },
          { name: 'Man-in-the-Middle', type: 'interception', damage: 200, description: 'Intercepts communications', counterHint: 'Use encryption' },
          { name: 'Zero-Day Exploit', type: 'exploit', damage: 350, description: 'Unknown vulnerability', counterHint: 'Patch and monitor' },
        ],
      },
    };

    const bossData = bosses[type as keyof typeof bosses];
    const difficultyMultiplier = difficulty === 'nightmare' ? 2 : difficulty === 'hard' ? 1.5 : 1;

    return {
      id: `boss-${type}-${Date.now()}`,
      name: bossData.name,
      type: type as any,
      difficulty: difficulty as any,
      health: bossData.maxHealth * difficultyMultiplier,
      maxHealth: bossData.maxHealth * difficultyMultiplier,
      phase: 1,
      attacks: bossData.attacks,
      rewards: this.generateBossRewards(difficulty),
      unlocked: true,
      defeated: false,
    };
  }

  private generateBossRewards(difficulty: string): any[] {
    const baseRewards = [
      { type: 'points', value: '5000', rarity: 'rare' },
      { type: 'title', value: 'Boss Slayer', rarity: 'epic' },
    ];

    if (difficulty === 'nightmare') {
      baseRewards.push({ type: 'cosmetic', value: 'nightmare_aura', rarity: 'legendary' });
      baseRewards.push({ type: 'ability', value: 'boss_immunity', rarity: 'legendary' });
    }

    return baseRewards;
  }

  // Prestige System
  calculatePrestige(currentPoints: number, currentLevel: number): PrestigeSystem {
    const pointsRequired = 100000 * (currentLevel + 1);
    const canPrestige = currentPoints >= pointsRequired;

    const bonuses = [
      { type: 'xp_boost', value: 10 * (currentLevel + 1), description: `+${10 * (currentLevel + 1)}% XP gain` },
      { type: 'point_multiplier', value: 1 + (currentLevel * 0.1), description: `${1 + (currentLevel * 0.1)}x points` },
      { type: 'hint_discount', value: 20 * (currentLevel + 1), description: `${20 * (currentLevel + 1)}% off hints` },
    ];

    if (currentLevel >= 5) {
      bonuses.push({ type: 'special_ability', value: 1, description: 'Unlock special abilities' });
    }

    return {
      level: currentLevel,
      totalPrestiges: currentLevel,
      pointsRequired,
      currentPoints,
      bonuses,
      cosmetics: this.getPrestigeCosmetics(currentLevel),
      titles: this.getPrestigeTitles(currentLevel),
    };
  }

  private getPrestigeCosmetics(level: number): string[] {
    const cosmetics = [];
    if (level >= 1) cosmetics.push('prestige_badge_1');
    if (level >= 3) cosmetics.push('prestige_aura_gold');
    if (level >= 5) cosmetics.push('prestige_aura_diamond');
    if (level >= 10) cosmetics.push('prestige_aura_cosmic');
    return cosmetics;
  }

  private getPrestigeTitles(level: number): string[] {
    const titles = [];
    if (level >= 1) titles.push('Prestige Initiate');
    if (level >= 3) titles.push('Prestige Master');
    if (level >= 5) titles.push('Prestige Legend');
    if (level >= 10) titles.push('Prestige God');
    return titles;
  }

  // Combo System
  updateCombo(lastAction: Date, currentCombo: number, success: boolean): ComboSystem {
    const now = new Date();
    const secondsSinceLastAction = (now.getTime() - lastAction.getTime()) / 1000;
    const timeWindow = 10; // 10 seconds to maintain combo

    let newCombo = currentCombo;
    let multiplier = 1.0;
    let active = false;

    if (success) {
      if (secondsSinceLastAction <= timeWindow) {
        newCombo = currentCombo + 1;
        active = true;
      } else {
        newCombo = 1;
        active = true;
      }
    } else {
      newCombo = 0;
      active = false;
    }

    // Calculate multiplier (max 5x at 20 combo)
    if (newCombo > 0) {
      multiplier = Math.min(5.0, 1.0 + (newCombo * 0.2));
    }

    return {
      current: newCombo,
      max: Math.max(newCombo, currentCombo),
      multiplier: Math.round(multiplier * 100) / 100,
      lastAction: now,
      timeWindow,
      active,
    };
  }

  // Power-Up System
  createPowerUps(): PowerUp[] {
    return [
      {
        id: 'double_points',
        name: 'Double Points',
        type: 'double_points',
        duration: 60,
        active: false,
        cooldown: 300,
        charges: 3,
      },
      {
        id: 'time_freeze',
        name: 'Time Freeze',
        type: 'time_freeze',
        duration: 30,
        active: false,
        cooldown: 600,
        charges: 2,
      },
      {
        id: 'hint_reveal',
        name: 'Hint Reveal',
        type: 'hint_reveal',
        duration: 0,
        active: false,
        cooldown: 180,
        charges: 5,
      },
      {
        id: 'shield',
        name: 'Shield',
        type: 'shield',
        duration: 45,
        active: false,
        cooldown: 400,
        charges: 2,
      },
      {
        id: 'vision',
        name: 'True Vision',
        type: 'vision',
        duration: 20,
        active: false,
        cooldown: 500,
        charges: 1,
      },
    ];
  }

  // Seasonal Events
  createSeasonalEvent(): SeasonalEvent {
    const now = new Date();
    const endDate = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000); // 2 weeks

    return {
      id: 'halloween_2025',
      name: 'Haunted Halloween',
      theme: 'halloween',
      startDate: now,
      endDate,
      active: true,
      challenges: [
        {
          id: 'halloween_1',
          name: 'Trick or Treat',
          description: 'Complete 50 challenges',
          progress: 0,
          target: 50,
          completed: false,
          points: 5000,
        },
        {
          id: 'halloween_2',
          name: 'Ghost Hunter',
          description: 'Defeat 3 boss battles',
          progress: 0,
          target: 3,
          completed: false,
          points: 10000,
        },
        {
          id: 'halloween_3',
          name: 'Spooky Streak',
          description: 'Maintain a 14-day streak',
          progress: 0,
          target: 14,
          completed: false,
          points: 7500,
        },
      ],
      rewards: [
        {
          id: 'halloween_badge',
          name: 'Halloween 2025 Badge',
          type: 'badge',
          rarity: 'legendary',
          unlocked: false,
        },
        {
          id: 'pumpkin_head',
          name: 'Pumpkin Head',
          type: 'cosmetic',
          rarity: 'epic',
          unlocked: false,
        },
        {
          id: 'ghost_title',
          name: 'The Haunted',
          type: 'title',
          rarity: 'rare',
          unlocked: false,
        },
      ],
      leaderboard: true,
    };
  }
}

export const gamificationEngine = new GamificationEngine();
