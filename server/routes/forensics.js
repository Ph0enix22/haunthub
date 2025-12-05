import express from 'express';
import { generateForensicsCase, getForensicsCaseById, listForensicsCases } from '../services/forensicsGenerator.js';

const router = express.Router();

// Get a new forensics case
router.get('/case', (req, res) => {
  try {
    const { difficulty = 'medium' } = req.query;
    const forensicsCase = generateForensicsCase(difficulty);
    
    res.json({
      success: true,
      case: forensicsCase
    });
  } catch (error) {
    console.error('Error generating forensics case:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate forensics case'
    });
  }
});

// Get a specific case by ID
router.get('/case/:caseId', (req, res) => {
  try {
    const { caseId } = req.params;
    const forensicsCase = getForensicsCaseById(caseId);
    
    if (!forensicsCase) {
      return res.status(404).json({
        success: false,
        error: 'Case not found'
      });
    }
    
    res.json({
      success: true,
      case: forensicsCase
    });
  } catch (error) {
    console.error('Error fetching forensics case:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch forensics case'
    });
  }
});

// List all available cases
router.get('/cases', (req, res) => {
  try {
    const cases = listForensicsCases();
    
    res.json({
      success: true,
      cases
    });
  } catch (error) {
    console.error('Error listing forensics cases:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to list forensics cases'
    });
  }
});

// Submit answer for validation
router.post('/validate', (req, res) => {
  try {
    const { caseId, questionIndex, answer } = req.body;
    
    // In a real implementation, you'd validate against stored case data
    // For now, we'll return a simple validation response
    res.json({
      success: true,
      correct: true, // This should be validated against the actual answer
      message: 'Answer validated'
    });
  } catch (error) {
    console.error('Error validating answer:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to validate answer'
    });
  }
});

// Analyze evidence (bonus feature)
router.post('/analyze', (req, res) => {
  try {
    const { evidenceId, analysisType } = req.body;
    
    // Simulate evidence analysis
    const analysis = {
      evidenceId,
      analysisType,
      findings: [
        'Suspicious patterns detected',
        'Timestamp correlation found',
        'Potential IOC identified'
      ],
      confidence: Math.floor(Math.random() * 30) + 70,
      timestamp: new Date().toISOString()
    };
    
    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    console.error('Error analyzing evidence:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze evidence'
    });
  }
});

export default router;
