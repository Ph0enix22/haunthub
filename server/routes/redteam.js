import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { 
  getRedTeamScenario, 
  getBlueTeamScenario,
  validateRedTeamAction,
  validateBlueTeamAction
} from '../services/redTeamGenerator.js';

const router = express.Router();

// Store active scenarios
const activeScenarios = new Map();

// Get Red Team attack scenario
router.get('/scenario/red', authenticateToken, (req, res) => {
  try {
    const difficulty = req.query.difficulty || 'medium';
    const scenario = getRedTeamScenario(difficulty);
    
    activeScenarios.set(scenario.id, {
      ...scenario,
      startTime: Date.now(),
      currentStep: 0
    });
    
    res.json({
      scenario: {
        id: scenario.id,
        name: scenario.name,
        description: scenario.description,
        difficulty: scenario.difficulty,
        totalSteps: scenario.steps.length,
        currentStep: scenario.steps[0],
        points: scenario.points.red
      }
    });
  } catch (error) {
    console.error('Red Team scenario error:', error);
    res.status(500).json({ error: 'Failed to generate scenario' });
  }
});

// Submit Red Team action
router.post('/scenario/red/submit', authenticateToken, (req, res) => {
  try {
    const { scenarioId, action, step } = req.body;
    
    const scenario = activeScenarios.get(scenarioId);
    if (!scenario) {
      return res.status(404).json({ error: 'Scenario not found' });
    }
    
    const result = validateRedTeamAction(scenarioId, step, action);
    
    if (result.valid) {
      scenario.currentStep = result.nextStep;
      activeScenarios.set(scenarioId, scenario);
    }
    
    const timeElapsed = Math.floor((Date.now() - scenario.startTime) / 1000);
    const speedBonus = timeElapsed < 60 ? 10 : 0;
    
    const response = {
      success: result.valid,
      message: result.message,
      nextStep: result.nextStep < scenario.steps.length ? scenario.steps[result.nextStep] : null,
      points: result.completed ? scenario.points.red + speedBonus : 0,
      speedBonus,
      timeElapsed,
      hint: result.valid ? null : scenario.steps[step]?.hint
    };
    
    res.json(response);
    
    if (result.completed) {
      activeScenarios.delete(scenarioId);
    }
  } catch (error) {
    console.error('Red Team action error:', error);
    res.status(500).json({ error: 'Failed to process action' });
  }
});

// Get Blue Team defense scenario
router.get('/scenario/blue', authenticateToken, (req, res) => {
  try {
    const scenario = getBlueTeamScenario();
    
    activeScenarios.set(scenario.id, {
      ...scenario,
      startTime: Date.now()
    });
    
    res.json({
      scenario: scenario
    });
  } catch (error) {
    console.error('Blue Team scenario error:', error);
    res.status(500).json({ error: 'Failed to generate scenario' });
  }
});

// Submit Blue Team defense
router.post('/scenario/blue/submit', authenticateToken, (req, res) => {
  try {
    const { scenarioId, actions } = req.body;
    
    const scenario = activeScenarios.get(scenarioId);
    if (!scenario) {
      return res.status(404).json({ error: 'Scenario not found' });
    }
    
    const result = validateBlueTeamAction(scenarioId, actions);
    
    const timeElapsed = Math.floor((Date.now() - scenario.startTime) / 1000);
    const speedBonus = timeElapsed < 90 ? 15 : 0;
    const totalPoints = Math.floor((result.score / 100) * 60) + speedBonus;
    
    res.json({
      success: result.score >= 60,
      score: result.score,
      scorePercent: result.score,
      points: totalPoints,
      speedBonus,
      timeElapsed,
      correctActions: result.correctActions,
      message: result.score >= 80 ? 'Excellent defense!' : 
               result.score >= 60 ? 'Good defense!' : 
               'Defense needs improvement'
    });
    
    activeScenarios.delete(scenarioId);
  } catch (error) {
    console.error('Blue Team defense error:', error);
    res.status(500).json({ error: 'Failed to process defense' });
  }
});

export default router;
