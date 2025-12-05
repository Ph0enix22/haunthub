import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// In-memory storage
const userFearLevels = new Map();
const activeEntities = new Map();

// Get fear level
router.get('/fear-level', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    
    if (!userFearLevels.has(userId)) {
      userFearLevels.set(userId, {
        current: 0,
        threshold: 75,
        intensity: 'calm',
        lastTrigger: new Date(),
      });
    }

    res.json(userFearLevels.get(userId));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update fear level
router.post('/fear-level', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const { action, amount } = req.body;

    let fearLevel = userFearLevels.get(userId) || {
      current: 0,
      threshold: 75,
      intensity: 'calm',
      lastTrigger: new Date(),
    };

    if (action === 'increase') {
      fearLevel.current = Math.min(100, fearLevel.current + amount);
    } else {
      fearLevel.current = Math.max(0, fearLevel.current - amount);
    }

    // Update intensity
    if (fearLevel.current < 25) fearLevel.intensity = 'calm';
    else if (fearLevel.current < 50) fearLevel.intensity = 'tense';
    else if (fearLevel.current < 75) fearLevel.intensity = 'anxious';
    else fearLevel.intensity = 'terrified';

    fearLevel.lastTrigger = new Date();
    userFearLevels.set(userId, fearLevel);

    res.json(fearLevel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate horror event
router.get('/event', authenticateToken, (req, res) => {
  try {
    const { roomType, fearLevel = 0 } = req.query;

    const events = [
      {
        id: 'whisper_1',
        type: 'ambient',
        intensity: 3,
        trigger: 'time',
        cooldown: 60,
        description: 'Distant whispers echo through the room...',
      },
      {
        id: 'flicker_1',
        type: 'environmental',
        intensity: 2,
        trigger: 'random',
        cooldown: 45,
        description: 'The lights flicker ominously...',
      },
      {
        id: 'shadow_1',
        type: 'psychological',
        intensity: 5,
        trigger: 'action',
        cooldown: 90,
        description: 'A shadow moves in your peripheral vision...',
      },
    ];

    if (fearLevel > 50) {
      events.push({
        id: 'jumpscare_1',
        type: 'jumpscare',
        intensity: 8,
        trigger: 'failure',
        cooldown: 120,
        description: 'Something lunges from the darkness!',
      });
    }

    const event = events[Math.floor(Math.random() * events.length)];
    res.json({ event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Spawn entity
router.post('/entity/spawn', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const { fearLevel = 50 } = req.body;

    const entities = [
      {
        name: 'The Whisperer',
        type: 'ghost',
        behavior: 'whisperer',
        threatLevel: 3,
        message: 'I know your secrets...',
      },
      {
        name: 'Shadow Stalker',
        type: 'shadow',
        behavior: 'stalker',
        threatLevel: 5,
        message: 'You cannot escape...',
      },
      {
        name: 'The Glitch',
        type: 'glitch',
        behavior: 'corruptor',
        threatLevel: 7,
        message: 'R̴̢̛̰̈́E̷̡̛̱̿A̷̧̛̰̿L̷̢̛̰̿I̷̡̛̱̿T̷̢̛̰̿Y̷̡̛̱̿ ̷̢̛̰̿I̷̡̛̱̿S̷̢̛̰̿ ̷̡̛̱̿B̷̢̛̰̿Ṟ̷̡̛̿Ḛ̷̢̛̿A̷̡̛̱̿K̷̢̛̰̿I̷̡̛̱̿N̷̢̛̰̿G̷̡̛̱̿',
      },
      {
        name: 'Cyber Demon',
        type: 'demon',
        behavior: 'jumper',
        threatLevel: 10,
        message: 'Your firewall cannot protect you here...',
      },
    ];

    const availableEntities = entities.filter(e => e.threatLevel <= (fearLevel / 10) + 3);
    const selected = availableEntities[Math.floor(Math.random() * availableEntities.length)] || entities[0];

    const entity = {
      id: `entity-${Date.now()}`,
      ...selected,
      active: true,
      lastSeen: new Date(),
    };

    if (!activeEntities.has(userId)) {
      activeEntities.set(userId, []);
    }
    activeEntities.get(userId).push(entity);

    res.json({ entity });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get active entities
router.get('/entities', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const entities = activeEntities.get(userId) || [];
    res.json({ entities: entities.filter(e => e.active) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Dismiss entity
router.post('/entity/:entityId/dismiss', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const { entityId } = req.params;

    const entities = activeEntities.get(userId) || [];
    const entity = entities.find(e => e.id === entityId);
    
    if (entity) {
      entity.active = false;
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get atmospheric state
router.get('/atmosphere', authenticateToken, (req, res) => {
  try {
    const { fearLevel = 0 } = req.query;
    const hour = new Date().getHours();

    let lighting = 100 - fearLevel;
    let fogDensity = fearLevel * 0.8;
    let soundIntensity = fearLevel * 0.6;
    let glitchLevel = Math.max(0, fearLevel - 50);
    let paranormalActivity = fearLevel;

    // Night time adjustments
    if (hour >= 20 || hour <= 6) {
      lighting -= 20;
      fogDensity += 15;
      paranormalActivity += 10;
    }

    let temperature = 'normal';
    if (fearLevel > 75) temperature = 'freezing';
    else if (fearLevel > 50) temperature = 'cold';
    else if (fearLevel > 25) temperature = 'normal';
    else temperature = 'warm';

    res.json({
      lighting: Math.max(0, Math.min(100, lighting)),
      fogDensity: Math.max(0, Math.min(100, fogDensity)),
      soundIntensity: Math.max(0, Math.min(100, soundIntensity)),
      glitchLevel: Math.max(0, Math.min(100, glitchLevel)),
      temperature,
      paranormalActivity: Math.max(0, Math.min(100, paranormalActivity)),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate cursed item
router.get('/cursed-item', authenticateToken, (req, res) => {
  try {
    const { rarity = 'common' } = req.query;

    const items = {
      common: [
        { name: 'Cursed Coin', description: 'Doubles points but increases fear', effect: 'mixed', duration: 60, visualEffect: 'dark_glow' },
        { name: 'Haunted Hourglass', description: 'Slows time but drains health', effect: 'mixed', duration: 45, visualEffect: 'time_distortion' },
      ],
      rare: [
        { name: 'Spectral Shield', description: 'Protects from one mistake', effect: 'positive', duration: 120, visualEffect: 'ghost_shield' },
        { name: 'Demon\'s Bargain', description: 'Triple points but summons entity', effect: 'mixed', duration: 90, visualEffect: 'demonic_aura' },
      ],
      legendary: [
        { name: 'Void Crystal', description: 'Reveals all answers but corrupts your soul', effect: 'mixed', duration: 30, visualEffect: 'void_energy' },
        { name: 'Angel\'s Blessing', description: 'Perfect protection and bonus points', effect: 'positive', duration: 60, visualEffect: 'holy_light' },
      ],
    };

    const itemList = items[rarity] || items.common;
    const selected = itemList[Math.floor(Math.random() * itemList.length)];

    res.json({
      item: {
        id: `cursed-${Date.now()}`,
        ...selected,
        rarity,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Apply psychological effect
router.post('/psychological-effect', authenticateToken, (req, res) => {
  try {
    const { fearLevel = 0, failureCount = 0 } = req.body;

    if (fearLevel < 40 && failureCount < 3) {
      return res.json({ effect: null });
    }

    const effects = [
      {
        type: 'paranoia',
        severity: Math.min(5, Math.floor(fearLevel / 20)),
        duration: 30,
        visualDistortion: false,
        audioDistortion: true,
        description: 'You feel like something is watching you...',
      },
      {
        type: 'confusion',
        severity: Math.min(5, Math.floor(failureCount / 2)),
        duration: 20,
        visualDistortion: true,
        audioDistortion: false,
        description: 'The room seems to shift and change...',
      },
      {
        type: 'dread',
        severity: Math.min(5, Math.floor(fearLevel / 15)),
        duration: 45,
        visualDistortion: false,
        audioDistortion: true,
        description: 'An overwhelming sense of dread washes over you...',
      },
    ];

    if (fearLevel > 75) {
      effects.push({
        type: 'madness',
        severity: 5,
        duration: 60,
        visualDistortion: true,
        audioDistortion: true,
        description: 'Reality itself seems to fracture around you...',
      });
    }

    const effect = effects[Math.floor(Math.random() * effects.length)];
    res.json({ effect });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
