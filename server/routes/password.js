import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { 
  analyzePassword, 
  generateStrongPassword,
  getPasswordChallenge 
} from '../services/passwordAnalyzer.js';

const router = express.Router();

// Store challenges temporarily (in production, use database)
const activeChallenges = new Map();

router.post('/analyze', authenticateToken, (req, res) => {
  try {
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({ error: 'Password is required' });
    }
    
    const analysis = analyzePassword(password);
    res.json(analysis);
  } catch (error) {
    console.error('Password analysis error:', error);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

router.get('/generate', authenticateToken, (req, res) => {
  try {
    const length = parseInt(req.query.length) || 16;
    const password = generateStrongPassword(length);
    const analysis = analyzePassword(password);
    
    res.json({
      password,
      analysis,
    });
  } catch (error) {
    console.error('Password generation error:', error);
    res.status(500).json({ error: 'Generation failed' });
  }
});

router.get('/challenge', authenticateToken, (req, res) => {
  try {
    const challenge = getPasswordChallenge();
    activeChallenges.set(challenge.id, challenge);
    
    // Remove isWeak from response (user shouldn't see the answer)
    const { isWeak, reason, ...challengeData } = challenge;
    res.json(challengeData);
  } catch (error) {
    console.error('Challenge generation error:', error);
    res.status(500).json({ error: 'Failed to generate challenge' });
  }
});

router.post('/submit', authenticateToken, (req, res) => {
  try {
    const { challengeId, isWeak } = req.body;
    
    const challenge = activeChallenges.get(challengeId);
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    const correct = challenge.isWeak === isWeak;
    
    res.json({
      correct,
      message: correct
        ? 'Excellent! You correctly identified the password strength.'
        : 'Not quite. Review the password characteristics more carefully.',
      reason: challenge.reason,
      actualAnswer: challenge.isWeak ? 'Weak' : 'Strong',
      points: correct ? 12 : 0,
    });
    
    // Clean up
    activeChallenges.delete(challengeId);
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ error: 'Submission failed' });
  }
});

export default router;
