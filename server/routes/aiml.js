import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// In-memory storage (replace with database in production)
const userPerformance = new Map();
const userLearningPaths = new Map();

// Get adaptive difficulty recommendation
router.get('/adaptive-difficulty', authenticateToken, (req, res) => {
  try {
    const { roomId } = req.query;
    const userId = req.user.id;
    const key = `${userId}-${roomId}`;

    // Get or initialize performance history
    if (!userPerformance.has(key)) {
      userPerformance.set(key, []);
    }

    const history = userPerformance.get(key);
    
    // Calculate metrics
    const avgScore = history.length > 0 
      ? history.reduce((a, b) => a + b, 0) / history.length 
      : 50;
    
    const recentAvg = history.slice(-5).length > 0
      ? history.slice(-5).reduce((a, b) => a + b, 0) / history.slice(-5).length
      : avgScore;

    const learningRate = history.length >= 3 
      ? (recentAvg - avgScore) / history.length 
      : 0;

    const masteryLevel = Math.min(100, avgScore + learningRate * 10);

    let recommendedDifficulty = 'medium';
    if (masteryLevel < 40) recommendedDifficulty = 'easy';
    else if (masteryLevel < 65) recommendedDifficulty = 'medium';
    else if (masteryLevel < 85) recommendedDifficulty = 'hard';
    else recommendedDifficulty = 'expert';

    res.json({
      userId,
      roomId,
      currentLevel: Math.floor(masteryLevel / 10),
      performanceScore: Math.round(avgScore),
      recommendedDifficulty,
      learningRate: Math.round(learningRate * 100) / 100,
      masteryLevel: Math.round(masteryLevel),
      weakAreas: avgScore < 60 ? ['Pattern Recognition', 'Time Management'] : [],
      strongAreas: avgScore > 80 ? ['Quick Analysis', 'Accuracy'] : [],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit performance data
router.post('/performance', authenticateToken, (req, res) => {
  try {
    const { roomId, score } = req.body;
    const userId = req.user.id;
    const key = `${userId}-${roomId}`;

    if (!userPerformance.has(key)) {
      userPerformance.set(key, []);
    }

    const history = userPerformance.get(key);
    history.push(score);

    // Keep only last 20 scores
    if (history.length > 20) {
      history.shift();
    }

    res.json({ success: true, totalAttempts: history.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get personalized hints
router.get('/hints/:challengeId', authenticateToken, (req, res) => {
  try {
    const { challengeId } = req.params;
    const { difficulty = 'medium', userMastery = 50 } = req.query;

    const baseCost = userMastery > 70 ? 50 : userMastery > 40 ? 30 : 10;

    const hints = [
      {
        id: `${challengeId}-hint-1`,
        challengeId,
        hintLevel: 1,
        content: 'Look for common patterns and red flags in the data.',
        cost: baseCost,
        unlocked: false,
      },
      {
        id: `${challengeId}-hint-2`,
        challengeId,
        hintLevel: 2,
        content: 'Focus on the specific indicators mentioned in the challenge description.',
        cost: baseCost * 2,
        unlocked: false,
      },
      {
        id: `${challengeId}-hint-3`,
        challengeId,
        hintLevel: 3,
        content: 'The answer involves checking for anomalies in the protocol or behavior.',
        cost: baseCost * 4,
        unlocked: false,
      },
    ];

    res.json({ hints });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get learning path
router.get('/learning-path', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;

    const allRooms = [
      'phishing', 'password', 'network', 'malware', 'crypto',
      'websec', 'apisec', 'socialeng', 'redteam', 'wireless', 'forensics'
    ];

    const completedRooms = req.user.completedRooms || [];
    const remaining = allRooms.filter(room => !completedRooms.includes(room));

    res.json({
      userId,
      currentNode: completedRooms[completedRooms.length - 1] || 'start',
      completedNodes: completedRooms,
      recommendedNext: remaining.slice(0, 3),
      skillGaps: ['Advanced Concepts'],
      estimatedTimeToMastery: 120,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get AI insights
router.get('/insights', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const insights = [];

    // Generate sample insights based on user data
    insights.push({
      type: 'improvement',
      category: 'performance',
      message: 'You\'re improving rapidly! Keep up the momentum.',
      actionable: false,
      timestamp: new Date(),
    });

    res.json({ insights });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get predictive analytics
router.get('/analytics', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;

    res.json({
      userId,
      predictedSuccessRate: 75,
      suggestedBreakTime: undefined,
      optimalChallengeTime: '14:00 - 15:00',
      burnoutRisk: 'low',
      engagementScore: 85,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
