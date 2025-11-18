import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { generateNetworkAnomaly } from '../services/networkGenerator.js';

const router = express.Router();

router.get('/anomaly', authenticateToken, async (req, res) => {
  try {
    const anomaly = await generateNetworkAnomaly();
    res.json(anomaly);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate anomaly' });
  }
});

router.post('/analyze', authenticateToken, (req, res) => {
  try {
    const { anomalyId, isAnomaly } = req.body;
    
    // Placeholder validation logic
    const correct = Math.random() > 0.5;
    
    res.json({
      correct: correct === isAnomaly,
      message: correct === isAnomaly
        ? 'Excellent analysis! You correctly identified the traffic pattern.'
        : 'Incorrect. Study the traffic patterns more carefully.',
      points: correct === isAnomaly ? 15 : 0,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to analyze traffic' });
  }
});

export default router;
