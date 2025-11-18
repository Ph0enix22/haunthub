# 🔒 Building the Password Vault Room

## 📋 OVERVIEW

The Password Vault is the third game room where users learn about password security by:
- Analyzing password strength
- Identifying common passwords
- Learning about password best practices
- Testing against breach databases
- Earning points for security knowledge

---

## 🎯 FEATURES TO IMPLEMENT

### Core Features
1. **Password Strength Analyzer**
   - Length check
   - Character variety (uppercase, lowercase, numbers, symbols)
   - Common pattern detection
   - Dictionary word detection
   - Score calculation (0-100)

2. **Common Password Checker**
   - Check against top 10,000 common passwords
   - Warn about easily guessable passwords
   - Show how quickly it could be cracked

3. **Password Generator**
   - Generate strong passwords
   - Customizable length and character types
   - Copy to clipboard functionality

4. **Security Tips**
   - Best practices display
   - Real-world examples
   - Common mistakes to avoid

5. **Scoring System**
   - Points for identifying weak passwords
   - Points for creating strong passwords
   - Bonus for perfect scores

---

## 🏗️ IMPLEMENTATION STEPS

### Step 1: Create Backend Service (30 min)

**File:** `server/services/passwordAnalyzer.js`

```javascript
import { v4 as uuidv4 } from 'uuid';

// Top 100 most common passwords (subset)
const COMMON_PASSWORDS = [
  'password', '123456', '12345678', 'qwerty', 'abc123',
  'monkey', '1234567', 'letmein', 'trustno1', 'dragon',
  'baseball', 'iloveyou', 'master', 'sunshine', 'ashley',
  'bailey', 'passw0rd', 'shadow', '123123', '654321',
  'superman', 'qazwsx', 'michael', 'football', 'password1',
  // Add more...
];

const COMMON_PATTERNS = [
  /^[0-9]+$/, // Only numbers
  /^[a-z]+$/, // Only lowercase
  /^[A-Z]+$/, // Only uppercase
  /^(.)\1+$/, // Repeated character
  /^(012|123|234|345|456|567|678|789|890)+/, // Sequential numbers
  /^(abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz)+/i, // Sequential letters
];

export function analyzePassword(password) {
  const analysis = {
    id: uuidv4(),
    password: password,
    length: password.length,
    score: 0,
    strength: 'weak',
    issues: [],
    suggestions: [],
    crackTime: '',
  };

  // Length check
  if (password.length < 8) {
    analysis.issues.push('Password is too short (minimum 8 characters)');
  } else if (password.length >= 8 && password.length < 12) {
    analysis.score += 20;
  } else if (password.length >= 12 && password.length < 16) {
    analysis.score += 30;
  } else {
    analysis.score += 40;
  }

  // Character variety
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSymbols = /[^a-zA-Z0-9]/.test(password);

  let varietyScore = 0;
  if (hasLowercase) varietyScore += 10;
  if (hasUppercase) varietyScore += 10;
  if (hasNumbers) varietyScore += 10;
  if (hasSymbols) varietyScore += 10;

  analysis.score += varietyScore;

  if (!hasLowercase) analysis.issues.push('Add lowercase letters');
  if (!hasUppercase) analysis.issues.push('Add uppercase letters');
  if (!hasNumbers) analysis.issues.push('Add numbers');
  if (!hasSymbols) analysis.issues.push('Add special characters (!@#$%^&*)');

  // Common password check
  if (COMMON_PASSWORDS.includes(password.toLowerCase())) {
    analysis.score = Math.min(analysis.score, 20);
    analysis.issues.push('This is a commonly used password');
    analysis.suggestions.push('Never use common passwords');
  }

  // Pattern check
  for (const pattern of COMMON_PATTERNS) {
    if (pattern.test(password)) {
      analysis.score = Math.max(0, analysis.score - 20);
      analysis.issues.push('Contains predictable pattern');
      break;
    }
  }

  // Dictionary word check (simple)
  const commonWords = ['password', 'admin', 'user', 'login', 'welcome'];
  for (const word of commonWords) {
    if (password.toLowerCase().includes(word)) {
      analysis.score = Math.max(0, analysis.score - 15);
      analysis.issues.push('Contains common dictionary word');
      break;
    }
  }

  // Calculate strength
  if (analysis.score < 30) {
    analysis.strength = 'very weak';
    analysis.crackTime = 'Instantly';
  } else if (analysis.score < 50) {
    analysis.strength = 'weak';
    analysis.crackTime = 'Minutes';
  } else if (analysis.score < 70) {
    analysis.strength = 'medium';
    analysis.crackTime = 'Days';
  } else if (analysis.score < 85) {
    analysis.strength = 'strong';
    analysis.crackTime = 'Months';
  } else {
    analysis.strength = 'very strong';
    analysis.crackTime = 'Years';
  }

  // Add suggestions
  if (analysis.score < 70) {
    analysis.suggestions.push('Use a mix of uppercase, lowercase, numbers, and symbols');
    analysis.suggestions.push('Make it at least 12 characters long');
    analysis.suggestions.push('Avoid common words and patterns');
  }

  return analysis;
}

export function generateStrongPassword(length = 16) {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  const allChars = lowercase + uppercase + numbers + symbols;
  let password = '';
  
  // Ensure at least one of each type
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  
  // Fill the rest randomly
  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

export function getPasswordChallenge() {
  const challenges = [
    {
      id: uuidv4(),
      password: 'password123',
      isWeak: true,
      reason: 'Common password with simple number addition',
    },
    {
      id: uuidv4(),
      password: 'Tr0ub4dor&3',
      isWeak: false,
      reason: 'Good mix of characters and length',
    },
    {
      id: uuidv4(),
      password: '12345678',
      isWeak: true,
      reason: 'Sequential numbers only',
    },
    {
      id: uuidv4(),
      password: 'qwerty',
      isWeak: true,
      reason: 'Keyboard pattern',
    },
    {
      id: uuidv4(),
      password: 'MyD0g&sN4me!',
      isWeak: false,
      reason: 'Long with good character variety',
    },
  ];
  
  return challenges[Math.floor(Math.random() * challenges.length)];
}
```

