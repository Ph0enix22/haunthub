import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { 
  getSocialEngScenario, 
  validateSocialEngResponse,
  getScenarioStats,
  getScenarioTypes
} from '../services/socialEngGenerator.js';

const router = express.Router();

// Store user statistics
const userStats = new Map();

// Store active scenarios
const activeScenarios = new Map();

// Get a new social engineering scenario
router.get('/scenario', authenticateToken, (req, res) => {
  try {
    const scenario = getSocialEngScenario();
    
    activeScenarios.set(scenario.id, {
      ...scenario,
      startTime: Date.now()
    });
    
    // Clean up old scenarios (older than 10 minutes)
    const tenMinutesAgo = Date.now() - 10 * 60 * 1000;
    for (const [id, data] of activeScenarios.entries()) {
      if (data.startTime < tenMinutesAgo) {
        activeScenarios.delete(id);
      }
    }
    
    res.json(scenario);
  } catch (error) {
    console.error('Social engineering scenario error:', error);
    res.status(500).json({ error: 'Failed to generate scenario' });
  }
});

// Submit response to social engineering scenario
router.post('/submit', authenticateToken, (req, res) => {
  try {
    const { scenarioId, selectedOption, timeElapsed } = req.body;
    const userId = req.user.id;
    
    const scenario = activeScenarios.get(scenarioId);
    if (!scenario) {
      return res.status(404).json({ error: 'Scenario not found or expired' });
    }
    
    const result = validateSocialEngResponse(scenarioId, selectedOption, timeElapsed);
    
    // Update user statistics
    if (!userStats.has(userId)) {
      userStats.set(userId, {
        totalAttempts: 0,
        correctAnswers: 0,
        totalPoints: 0,
        bestStreak: 0,
        currentStreak: 0,
        averageTime: 0,
        totalTime: 0,
        byType: {},
        byDifficulty: {}
      });
    }
    
    const stats = userStats.get(userId);
    stats.totalAttempts++;
    stats.totalTime += timeElapsed;
    stats.averageTime = Math.round(stats.totalTime / stats.totalAttempts);
    
    if (result.correct) {
      stats.correctAnswers++;
      stats.totalPoints += result.points;
      stats.currentStreak++;
      stats.bestStreak = Math.max(stats.bestStreak, stats.currentStreak);
    } else {
      stats.currentStreak = 0;
    }
    
    // Track by type
    const type = result.scenarioType;
    if (!stats.byType[type]) {
      stats.byType[type] = { attempts: 0, correct: 0 };
    }
    stats.byType[type].attempts++;
    if (result.correct) {
      stats.byType[type].correct++;
    }
    
    // Track by difficulty
    const difficulty = result.difficulty;
    if (!stats.byDifficulty[difficulty]) {
      stats.byDifficulty[difficulty] = { attempts: 0, correct: 0 };
    }
    stats.byDifficulty[difficulty].attempts++;
    if (result.correct) {
      stats.byDifficulty[difficulty].correct++;
    }
    
    // Clean up the scenario
    activeScenarios.delete(scenarioId);
    
    res.json({
      ...result,
      currentStreak: stats.currentStreak,
      bestStreak: stats.bestStreak
    });
  } catch (error) {
    console.error('Social engineering submit error:', error);
    res.status(500).json({ error: 'Failed to process response' });
  }
});

// Get user statistics
router.get('/stats', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const stats = userStats.get(userId) || {
      totalAttempts: 0,
      correctAnswers: 0,
      totalPoints: 0,
      bestStreak: 0,
      currentStreak: 0,
      averageTime: 0,
      byType: {},
      byDifficulty: {}
    };
    
    const successRate = stats.totalAttempts > 0 
      ? Math.round((stats.correctAnswers / stats.totalAttempts) * 100)
      : 0;
    
    res.json({
      ...stats,
      successRate
    });
  } catch (error) {
    console.error('Social engineering stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get scenario information
router.get('/info', authenticateToken, (req, res) => {
  try {
    const stats = getScenarioStats();
    const types = getScenarioTypes();
    
    res.json({
      scenarioStats: stats,
      types
    });
  } catch (error) {
    console.error('Social engineering info error:', error);
    res.status(500).json({ error: 'Failed to fetch information' });
  }
});

// Reset user statistics (for testing)
router.post('/reset-stats', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    userStats.delete(userId);
    
    res.json({ message: 'Statistics reset successfully' });
  } catch (error) {
    console.error('Social engineering reset error:', error);
    res.status(500).json({ error: 'Failed to reset statistics' });
  }
});

export default router;
