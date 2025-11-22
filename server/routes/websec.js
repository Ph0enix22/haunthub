import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { getQuests, getChallenge, validateAnswer } from '../services/webSecGenerator.js';

const router = express.Router();

// Store user progress
const userProgress = new Map();

// Get all quests
router.get('/quests', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const progress = userProgress.get(userId) || { completed: new Set(), score: 0 };
    
    const quests = getQuests().map(quest => ({
      ...quest,
      completed: progress.completed.has(quest.id)
    }));
    
    res.json({
      quests,
      score: progress.score,
      completed: progress.completed.size
    });
  } catch (error) {
    console.error('Get quests error:', error);
    res.status(500).json({ error: 'Failed to get quests' });
  }
});

// Get challenge for a quest
router.get('/challenge/:questId', authenticateToken, (req, res) => {
  try {
    const { questId } = req.params;
    const challenge = getChallenge(questId);
    
    if (!challenge) {
      return res.status(404).json({ error: 'Quest not found' });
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
    const { challengeId, questId, selectedAnswer } = req.body;
    
    const result = validateAnswer(challengeId, questId, selectedAnswer);
    
    // Update user progress
    if (result.correct) {
      const progress = userProgress.get(userId) || { completed: new Set(), score: 0 };
      progress.completed.add(questId);
      progress.score += result.points;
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
    const progress = userProgress.get(userId) || { completed: new Set(), score: 0 };
    
    res.json({
      totalCompleted: progress.completed.size,
      totalScore: progress.score,
      completedQuests: Array.from(progress.completed)
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

export default router;
