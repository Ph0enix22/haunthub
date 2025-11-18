export interface User {
  id: string;
  name: string;
  email: string;
  score: number;
  level: number;
  completedRooms: string[];
  createdAt: Date;
}

export interface PhishingEmail {
  id: string;
  subject: string;
  sender: string;
  body: string;
  isPhishing: boolean;
  indicators: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface NetworkAnomaly {
  id: string;
  timestamp: Date;
  sourceIP: string;
  destinationIP: string;
  protocol: string;
  isAnomaly: boolean;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface Challenge {
  id: string;
  roomId: string;
  type: 'phishing' | 'network' | 'password' | 'malware';
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  completed: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  score: number;
  level: number;
}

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
}

export interface MalwareSample {
  id: string;
  fileName: string;
  fileHash: string;
  fileSize: string;
  behaviors: string[];
  severity: string;
}

export interface CryptoChallenge {
  id: string;
  type: string;
  difficulty: string;
  ciphertext: string;
  hint: string;
}

export interface ConceptQuestion {
  id: string;
  question: string;
  options: string[];
  difficulty: string;
}

export interface SocialEngScenario {
  id: string;
  title: string;
  description: string;
  context: string;
  options: string[];
  correctOption: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
}

export interface RedTeamScenario {
  id: string;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  totalSteps: number;
  currentStep: {
    action: string;
    target: string;
    tool: string;
    hint: string;
  };
  points: number;
}

export interface BlueTeamScenario {
  id: string;
  type: string;
  description: string;
  logs: string[];
  threat: string;
  correctActions: string[];
}
