// ============================================================================
// CHALLENGE TYPE DEFINITIONS
// ============================================================================

export type ChallengeType = 
  | 'phishing-detection'
  | 'anomaly-detection'
  | 'password-cracking'
  | 'network-analysis'
  | 'social-engineering'
  | 'cryptography'
  | 'web-exploitation'
  | 'wireless-security'
  | 'red-team';

// Base Challenge Interface
export interface BaseChallenge {
  id: string;
  type: ChallengeType;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  points: number;
  timeLimit?: number; // seconds
  hints?: string[];
}

// ============================================================================
// PHISHING DETECTION
// ============================================================================

export interface PhishingEmail {
  id: string;
  from: string;
  subject: string;
  body: string;
  headers: Record<string, string>;
  attachments?: string[];
  isPhishing: boolean;
  indicators?: string[]; // Red flags for learning
}

export interface PhishingChallenge extends BaseChallenge {
  type: 'phishing-detection';
  email: PhishingEmail;
}

// ============================================================================
// ANOMALY DETECTION
// ============================================================================

export interface NetworkTrafficData {
  timestamp: number;
  sourceIP: string;
  destIP: string;
  protocol: string;
  port: number;
  bytes: number;
  flags: string[];
  isAnomaly: boolean;
}

export interface AnomalyChallenge extends BaseChallenge {
  type: 'anomaly-detection';
  trafficData: NetworkTrafficData[];
  anomalyCount: number;
}

// ============================================================================
// PASSWORD CRACKING
// ============================================================================

export interface PasswordChallenge extends BaseChallenge {
  type: 'password-cracking';
  hashedPassword: string;
  hashType: 'md5' | 'sha1' | 'sha256' | 'bcrypt';
  hints: string[];
  characterSet?: string;
  maxLength?: number;
}

// ============================================================================
// NETWORK ANALYSIS
// ============================================================================

export interface PacketCapture {
  id: string;
  timestamp: number;
  protocol: string;
  source: string;
  destination: string;
  length: number;
  info: string;
  payload?: string;
}

export interface NetworkChallenge extends BaseChallenge {
  type: 'network-analysis';
  packets: PacketCapture[];
  question: string;
  answerType: 'multiple-choice' | 'text' | 'ip-address';
  correctAnswer: string | string[];
  options?: string[];
}

// ============================================================================
// SOCIAL ENGINEERING
// ============================================================================

export interface SocialEngScenario {
  id: string;
  scenario: string;
  attacker: string;
  target: string;
  technique: string;
  conversationHistory: Array<{
    speaker: 'attacker' | 'target';
    message: string;
    timestamp: number;
  }>;
  choices: Array<{
    id: string;
    text: string;
    isSecure: boolean;
    consequence: string;
  }>;
}

export interface SocialEngChallenge extends BaseChallenge {
  type: 'social-engineering';
  scenario: SocialEngScenario;
}

// ============================================================================
// CRYPTOGRAPHY
// ============================================================================

export interface CryptoChallenge extends BaseChallenge {
  type: 'cryptography';
  ciphertext: string;
  cipherType: 'caesar' | 'vigenere' | 'aes' | 'rsa' | 'substitution';
  hint?: string;
  key?: string; // For some challenges
  plaintext?: string; // The answer
}

// ============================================================================
// WEB EXPLOITATION
// ============================================================================

export interface WebVulnerability {
  type: 'xss' | 'sql-injection' | 'csrf' | 'lfi' | 'rfi' | 'command-injection';
  endpoint: string;
  vulnerableParameter: string;
  description: string;
}

export interface WebExploitChallenge extends BaseChallenge {
  type: 'web-exploitation';
  vulnerability: WebVulnerability;
  targetUrl: string;
  objective: string;
  flag?: string; // CTF-style flag
}

// ============================================================================
// WIRELESS SECURITY
// ============================================================================

export interface WirelessNetwork {
  ssid: string;
  bssid: string;
  channel: number;
  encryption: 'open' | 'wep' | 'wpa' | 'wpa2' | 'wpa3';
  signalStrength: number;
  clients: number;
  isVulnerable: boolean;
  vulnerabilityType?: string;
}

export interface WirelessChallenge extends BaseChallenge {
  type: 'wireless-security';
  networks: WirelessNetwork[];
  objective: string;
  tools: string[];
}

// ============================================================================
// RED TEAM
// ============================================================================

export interface RedTeamScenario {
  id: string;
  targetOrganization: string;
  objective: string;
  constraints: string[];
  environment: {
    network: string;
    systems: Array<{
      hostname: string;
      ip: string;
      os: string;
      services: Array<{ port: number; service: string; version: string }>;
    }>;
  };
  phases: Array<{
    name: string;
    description: string;
    completed: boolean;
  }>;
}

export interface RedTeamChallenge extends BaseChallenge {
  type: 'red-team';
  scenario: RedTeamScenario;
  requiredFlags: string[];
}

// ============================================================================
// UNION TYPE
// ============================================================================

export type Challenge = 
  | PhishingChallenge
  | AnomalyChallenge
  | PasswordChallenge
  | NetworkChallenge
  | SocialEngChallenge
  | CryptoChallenge
  | WebExploitChallenge
  | WirelessChallenge
  | RedTeamChallenge;

// ============================================================================
// CHALLENGE SUBMISSION
// ============================================================================

export interface ChallengeSubmission {
  challengeId: string;
  answer: string | string[] | Record<string, any>;
  timeSpent: number;
  hintsUsed: number;
}

export interface ChallengeResult {
  correct: boolean;
  score: number;
  feedback: string;
  explanation?: string;
  soulPointsEarned: number;
  xpEarned: number;
}
