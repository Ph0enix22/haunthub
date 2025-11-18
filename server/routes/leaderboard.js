import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { users } from '../db/mockData.js';

const router = express.Router();

router.get('/', authenticateToken, (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    
    const leaderboard = users
      .map(({ password, ...user }) => user)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((user, index) => ({
        rank: index + 1,
        userId: user.id,
        userName: user.name,
        score: user.score,
        level: user.level,
      }));
    
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

export default router;
