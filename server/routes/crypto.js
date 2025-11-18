import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { 
  getCryptoChallenge, 
  getConceptQuestion,
  decryptMessage,
  generateEncryptionExample
} from '../services/cryptoGenerator.js';

const router = express.Router();

// Store active challenges
const activeChallenges = new Map();
const activeQuestions = new Map();

// Get decryption challenge
router.get('/challenge/decrypt', authenticateToken, (req, res) => {
  try {
    const difficulty = req.query.difficulty || 'medium';
    const challenge = getCryptoChallenge(difficulty);
    
    activeChallenges.set(challenge.id, challenge);
    
    // Don't send the answer
    const { plaintext, ...challengeData } = challenge;
    res.json(challengeData);
  } catch (error) {
    console.error('Challenge generation error:', error);
    res.status(500).json({ error: 'Failed to generate challenge' });
  }
});

// Submit decryption answer
router.post('/challenge/decrypt/submit', authenticateToken, (req, res) => {
  try {
    const { challengeId, answer } = req.body;
    
    const challenge = activeChallenges.get(challengeId);
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }
    
    const correct = answer.trim().toLowerCase() === challenge.plaintext.toLowerCase();
    
    res.json({
      correct,
      message: correct
        ? 'Excellent! You successfully decrypted the message.'
        : 'Not quite. Try again or use the hint.',
      correctAnswer: challenge.plaintext,
      explanation: challenge.explanation,
      points: correct ? 18 : 0,
    });
    
    activeChallenges.delete(challengeId);
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ error: 'Submission failed' });
  }
});

// Get concept question
router.get('/challenge/concept', authenticateToken, (req, res) => {
  try {
    const difficulty = req.query.difficulty || 'medium';
    const question = getConceptQuestion(difficulty);
    
    activeQuestions.set(question.id, question);
    
    // Don't send the answer
    const { correctAnswer, explanation, ...questionData } = question;
    res.json(questionData);
  } catch (error) {
    console.error('Question generation error:', error);
    res.status(500).json({ error: 'Failed to generate question' });
  }
});

// Submit concept answer
router.post('/challenge/concept/submit', authenticateToken, (req, res) => {
  try {
    const { questionId, answer } = req.body;
    
    const question = activeQuestions.get(questionId);
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    const correct = answer === question.correctAnswer;
    
    res.json({
      correct,
      message: correct
        ? 'Correct! You understand this cryptography concept.'
        : 'Incorrect. Review the explanation to learn more.',
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      points: correct ? 15 : 0,
    });
    
    activeQuestions.delete(questionId);
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ error: 'Submission failed' });
  }
});

// Get encryption examples
router.get('/examples', authenticateToken, (req, res) => {
  try {
    const examples = generateEncryptionExample();
    res.json(examples);
  } catch (error) {
    console.error('Examples error:', error);
    res.status(500).json({ error: 'Failed to generate examples' });
  }
});

export default router;