### Step 2: Create Backend Route (15 min)

**File:** `server/routes/password.js`

```javascript
import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { 
  analyzePassword, 
  generateStrongPassword,
  getPasswordChallenge 
} from '../services/passwordAnalyzer.js';

const router = express.Router();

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
    res.json(challenge);
  } catch (error) {
    console.error('Challenge generation error:', error);
    res.status(500).json({ error: 'Failed to generate challenge' });
  }
});

router.post('/submit', authenticateToken, (req, res) => {
  try {
    const { challengeId, isWeak } = req.body;
    
    // In production, retrieve actual challenge from database
    // For now, simulate validation
    const correct = Math.random() > 0.3; // 70% success rate for demo
    
    res.json({
      correct: correct === isWeak,
      message: correct === isWeak
        ? 'Correct! You identified the password strength accurately.'
        : 'Not quite. Review the password characteristics.',
      points: correct === isWeak ? 12 : 0,
    });
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ error: 'Submission failed' });
  }
});

export default router;
```

### Step 3: Add Route to Server (5 min)

**File:** `server/index.js`

Add import:
```javascript
import passwordRoutes from './routes/password.js';
```

Add route:
```javascript
app.use('/api/password', passwordRoutes);
```

### Step 4: Create Frontend Types (5 min)

**File:** `src/types/index.ts`

Add to existing types:
```typescript
export interface PasswordAnalysis {
  id: string;
  password: string;
  length: number;
  score: number;
  strength: 'very weak' | 'weak' | 'medium' | 'strong' | 'very strong';
  issues: string[];
  suggestions: string[];
  crackTime: string;
}

export interface PasswordChallenge {
  id: string;
  password: string;
  isWeak: boolean;
  reason: string;
}
```

