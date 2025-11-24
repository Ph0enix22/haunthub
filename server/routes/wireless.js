import express from 'express';
import wirelessGenerator from '../services/wirelessGenerator.js';

const router = express.Router();

// Get wireless security challenge
router.get('/challenge', (req, res) => {
  try {
    const level = parseInt(req.query.level) || 1;
    const challenge = wirelessGenerator.generateChallenge(level);
    res.json(challenge);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate challenge' });
  }
});

// Submit answer
router.post('/submit', (req, res) => {
  try {
    const { apId, isRogue, level } = req.body;
    const result = wirelessGenerator.validateAnswer(apId, isRogue, level);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to validate answer' });
  }
});

// Get wireless security tips
router.get('/tips', (req, res) => {
  const tips = [
    {
      title: 'WEP is Broken',
      description: 'WEP encryption can be cracked in minutes. Always use WPA2 or WPA3.',
      severity: 'critical'
    },
    {
      title: 'Evil Twin Attacks',
      description: 'Attackers create fake APs with legitimate-looking names to steal credentials.',
      severity: 'high'
    },
    {
      title: 'Open Networks',
      description: 'Unencrypted networks allow anyone to intercept your traffic.',
      severity: 'critical'
    },
    {
      title: 'Deauthentication Attacks',
      description: 'Attackers can force devices to disconnect and reconnect to rogue APs.',
      severity: 'high'
    },
    {
      title: 'WPA3 is Best',
      description: 'WPA3 provides the strongest wireless security with improved encryption.',
      severity: 'info'
    }
  ];
  
  res.json(tips);
});

export default router;
