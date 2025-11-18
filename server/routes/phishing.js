import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authenticateToken } from '../middleware/auth.js';
import { generatePhishingEmail } from '../services/phishingGenerator.js';

const router = express.Router();

router.get('/challenge', authenticateToken, async (req, res) => {
  try {
    const difficulty = req.query.difficulty || 'medium';
    const email = await generatePhishingEmail(difficulty);
    res.json(email);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate challenge' });
  }
});

router.post('/submit', authenticateToken, (req, res) => {
  try {
    const { emailId, isPhishing } = req.body;
    
    // In production, retrieve the actual email from database
    // For now, simulate validation
    const correct = Math.random() > 0.5; // Placeholder logic
    
    res.json({
      correct: correct === isPhishing,
      message: correct === isPhishing
        ? 'Great job! You correctly identified this email.'
        : 'Not quite. Review the indicators to improve your detection skills.',
      points: correct === isPhishing ? 10 : 0,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit answer' });
  }
});

export default router;
