/**
 * HauntHub Challenge Routes
 * ===========================
 * Central challenge management system that integrates with AI service
 */

import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { z } from 'zod';
import axios from 'axios';

const router = express.Router();

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// ============================================================================
// VALIDATION SCHEMAS
// ============================================================================

const fetchChallengesSchema = z.object({
  roomId: z.enum([
    'entrance',
    'phishing-parlor',
    'anomaly-attic',
    'password-crypt',
    'network-dungeon',
    'social-engineering-chamber',
    'crypto-vault',
    'web-security-lab',
    'wireless-tower',
    'redteam-arena'
  ])
});

const submitChallengeSchema = z.object({
  challengeId: z.string().uuid(),
  answer: z.union([
    z.string(),
    z.array(z.string()),
    z.record(z.any())
  ]),
  timeSpent: z.number().min(0),
  hintsUsed: z.number().min(0).default(0)
});

const generateChallengeSchema = z.object({
  type: z.enum([
    'phishing-detection',
    'anomaly-detection',
    'password-cracking',
    'network-analysis',
    'social-engineering',
    'cryptography',
    'web-exploitation',
    'wireless-security',
    'red-team'
  ]),
  difficulty: z.enum(['easy', 'medium', 'hard', 'expert']),
  context: z.record(z.any()).optional()
});

// ============================================================================
// IN-MEMORY CHALLENGE STORAGE (Replace with DB in production)
// ============================================================================

const challengeStore = new Map();
const userProgress = new Map();

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

