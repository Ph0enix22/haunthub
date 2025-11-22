import axios from 'axios';
import type { User, PhishingEmail, NetworkAnomaly, LeaderboardEntry, PasswordAnalysis, PasswordChallenge, MalwareSample, CryptoChallenge, ConceptQuestion, SocialEngScenario, RedTeamScenario, BlueTeamScenario } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  register: async (name: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },
  
  logout: async () => {
    localStorage.removeItem('authToken');
  },
  
  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

export const phishingAPI = {
  getChallenge: async (difficulty: string): Promise<PhishingEmail> => {
    const response = await api.get(`/phishing/challenge?difficulty=${difficulty}`);
    return response.data;
  },
  
  submitAnswer: async (emailId: string, isPhishing: boolean) => {
    const response = await api.post('/phishing/submit', { emailId, isPhishing });
    return response.data;
  },
};

export const networkAPI = {
  getAnomaly: async (): Promise<NetworkAnomaly> => {
    const response = await api.get('/network/anomaly');
    return response.data;
  },
  
  analyzeTraffic: async (anomalyId: string, isAnomaly: boolean) => {
    const response = await api.post('/network/analyze', { anomalyId, isAnomaly });
    return response.data;
  },
};

export const leaderboardAPI = {
  getTop: async (limit: number = 10): Promise<LeaderboardEntry[]> => {
    const response = await api.get(`/leaderboard?limit=${limit}`);
    return response.data;
  },
};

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

export const malwareAPI = {
  getChallenge: async (): Promise<MalwareSample> => {
    const response = await api.get('/malware/challenge');
    return response.data;
  },
  
  submitAnalysis: async (challengeId: string, isMalware: boolean) => {
    const response = await api.post('/malware/analyze', { challengeId, isMalware });
    return response.data;
  },
};

export const cryptoAPI = {
  getDecryptChallenge: async (difficulty: string = 'medium'): Promise<CryptoChallenge> => {
    const response = await api.get(`/crypto/challenge/decrypt?difficulty=${difficulty}`);
    return response.data;
  },
  
  submitDecryption: async (challengeId: string, answer: string) => {
    const response = await api.post('/crypto/challenge/decrypt/submit', { challengeId, answer });
    return response.data;
  },
  
  getConceptQuestion: async (difficulty: string = 'medium'): Promise<ConceptQuestion> => {
    const response = await api.get(`/crypto/challenge/concept?difficulty=${difficulty}`);
    return response.data;
  },
  
  submitConcept: async (questionId: string, answer: string) => {
    const response = await api.post('/crypto/challenge/concept/submit', { questionId, answer });
    return response.data;
  },
  
  getExamples: async () => {
    const response = await api.get('/crypto/examples');
    return response.data;
  },
};

export const socialEngAPI = {
  getScenario: async (): Promise<SocialEngScenario> => {
    const response = await api.get('/socialeng/scenario');
    return response.data;
  },
  
  submitResponse: async (scenarioId: string, selectedOption: number, timeElapsed: number) => {
    const response = await api.post('/socialeng/submit', { scenarioId, selectedOption, timeElapsed });
    return response.data;
  },
  
  getStats: async () => {
    const response = await api.get('/socialeng/stats');
    return response.data;
  },
};

export const redTeamAPI = {
  getRedScenario: async (difficulty: string = 'medium'): Promise<{ scenario: RedTeamScenario }> => {
    const response = await api.get(`/redteam/scenario/red?difficulty=${difficulty}`);
    return response.data;
  },
  
  submitRedAction: async (scenarioId: string, action: string, step: number) => {
    const response = await api.post('/redteam/scenario/red/submit', { scenarioId, action, step });
    return response.data;
  },
  
  getBlueScenario: async (difficulty: string = 'medium'): Promise<{ scenario: BlueTeamScenario }> => {
    const response = await api.get(`/redteam/scenario/blue?difficulty=${difficulty}`);
    return response.data;
  },
  
  submitBlueActions: async (scenarioId: string, actions: string[]) => {
    const response = await api.post('/redteam/scenario/blue/submit', { scenarioId, actions });
    return response.data;
  },
  
  getStats: async () => {
    const response = await api.get('/redteam/stats');
    return response.data;
  },
};

export const terminalAPI = {
  executeCommand: async (command: string, currentPath: string) => {
    const response = await api.post('/terminal/execute', { command, currentPath });
    return response.data;
  },
  
  getFileSystem: async () => {
    const response = await api.get('/terminal/filesystem');
    return response.data;
  },
};

export const webSecAPI = {
  getQuests: async () => {
    const response = await api.get('/websec/quests');
    return response.data;
  },
  
  getChallenge: async (questId: string) => {
    const response = await api.get(`/websec/challenge/${questId}`);
    return response.data;
  },
  
  submitAnswer: async (challengeId: string, selectedAnswer: number) => {
    const response = await api.post('/websec/submit', { challengeId, selectedAnswer });
    return response.data;
  },
  
  getStats: async () => {
    const response = await api.get('/websec/stats');
    return response.data;
  },
};

export const apiSecAPI = {
  getLevels: async () => {
    const response = await api.get('/apisec/levels');
    return response.data;
  },
  
  getChallenge: async (levelId: string) => {
    const response = await api.get(`/apisec/challenge/${levelId}`);
    return response.data;
  },
  
  submitAnswer: async (challengeId: string, selectedAnswer: number) => {
    const response = await api.post('/apisec/submit', { challengeId, selectedAnswer });
    return response.data;
  },
  
  getStats: async () => {
    const response = await api.get('/apisec/stats');
    return response.data;
  },
};

export default api;
