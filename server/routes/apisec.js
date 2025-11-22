import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { getLevels, getChallenge, validateAnswer } from '../services/apiSecGenerator.js';

const router = express.Router();

// Store user progress
const userProgress = new Map();

// Get all levels
router.get('/levels', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const progress = userProgress.get(userId) || { completed: new Set(), score: 0, stars: 0 };
    
    const levels = getLevels().map(level => ({
      ...level,
      completed: progress.completed.has(level.id),
      stars: progress.levelStars?.[level.id] || 0
    }));
    
    res.json({
      levels,
      score: progress.score,
      stars: progress.stars
    });
  } catch (error) {
    console.error('Get levels error:', error);
    res.status(500).json({ error: 'Failed to get levels' });
  }
});

// Get challenge for a level
router.get('/challenge/:levelId', authenticateToken, (req, res) => {
  try {
    const { levelId } = req.params;
    const challenge = getChallenge(levelId);
    
    if (!challenge) {
      return res.status(404).json({ error: 'Level not found' });
    }
    
    res.json({ challenge });
  } catch (error) {
    console.error('Get challenge error:', error);
    res.status(500).json({ error: 'Failed to get challenge' });
  }
});

// Submit answer
router.post('/submit', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const { challengeId, levelId, selectedAnswer } = req.body;
    
    const result = validateAnswer(challengeId, levelId, selectedAnswer);
    
    // Update user progress
    if (result.correct) {
      const progress = userProgress.get(userId) || { 
        completed: new Set(), 
        score: 0, 
        stars: 0,
        levelStars: {}
      };
      
      progress.completed.add(levelId);
      progress.score += result.points;
      progress.stars += result.stars;
      progress.levelStars[levelId] = Math.max(progress.levelStars[levelId] || 0, result.stars);
      
      userProgress.set(userId, progress);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Submit answer error:', error);
    res.status(500).json({ error: 'Failed to submit answer' });
  }
});

// Get user stats
router.get('/stats', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const progress = userProgress.get(userId) || { completed: new Set(), score: 0, stars: 0 };
    
    res.json({
      totalCompleted: progress.completed.size,
      totalScore: progress.score,
      totalStars: progress.stars,
      completedLevels: Array.from(progress.completed)
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

export default router;