async function callAIService(endpoint, data) {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}${endpoint}`, data, {
      timeout: 30000,
      headers: { 'Content-Type': 'application/json' }
    });
    return response.data;
  } catch (error) {
    console.error(`AI Service error (${endpoint}):`, error.message);
    throw new Error(`AI service unavailable: ${error.message}`);
  }
}

function calculateScore(challenge, answer, timeSpent, hintsUsed) {
  let baseScore = challenge.points || 100;
  
  // Time bonus (faster = more points)
  const timeLimit = challenge.timeLimit || 300;
  const timeFactor = Math.max(0, 1 - (timeSpent / timeLimit));
  const timeBonus = Math.floor(baseScore * 0.3 * timeFactor);
  
  // Hint penalty
  const hintPenalty = hintsUsed * 10;
  
  // Difficulty multiplier
  const difficultyMultipliers = {
    easy: 1.0,
    medium: 1.5,
    hard: 2.0,
    expert: 3.0
  };
  const multiplier = difficultyMultipliers[challenge.difficulty] || 1.0;
  
  const finalScore = Math.max(0, Math.floor((baseScore + timeBonus - hintPenalty) * multiplier));
  
  return {
    score: finalScore,
    breakdown: {
      base: baseScore,
      timeBonus,
      hintPenalty,
      multiplier,
      final: finalScore
    }
  };
}

function validateAnswer(challenge, answer) {
  // Challenge-specific validation logic
  switch (challenge.type) {
    case 'phishing-detection':
      return validatePhishingAnswer(challenge, answer);
    
    case 'anomaly-detection':
      return validateAnomalyAnswer(challenge, answer);
    
    case 'password-cracking':
      return validatePasswordAnswer(challenge, answer);
    
    case 'network-analysis':
      return validateNetworkAnswer(challenge, answer);
    
    case 'social-engineering':
      return validateSocialEngAnswer(challenge, answer);
    
    default:
      return { correct: false, feedback: 'Unknown challenge type' };
  }
}

function validatePhishingAnswer(challenge, answer) {
  const email = challenge.email;
  const userAnswer = answer.isPhishing;
  const correct = userAnswer === email.isPhishing;
  
  let feedback = correct
    ? '✅ Correct! You identified this email correctly.'
    : '❌ Incorrect. Review the indicators.';
  
  // Check if user identified correct indicators
  if (correct && userAnswer === true && answer.indicators) {
    const correctIndicators = email.indicators || [];
    const matchedIndicators = answer.indicators.filter(i => 
      correctIndicators.some(ci => ci.toLowerCase().includes(i.toLowerCase()))
    );
    
    if (matchedIndicators.length >= correctIndicators.length * 0.5) {
      feedback += ' You also identified key red flags!';
    }
  }
  
  return {
    correct,
    feedback,
    explanation: email.isPhishing 
      ? `This was phishing. Red flags: ${email.indicators?.join(', ')}`
      : 'This was a legitimate email with no red flags.'
  };
}

function validateAnomalyAnswer(challenge, answer) {
  const selectedAnomalies = answer.anomalies || [];
  const actualAnomalies = challenge.trafficData
    .filter(t => t.isAnomaly)
    .map(t => t.id || t.timestamp);
  
  const correctCount = selectedAnomalies.filter(id => 
    actualAnomalies.includes(id)
  ).length;
  
  const accuracy = actualAnomalies.length > 0 
    ? correctCount / actualAnomalies.length 
    : 0;
  
  const correct = accuracy >= 0.8; // 80% accuracy required
  
  return {
    correct,
    feedback: correct
      ? `✅ Excellent! You found ${correctCount}/${actualAnomalies.length} anomalies.`
      : `❌ You found ${correctCount}/${actualAnomalies.length} anomalies. Keep looking!`,
    explanation: `Anomalies detected: ${actualAnomalies.length}`
  };
}

function validatePasswordAnswer(challenge, answer) {
  const userPassword = answer.password?.toLowerCase();
  const actualPassword = challenge.plaintext?.toLowerCase();
  
  const correct = userPassword === actualPassword;
  
  return {
    correct,
    feedback: correct
      ? '✅ Password cracked successfully!'
      : '❌ Incorrect password. Use the hints!',
    explanation: correct 
      ? `The password was: ${challenge.plaintext}`
      : 'Try analyzing the hints more carefully.'
  };
}

function validateNetworkAnswer(challenge, answer) {
  const userAnswer = typeof answer === 'string' ? answer : answer.answer;
  const correctAnswer = challenge.correctAnswer;
  
  let correct = false;
  
  if (Array.isArray(correctAnswer)) {
    correct = correctAnswer.some(ca => 
      userAnswer.toLowerCase().includes(ca.toLowerCase())
    );
  } else {
    correct = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
  }
  
  return {
    correct,
    feedback: correct
      ? '✅ Correct analysis!'
      : '❌ Incorrect. Review the packet data.',
    explanation: `The correct answer was: ${correctAnswer}`
  };
}

function validateSocialEngAnswer(challenge, answer) {
  const selectedChoice = answer.choiceId;
  const choice = challenge.scenario.choices.find(c => c.id === selectedChoice);
  
  if (!choice) {
    return {
      correct: false,
      feedback: '❌ Invalid choice',
      explanation: 'Please select a valid response.'
    };
  }
  
  return {
    correct: choice.isSecure,
    feedback: choice.isSecure
      ? '✅ Good choice! You avoided the manipulation.'
      : '❌ That response was vulnerable.',
    explanation: choice.explanation
  };
}

// ============================================================================
// ROUTES
// ============================================================================

/**
 * GET /api/challenges/:roomId
 * Fetch all challenges for a specific room
 */
router.get('/:roomId', authenticateToken, async (req, res) => {
  try {
    const { roomId } = req.params;
    
    // Validate room ID
    const validation = fetchChallengesSchema.safeParse({ roomId });
    if (!validation.success) {
      return res.status(400).json({ error: 'Invalid room ID' });
    }
    
    // Get challenges for this room (from DB or cache)
    const roomChallenges = Array.from(challengeStore.values())
      .filter(c => c.roomId === roomId);
    
    // If no challenges exist, generate some
    if (roomChallenges.length === 0) {
      // This would typically be pre-generated and stored in DB
      return res.json({ challenges: [] });
    }
    
    res.json({ challenges: roomChallenges });
    
  } catch (error) {
    console.error('Error fetching challenges:', error);
    res.status(500).json({ error: 'Failed to fetch challenges' });
  }
});

/**
 * GET /api/challenges/single/:challengeId
 * Fetch a specific challenge by ID
 */
router.get('/single/:challengeId', authenticateToken, async (req, res) => {
  try {
    const { challengeId } = req.params;
    
    const challenge = challengeStore.get(challengeId);
    
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    res.json({ challenge });
    
  } catch (error) {
    console.error('Error fetching challenge:', error);
    res.status(500).json({ error: 'Failed to fetch challenge' });
  }
});

/**
 * POST /api/challenges/generate
 * Generate a new challenge using AI service
 */
router.post('/generate', authenticateToken, async (req, res) => {
  try {
    const validation = generateChallengeSchema.safeParse(req.body);
    
    if (!validation.success) {
      return res.status(400).json({ 
        error: 'Invalid request', 
        details: validation.error.errors 
      });
    }
    
    const { type, difficulty, context } = validation.data;
    
    // Map challenge type to AI service endpoint
    let aiEndpoint;
    let aiPayload = { difficulty, ...context };
    
    switch (type) {
      case 'phishing-detection':
        aiEndpoint = '/generate-phishing';
        break;
      case 'anomaly-detection':
        aiEndpoint = '/generate-anomaly';
        break;
      case 'password-cracking':
        aiEndpoint = '/generate-password';
        break;
      case 'social-engineering':
        aiEndpoint = '/generate-social-eng';
        break;
      default:
        return res.status(400).json({ error: 'Challenge type not yet supported' });
    }
    
    // Call AI service
    const aiResponse = await callAIService(aiEndpoint, aiPayload);
    
    if (!aiResponse.success) {
      throw new Error(aiResponse.error || 'AI generation failed');
    }
    
    // Create challenge object
    const challenge = {
      id: crypto.randomUUID(),
      type,
      difficulty,
      ...aiResponse.data,
      createdAt: Date.now(),
      createdBy: req.user.userId
    };
    
    // Store challenge
    challengeStore.set(challenge.id, challenge);
    
    res.json({ 
      success: true, 
      challenge,
      message: 'Challenge generated successfully'
    });
    
  } catch (error) {
    console.error('Error generating challenge:', error);
    res.status(500).json({ 
      error: 'Failed to generate challenge',
      details: error.message
    });
  }
});

/**
 * POST /api/challenges/submit
 * Submit an answer to a challenge
 */
router.post('/submit', authenticateToken, async (req, res) => {
  try {
    const validation = submitChallengeSchema.safeParse(req.body);
    
    if (!validation.success) {
      return res.status(400).json({ 
        error: 'Invalid submission', 
        details: validation.error.errors 
      });
    }
    
    const { challengeId, answer, timeSpent, hintsUsed } = validation.data;
    const userId = req.user.userId;
    
    // Get challenge
    const challenge = challengeStore.get(challengeId);
    
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    // Validate answer
    const validation_result = validateAnswer(challenge, answer);
    
    // Calculate score
    const scoreResult = calculateScore(challenge, answer, timeSpent, hintsUsed);
    
    // Calculate rewards
    const soulPointsEarned = validation_result.correct ? scoreResult.score : 0;
    const xpEarned = validation_result.correct 
      ? Math.floor(scoreResult.score * 1.5) 
      : Math.floor(scoreResult.score * 0.1);
    
    // Store progress (in production, save to DB)
    const progressKey = `${userId}-${challengeId}`;
    userProgress.set(progressKey, {
      userId,
      challengeId,
      correct: validation_result.correct,
      score: scoreResult.score,
      timeSpent,
      hintsUsed,
      submittedAt: Date.now()
    });
    
    // Return result
    res.json({
      result: {
        correct: validation_result.correct,
        score: scoreResult.score,
        feedback: validation_result.feedback,
        explanation: validation_result.explanation,
        soulPointsEarned,
        xpEarned,
        scoreBreakdown: scoreResult.breakdown
      }
    });
    
  } catch (error) {
    console.error('Error submitting challenge:', error);
    res.status(500).json({ error: 'Failed to submit challenge' });
  }
});

/**
 * POST /api/challenges/hint
 * Request a hint for a challenge
 */
router.post('/hint', authenticateToken, async (req, res) => {
  try {
    const { challengeId, hintIndex } = req.body;
    
    const challenge = challengeStore.get(challengeId);
    
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    if (!challenge.hints || hintIndex >= challenge.hints.length) {
      return res.status(404).json({ error: 'Hint not available' });
    }
    
    const hint = challenge.hints[hintIndex];
    
    res.json({ hint });
    
  } catch (error) {
    console.error('Error fetching hint:', error);
    res.status(500).json({ error: 'Failed to fetch hint' });
  }
});

export default router;