### Step 5: Add API Methods (10 min)

**File:** `src/services/api.ts`

Add:
```typescript
export const passwordAPI = {
  analyze: async (password: string): Promise<PasswordAnalysis> => {
    const response = await api.post('/password/analyze', { password });
    return response.data;
  },
  
  generate: async (length: number = 16) => {
    const response = await api.get(`/password/generate?length=${length}`);
    return response.data;
  },
  
  getChallenge: async (): Promise<PasswordChallenge> => {
    const response = await api.get('/password/challenge');
    return response.data;
  },
  
  submitAnswer: async (challengeId: string, isWeak: boolean) => {
    const response = await api.post('/password/submit', { challengeId, isWeak });
    return response.data;
  },
};
```

### Step 6: Create Password Room Component (60 min)

**File:** `src/pages/PasswordRoom.tsx`

```typescript
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Shield, AlertTriangle, CheckCircle, Copy, RefreshCw, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { passwordAPI } from '../services/api';
import type { PasswordAnalysis, PasswordChallenge } from '../types';

export default function PasswordRoom() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'analyze' | 'challenge'>('analyze');
  const [password, setPassword] = useState('');
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);
  const [challenge, setChallenge] = useState<PasswordChallenge | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [generatedPassword, setGeneratedPassword] = useState('');

  useEffect(() => {
    if (mode === 'challenge') {
      loadChallenge();
    }
  }, [mode]);

  const loadChallenge = async () => {
    setLoading(true);
    setResult(null);
    setSelectedAnswer(null);
    try {
      const data = await passwordAPI.getChallenge();
      setChallenge(data);
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!password) return;
    
    setLoading(true);
    try {
      const data = await passwordAPI.analyze(password);
      setAnalysis(data);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const data = await passwordAPI.generate(16);
      setGeneratedPassword(data.password);
      setPassword(data.password);
      setAnalysis(data.analysis);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitChallenge = async () => {
    if (!challenge || selectedAnswer === null) return;

    try {
      const response = await passwordAPI.submitAnswer(challenge.id, selectedAnswer);
      setResult(response);
      if (response.correct) {
        setScore(score + 12);
      }
    } catch (error) {
      console.error('Failed to submit:', error);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPassword);
  };

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'very weak': return 'text-red-500';
      case 'weak': return 'text-orange-500';
      case 'medium': return 'text-yellow-500';
      case 'strong': return 'text-green-500';
      case 'very strong': return 'text-emerald-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigate('/mansion')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Mansion
          </button>
          <div className="text-2xl font-bold text-haunted-green">
            Score: {score}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 rounded-lg p-8 box-glow"
        >
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-8 h-8 text-haunted-purple" />
            <h1 className="text-3xl font-bold text-haunted-purple">Password Vault</h1>
          </div>

          {/* Mode Selector */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setMode('analyze')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'analyze'
                  ? 'bg-haunted-purple text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Shield className="inline-block w-5 h-5 mr-2" />
              Analyze Password
            </button>
            <button
              onClick={() => setMode('challenge')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'challenge'
                  ? 'bg-haunted-purple text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <AlertTriangle className="inline-block w-5 h-5 mr-2" />
              Challenge Mode
            </button>
          </div>

          {/* Analyze Mode */}
          {mode === 'analyze' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Enter a password to analyze:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-haunted-purple transition-colors font-mono"
                    placeholder="Enter password..."
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAnalyze}
                    disabled={!password || loading}
                    className="px-6 py-3 bg-haunted-purple text-white rounded-lg font-semibold disabled:opacity-50"
                  >
                    Analyze
                  </motion.button>
                </div>
              </div>

              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleGenerate}
                  disabled={loading}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <RefreshCw className="inline-block w-4 h-4 mr-2" />
                  Generate Strong Password
                </motion.button>
                {generatedPassword && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={copyToClipboard}
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <Copy className="inline-block w-4 h-4 mr-2" />
                    Copy
                  </motion.button>
                )}
              </div>

              {analysis && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gray-800 p-6 rounded-lg space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">Analysis Results</h3>
                    <div className={`text-2xl font-bold ${getStrengthColor(analysis.strength)}`}>
                      {analysis.strength.toUpperCase()}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-gray-400 text-sm">Score</div>
                      <div className="text-2xl font-bold text-white">{analysis.score}/100</div>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">Crack Time</div>
                      <div className="text-2xl font-bold text-white">{analysis.crackTime}</div>
                    </div>
                  </div>

                  {analysis.issues.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-red-400 mb-2">Issues Found:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        {analysis.issues.map((issue, idx) => (
                          <li key={idx}>{issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {analysis.suggestions.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-blue-400 mb-2">Suggestions:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        {analysis.suggestions.map((suggestion, idx) => (
                          <li key={idx}>{suggestion}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          )}

          {/* Challenge Mode */}
          {mode === 'challenge' && challenge && !result && (
            <div className="space-y-6">
              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Is this password weak or strong?</h3>
                <div className="bg-gray-900 p-4 rounded-lg font-mono text-2xl text-center mb-6">
                  {challenge.password}
                </div>

                <div className="flex gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedAnswer(true)}
                    className={`px-8 py-4 rounded-lg font-semibold transition-all ${
                      selectedAnswer === true
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <AlertTriangle className="inline-block mr-2" />
                    Weak Password
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedAnswer(false)}
                    className={`px-8 py-4 rounded-lg font-semibold transition-all ${
                      selectedAnswer === false
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <Shield className="inline-block mr-2" />
                    Strong Password
                  </motion.button>
                </div>

                <div className="text-center mt-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmitChallenge}
                    disabled={selectedAnswer === null}
                    className="px-12 py-3 bg-haunted-purple text-white rounded-lg font-semibold disabled:opacity-50"
                  >
                    Submit Answer
                  </motion.button>
                </div>
              </div>
            </div>
          )}

          {/* Challenge Result */}
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-6 rounded-lg ${
                result.correct ? 'bg-green-900/50' : 'bg-red-900/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                {result.correct ? (
                  <CheckCircle className="w-8 h-8 text-green-400" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-red-400" />
                )}
                <h3 className="text-2xl font-bold">
                  {result.correct ? 'Correct!' : 'Incorrect'}
                </h3>
              </div>
              <p className="text-gray-300 mb-4">{result.message}</p>
              {challenge && (
                <p className="text-gray-400 text-sm">
                  Reason: {challenge.reason}
                </p>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={loadChallenge}
                className="mt-6 px-8 py-3 bg-haunted-purple text-white rounded-lg font-semibold"
              >
                Next Challenge
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
```

### Step 7: Add Route to App (5 min)

**File:** `src/App.tsx`

Add import:
```typescript
import PasswordRoom from './pages/PasswordRoom';
```

Add route:
```typescript
<Route 
  path="/room/password" 
  element={
    <ProtectedRoute>
      <PasswordRoom />
    </ProtectedRoute>
  } 
/>
```

### Step 8: Update Room Selector (5 min)

**File:** `src/components/RoomSelector.tsx`

Change Password Vault path from `'#'` to `'/room/password'`

---

## ✅ TESTING CHECKLIST

- [ ] Backend service analyzes passwords correctly
- [ ] Password generator creates strong passwords
- [ ] Challenge mode loads properly
- [ ] Can submit answers
- [ ] Points are awarded
- [ ] Analysis shows correct strength
- [ ] Issues and suggestions display
- [ ] Copy to clipboard works
- [ ] Navigation works

---

## 🎯 ESTIMATED TIME

- Backend: 50 minutes
- Frontend: 60 minutes
- Testing: 20 minutes
- **Total: ~2 hours**

---

## 🚀 NEXT STEPS AFTER PASSWORD VAULT

1. Build Malware Laboratory room
2. Add PostgreSQL database
3. Implement achievement system
4. Add AI integration
5. Build user profile page

---

**Ready to build!** 🔒👻
