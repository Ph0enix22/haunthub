import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { initializeDatabase } from './db/postgres.js';
import authRoutes from './routes/auth.js';
import phishingRoutes from './routes/phishing.js';
import networkRoutes from './routes/network.js';
import leaderboardRoutes from './routes/leaderboard.js';
import passwordRoutes from './routes/password.js';
import malwareRoutes from './routes/malware.js';
import cryptoRoutes from './routes/crypto.js';
import redteamRoutes from './routes/redteam.js';
import socialengRoutes from './routes/socialeng.js';
import terminalRoutes from './routes/terminal.js';
import websecRoutes from './routes/websec.js';
import apisecRoutes from './routes/apisec.js';
import wirelessRoutes from './routes/wireless.js';
import chatbotRoutes from './routes/chatbot.js';
import challengesRoutes from './routes/challenges.js';
import progressRoutes from './routes/progress.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Basic rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000
});
app.use('/api/', limiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/phishing', phishingRoutes);
app.use('/api/network', networkRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/password', passwordRoutes);
app.use('/api/malware', malwareRoutes);
app.use('/api/crypto', cryptoRoutes);
app.use('/api/redteam', redteamRoutes);
app.use('/api/socialeng', socialengRoutes);
app.use('/api/terminal', terminalRoutes);
app.use('/api/websec', websecRoutes);
app.use('/api/apisec', apisecRoutes);
app.use('/api/wireless', wirelessRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/challenges', challengesRoutes);
app.use('/api/progress', progressRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// Initialize database and start server
async function startServer() {
  try {
    // Initialize database schema
    if (process.env.DATABASE_URL) {
      await initializeDatabase();
    } else {
      console.log('⚠️  No DATABASE_URL found, using file storage');
    }

    app.listen(PORT, () => {
      console.log(`🎃 HauntHub server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
