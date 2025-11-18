import { v4 as uuidv4 } from 'uuid';

// Top 100 most common passwords
const COMMON_PASSWORDS = [
  'password', '123456', '12345678', 'qwerty', 'abc123',
  'monkey', '1234567', 'letmein', 'trustno1', 'dragon',
  'baseball', 'iloveyou', 'master', 'sunshine', 'ashley',
  'bailey', 'passw0rd', 'shadow', '123123', '654321',
  'superman', 'qazwsx', 'michael', 'football', 'password1',
  'welcome', 'jesus', 'ninja', 'mustang', 'password123',
  'admin', 'login', 'starwars', 'solo', 'whatever',
];

const COMMON_PATTERNS = [
  /^[0-9]+$/, // Only numbers
  /^[a-z]+$/, // Only lowercase
  /^[A-Z]+$/, // Only uppercase
  /^(.)\1+$/, // Repeated character (aaa, 111)
  /^(012|123|234|345|456|567|678|789|890)+/, // Sequential numbers
  /^(abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz)+/i, // Sequential letters
  /^(qwerty|asdfgh|zxcvbn)/i, // Keyboard patterns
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

  // Length scoring
  if (password.length < 8) {
    analysis.issues.push('Password is too short (minimum 8 characters)');
    analysis.score = 0;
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
    analysis.issues.push('This is a commonly used password - NEVER use it!');
    analysis.suggestions.push('Avoid common passwords like "password123"');
  }

  // Pattern check
  for (const pattern of COMMON_PATTERNS) {
    if (pattern.test(password)) {
      analysis.score = Math.max(0, analysis.score - 20);
      analysis.issues.push('Contains predictable pattern');
      analysis.suggestions.push('Avoid sequential or repeated characters');
      break;
    }
  }

  // Dictionary word check
  const commonWords = ['password', 'admin', 'user', 'login', 'welcome', 'test'];
  for (const word of commonWords) {
    if (password.toLowerCase().includes(word)) {
      analysis.score = Math.max(0, analysis.score - 15);
      analysis.issues.push('Contains common dictionary word');
      analysis.suggestions.push('Avoid using common words');
      break;
    }
  }

  // Calculate strength and crack time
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

  // Add general suggestions
  if (analysis.score < 70) {
    analysis.suggestions.push('Use a mix of uppercase, lowercase, numbers, and symbols');
    analysis.suggestions.push('Make it at least 12 characters long');
    analysis.suggestions.push('Avoid personal information');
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
      reason: 'Good mix of characters, length, and complexity',
    },
    {
      id: uuidv4(),
      password: '12345678',
      isWeak: true,
      reason: 'Sequential numbers only - extremely weak',
    },
    {
      id: uuidv4(),
      password: 'qwerty',
      isWeak: true,
      reason: 'Keyboard pattern - very common and weak',
    },
    {
      id: uuidv4(),
      password: 'MyD0g&sN4me!',
      isWeak: false,
      reason: 'Long with good character variety and symbols',
    },
    {
      id: uuidv4(),
      password: 'admin',
      isWeak: true,
      reason: 'Too short and extremely common',
    },
    {
      id: uuidv4(),
      password: 'P@ssw0rd!2024',
      isWeak: false,
      reason: 'Good length, variety, and complexity',
    },
    {
      id: uuidv4(),
      password: 'iloveyou',
      isWeak: true,
      reason: 'Common phrase, no variety, too predictable',
    },
  ];
  
  return challenges[Math.floor(Math.random() * challenges.length)];
}
