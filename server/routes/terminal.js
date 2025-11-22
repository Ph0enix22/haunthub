import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import terminalSimulator from '../services/terminalSimulator.js';

const router = express.Router();

// Execute terminal command
router.post('/execute', authenticateToken, (req, res) => {
  try {
    const { command, currentPath } = req.body;
    
    if (!command) {
      return res.status(400).json({ error: 'Command is required' });
    }
    
    const result = terminalSimulator.executeCommand(command, currentPath || '~');
    
    res.json({
      output: result.output,
      path: result.path !== null ? result.path : currentPath,
      points: result.points || 0
    });
  } catch (error) {
    console.error('Terminal execution error:', error);
    res.status(500).json({ error: 'Command execution failed' });
  }
});

// Get filesystem structure
router.get('/filesystem', authenticateToken, (req, res) => {
  try {
    res.json({
      filesystem: terminalSimulator.fileSystem
    });
  } catch (error) {
    console.error('Filesystem error:', error);
    res.status(500).json({ error: 'Failed to get filesystem' });
  }
});

export default router;
