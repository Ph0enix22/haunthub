import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// In-memory storage
const userStreaks = new Map();
const userPowerUps = new Map();
const activeBossBattles = new Map();
const userPrestige = new Map();

// Get streak data
router.get('/streak', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    
    if (!userStreaks.has(userId)) {
      userStreaks.set(userId, {
        current: 1,
        longest: 1,
        lastActivity: new Date(),
        multiplier: 1.0,
        nextMilestone: 7,
        rewards: [],
      });
    }

    const streak = userStreaks.get(userId);
    res.json(streak);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update streak
router.post('/streak', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();

    let streak = userStreaks.get(userId) || {
      current: 0,
      longest: 0,
      lastActivity: new Date(0),
      multiplier: 1.0,
      nextMilestone: 7,
      rewards: [],
    };

    const hoursSinceLastActivity = (now.getTime() - new Date(streak.lastActivity).getTime()) / (1000 * 60 * 60);

    if (hoursSinceLastActivity < 24) {
      streak.current += 1;
    } else if (hoursSinceLastActivity < 48) {
      // Grace period
    } else {
      streak.current = 1;
    }

    streak.longest = Math.max(streak.longest, streak.current);
    streak.lastActivity = now;
    streak.multiplier = Math.min(3.0, 1.0 + (streak.current * 0.066));

    // Generate rewards
    const milestones = [7, 14, 30, 60, 100];
    streak.rewards = milestones
      .filter(m => streak.current >= m)
      .map(m => ({
        day: m,
        type: m >= 30 ? 'cosmetic' : 'points',
        value: m >= 30 ? 'flame_aura' : (m * 100).toString(),
        claimed: false,
      }));

    userStreaks.set(userId, streak);
    res.json(streak);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get daily rewards
router.get('/daily-rewards', authenticateToken, (req, res) => {
  try {
    const rewards = [];
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    for (let day = 1; day <= 7; day++) {
      rewards.push({
        day,
        type: day === 7 ? 'cosmetic' : day % 3 === 0 ? 'boost' : 'points',
        value: day === 7 ? 'weekly_chest' : day % 3 === 0 ? 200 : 100 * day,
        claimed: false,
        expiresAt,
      });
    }

    res.json({ rewards });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start boss battle
router.post('/boss-battle/start', authenticateToken, (req, res) => {
  try {
    const { bossType, difficulty } = req.body;
    const userId = req.user.id;

    const bossData = {
      phishing_lord: { name: 'The Phishing Lord', maxHealth: 1000 },
      malware_king: { name: 'The Malware King', maxHealth: 1200 },
      crypto_demon: { name: 'The Crypto Demon', maxHealth: 1500 },
      network_beast: { name: 'The Network Beast', maxHealth: 1800 },
    };

    const boss = bossData[bossType];
    const difficultyMultiplier = difficulty === 'nightmare' ? 2 : difficulty === 'hard' ? 1.5 : 1;

    const battle = {
      id: `boss-${userId}-${Date.now()}`,
      userId,
      name: boss.name,
      type: bossType,
      difficulty,
      health: boss.maxHealth * difficultyMultiplier,
      maxHealth: boss.maxHealth * difficultyMultiplier,
      phase: 1,
      defeated: false,
    };

    activeBossBattles.set(battle.id, battle);
    res.json({ battle });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Boss battle action
router.post('/boss-battle/:battleId/action', authenticateToken, (req, res) => {
  try {
    const { battleId } = req.params;
    const { damage } = req.body;

    const battle = activeBossBattles.get(battleId);
    if (!battle) {
      return res.status(404).json({ error: 'Battle not found' });
    }

    battle.health = Math.max(0, battle.health - damage);

    if (battle.health <= 0) {
      battle.defeated = true;
      const rewards = [
        { type: 'points', value: '5000', rarity: 'rare' },
        { type: 'title', value: 'Boss Slayer', rarity: 'epic' },
      ];
      res.json({ battle, defeated: true, rewards });
    } else {
      res.json({ battle, defeated: false });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get prestige info
router.get('/prestige', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const currentPoints = req.user.score || 0;

    let prestige = userPrestige.get(userId) || {
      level: 0,
      totalPrestiges: 0,
    };

    const pointsRequired = 100000 * (prestige.level + 1);

    const bonuses = [
      { type: 'xp_boost', value: 10 * (prestige.level + 1), description: `+${10 * (prestige.level + 1)}% XP gain` },
      { type: 'point_multiplier', value: 1 + (prestige.level * 0.1), description: `${1 + (prestige.level * 0.1)}x points` },
    ];

    res.json({
      level: prestige.level,
      totalPrestiges: prestige.totalPrestiges,
      pointsRequired,
      currentPoints,
      bonuses,
      cosmetics: prestige.level >= 1 ? ['prestige_badge_1'] : [],
      titles: prestige.level >= 1 ? ['Prestige Initiate'] : [],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Prestige up
router.post('/prestige', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const currentPoints = req.user.score || 0;

    let prestige = userPrestige.get(userId) || {
      level: 0,
      totalPrestiges: 0,
    };

    const pointsRequired = 100000 * (prestige.level + 1);

    if (currentPoints >= pointsRequired) {
      prestige.level += 1;
      prestige.totalPrestiges += 1;
      userPrestige.set(userId, prestige);
      res.json({ success: true, newLevel: prestige.level });
    } else {
      res.status(400).json({ error: 'Not enough points' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get power-ups
router.get('/powerups', authenticateToken, (req, res) => {
  try {
    const powerUps = [
      { id: 'double_points', name: 'Double Points', type: 'double_points', duration: 60, charges: 3, cooldown: 300 },
      { id: 'time_freeze', name: 'Time Freeze', type: 'time_freeze', duration: 30, charges: 2, cooldown: 600 },
      { id: 'hint_reveal', name: 'Hint Reveal', type: 'hint_reveal', duration: 0, charges: 5, cooldown: 180 },
      { id: 'shield', name: 'Shield', type: 'shield', duration: 45, charges: 2, cooldown: 400 },
      { id: 'vision', name: 'True Vision', type: 'vision', duration: 20, charges: 1, cooldown: 500 },
    ];

    res.json({ powerUps });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get seasonal event
router.get('/seasonal-event', authenticateToken, (req, res) => {
  try {
    const now = new Date();
    const endDate = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

    const event = {
      id: 'halloween_2025',
      name: 'Haunted Halloween',
      theme: 'halloween',
      startDate: now,
      endDate,
      active: true,
      challenges: [
        { id: 'halloween_1', name: 'Trick or Treat', description: 'Complete 50 challenges', progress: 0, target: 50, completed: false, points: 5000 },
        { id: 'halloween_2', name: 'Ghost Hunter', description: 'Defeat 3 boss battles', progress: 0, target: 3, completed: false, points: 10000 },
      ],
      rewards: [
        { id: 'halloween_badge', name: 'Halloween 2025 Badge', type: 'badge', rarity: 'legendary', unlocked: false },
      ],
      leaderboard: true,
    };

    res.json({ event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
