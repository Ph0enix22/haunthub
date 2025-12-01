/**
 * HauntHub Progress Routes
 * =========================
 * Track user progress, soul points, and achievements
 */

import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { z } from 'zod';

const router = express.Router();

// ============================================================================
// IN-MEMORY STORAGE (Replace with PostgreSQL in production)
// ============================================================================

const userProgressStore = new Map();
const userStatsStore = new Map();

// ============================================================================
// VALIDATION SCHEMAS
// ============================================================================

const syncProgressSchema = z.object({
  stats: z.object({
    soulPoints: z.number(),
    level: z.number(),
    experiencePoints: z.number(),
    totalChallengesCompleted: z.number(),
    totalTimeSpent: z.number(),
    accuracy: z.number(),
    streak: z.number()
  }),
  rooms: z.record(z.object({
    id: z.string(),
    unlocked: z.boolean(),
    visited: z.boolean(),
    completionPercentage: z.number(),
    challenges: z.array(z.object({
      roomId: z.string(),
      challengeId: z.string(),
      completed: z.boolean(),
      score: z.number(),
      attempts: z.number(),
      timeSpent: z.number(),
      completedAt: z.number().optional()
    }))
  })),
  inventory: z.array(z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    icon: z.string(),
    acquiredAt: z.number()
  }))
});

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function initializeUserStats(userId) {
  return {
    userId,
    soulPoints: 0,
    level: 1,
    experiencePoints: 0,
    totalChallengesCompleted: 0,
    totalTimeSpent: 0,
    accuracy: 100,
    streak: 0,
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
}

function getUserStats(userId) {
  if (!userStatsStore.has(userId)) {
    userStatsStore.set(userId, initializeUserStats(userId));
  }
  return userStatsStore.get(userId);
}

// ============================================================================
// ROUTES
// ============================================================================

/**
 * GET /api/progress
 * Get current user's progress
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const stats = getUserStats(userId);
    const progress = userProgressStore.get(userId) || {
      rooms: {},
      inventory: [],
      achievements: []
    };
    
    res.json({
      stats,
      progress
    });
    
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

/**
 * POST /api/progress/sync
 * Sync progress from client (Zustand store)
 */
router.post('/sync', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const validation = syncProgressSchema.safeParse(req.body);
    
    if (!validation.success) {
      return res.status(400).json({ 
        error: 'Invalid progress data', 
        details: validation.error.errors 
      });
    }
    
    const { stats, rooms, inventory } = validation.data;
    
    // Update stats
    userStatsStore.set(userId, {
      ...stats,
      userId,
      updatedAt: Date.now()
    });
    
    // Update progress
    userProgressStore.set(userId, {
      rooms,
      inventory,
      updatedAt: Date.now()
    });
    
    res.json({ 
      success: true, 
      message: 'Progress synced successfully' 
    });
    
  } catch (error) {
    console.error('Error syncing progress:', error);
    res.status(500).json({ error: 'Failed to sync progress' });
  }
});

/**
 * POST /api/progress/soul-points
 * Add soul points to user
 */
router.post('/soul-points', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { points, reason } = req.body;
    
    if (typeof points !== 'number' || points < 0) {
      return res.status(400).json({ error: 'Invalid points value' });
    }
    
    const stats = getUserStats(userId);
    stats.soulPoints += points;
    stats.updatedAt = Date.now();
    
    userStatsStore.set(userId, stats);
    
    res.json({ 
      success: true, 
      soulPoints: stats.soulPoints,
      added: points,
      reason 
    });
    
  } catch (error) {
    console.error('Error adding soul points:', error);
    res.status(500).json({ error: 'Failed to add soul points' });
  }
});

/**
 * GET /api/progress/leaderboard
 * Get global leaderboard
 */
router.get('/leaderboard', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const sortBy = req.query.sortBy || 'soulPoints';
    
    // Get all user stats
    const allStats = Array.from(userStatsStore.values());
    
    // Sort by requested field
    allStats.sort((a, b) => {
      if (sortBy === 'soulPoints') return b.soulPoints - a.soulPoints;
      if (sortBy === 'level') return b.level - a.level;
      if (sortBy === 'accuracy') return b.accuracy - a.accuracy;
      return b.experiencePoints - a.experiencePoints;
    });
    
    // Limit results
    const leaderboard = allStats.slice(0, limit).map((stats, index) => ({
      rank: index + 1,
      userId: stats.userId,
      username: stats.username || 'Anonymous Ghost',
      soulPoints: stats.soulPoints,
      level: stats.level,
      accuracy: stats.accuracy,
      challengesCompleted: stats.totalChallengesCompleted
    }));
    
    res.json({ leaderboard });
    
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

/**
 * GET /api/progress/stats/:userId
 * Get specific user's public stats
 */
router.get('/stats/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const stats = userStatsStore.get(userId);
    
    if (!stats) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Return public stats only
    res.json({
      userId: stats.userId,
      username: stats.username || 'Anonymous Ghost',
      level: stats.level,
      soulPoints: stats.soulPoints,
      challengesCompleted: stats.totalChallengesCompleted,
      accuracy: stats.accuracy
    });
    
  } catch (error) {
    console.error('Error fetching user stats:', error);
    res.status(500).json({ error: 'Failed to fetch user stats' });
  }
});

/**
 * POST /api/progress/unlock-room
 * Unlock a room for user
 */
router.post('/unlock-room', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { roomId } = req.body;
    
    if (!roomId) {
      return res.status(400).json({ error: 'Room ID required' });
    }
    
    const progress = userProgressStore.get(userId) || { rooms: {}, inventory: [] };
    
    if (!progress.rooms[roomId]) {
      progress.rooms[roomId] = {
        id: roomId,
        unlocked: false,
        visited: false,
        completionPercentage: 0,
        challenges: []
      };
    }
    
    progress.rooms[roomId].unlocked = true;
    progress.updatedAt = Date.now();
    
    userProgressStore.set(userId, progress);
    
    res.json({ 
      success: true, 
      message: `Room ${roomId} unlocked`,
      room: progress.rooms[roomId]
    });
    
  } catch (error) {
    console.error('Error unlocking room:', error);
    res.status(500).json({ error: 'Failed to unlock room' });
  }
});

export default router;
