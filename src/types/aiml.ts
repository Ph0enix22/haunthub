// AI/ML Enhanced Types

export interface AdaptiveDifficulty {
  userId: string;
  roomId: string;
  currentLevel: number;
  performanceScore: number; // 0-100
  recommendedDifficulty: 'easy' | 'medium' | 'hard' | 'expert';
  learningRate: number;
  masteryLevel: number; // 0-100
  weakAreas: string[];
  strongAreas: string[];
}

export interface PersonalizedHint {
  id: string;
  challengeId: string;
  hintLevel: 1 | 2 | 3; // Progressive hints
  content: string;
  cost: number; // Points cost
  unlocked: boolean;
}

export interface LearningPath {
  userId: string;
  currentNode: string;
  completedNodes: string[];
  recommendedNext: string[];
  skillGaps: string[];
  estimatedTimeToMastery: number; // minutes
}

export interface AIInsight {
  type: 'strength' | 'weakness' | 'improvement' | 'achievement';
  category: string;
  message: string;
  actionable: boolean;
  recommendation?: string;
  timestamp: Date;
}

export interface PredictiveAnalytics {
  userId: string;
  predictedSuccessRate: number;
  suggestedBreakTime?: number;
  optimalChallengeTime: string; // Time of day
  burnoutRisk: 'low' | 'medium' | 'high';
  engagementScore: number;
}
