// AI/ML Engine for Adaptive Learning
import type { AdaptiveDifficulty, PersonalizedHint, LearningPath, AIInsight, PredictiveAnalytics } from '../types/aiml';

class AIEngine {
  private performanceHistory: Map<string, number[]> = new Map();
  private learningRates: Map<string, number> = new Map();

  // Adaptive Difficulty Algorithm
  calculateAdaptiveDifficulty(userId: string, roomId: string, recentScores: number[]): AdaptiveDifficulty {
    const key = `${userId}-${roomId}`;
    
    // Store performance history
    if (!this.performanceHistory.has(key)) {
      this.performanceHistory.set(key, []);
    }
    const history = this.performanceHistory.get(key)!;
    history.push(...recentScores);
    
    // Keep only last 20 attempts
    if (history.length > 20) {
      history.splice(0, history.length - 20);
    }

    // Calculate performance metrics
    const avgScore = history.reduce((a, b) => a + b, 0) / history.length;
    const recentAvg = history.slice(-5).reduce((a, b) => a + b, 0) / Math.min(5, history.length);
    const trend = recentAvg - avgScore;
    
    // Calculate learning rate (how fast user is improving)
    const learningRate = this.calculateLearningRate(history);
    this.learningRates.set(key, learningRate);

    // Determine mastery level
    const masteryLevel = Math.min(100, (avgScore + learningRate * 10));

    // Recommend difficulty
    let recommendedDifficulty: 'easy' | 'medium' | 'hard' | 'expert';
    if (masteryLevel < 40) recommendedDifficulty = 'easy';
    else if (masteryLevel < 65) recommendedDifficulty = 'medium';
    else if (masteryLevel < 85) recommendedDifficulty = 'hard';
    else recommendedDifficulty = 'expert';

    // Identify weak and strong areas
    const weakAreas = this.identifyWeakAreas(history, roomId);
    const strongAreas = this.identifyStrongAreas(history, roomId);

    return {
      userId,
      roomId,
      currentLevel: Math.floor(masteryLevel / 10),
      performanceScore: Math.round(avgScore),
      recommendedDifficulty,
      learningRate: Math.round(learningRate * 100) / 100,
      masteryLevel: Math.round(masteryLevel),
      weakAreas,
      strongAreas,
    };
  }

  private calculateLearningRate(scores: number[]): number {
    if (scores.length < 3) return 0;
    
    // Simple linear regression to find improvement rate
    const n = scores.length;
    const x = Array.from({ length: n }, (_, i) => i);
    const y = scores;
    
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
    const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    return Math.max(0, slope); // Only positive learning rates
  }

  private identifyWeakAreas(scores: number[], roomId: string): string[] {
    const weakAreas: string[] = [];
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    
    if (avgScore < 50) {
      weakAreas.push('Pattern Recognition');
      weakAreas.push('Time Management');
    }
    if (avgScore < 70) {
      weakAreas.push('Advanced Concepts');
    }
    
    return weakAreas;
  }

  private identifyStrongAreas(scores: number[], roomId: string): string[] {
    const strongAreas: string[] = [];
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    
    if (avgScore > 80) {
      strongAreas.push('Quick Analysis');
      strongAreas.push('Accuracy');
    }
    if (avgScore > 90) {
      strongAreas.push('Expert Level');
    }
    
    return strongAreas;
  }

  // Progressive Hint System
  generatePersonalizedHints(challengeId: string, difficulty: string, userMastery: number): PersonalizedHint[] {
    const hints: PersonalizedHint[] = [];
    
    // Hint costs scale with mastery (better players pay more)
    const baseCost = userMastery > 70 ? 50 : userMastery > 40 ? 30 : 10;

    hints.push({
      id: `${challengeId}-hint-1`,
      challengeId,
      hintLevel: 1,
      content: this.generateHintContent(difficulty, 1),
      cost: baseCost,
      unlocked: false,
    });

    hints.push({
      id: `${challengeId}-hint-2`,
      challengeId,
      hintLevel: 2,
      content: this.generateHintContent(difficulty, 2),
      cost: baseCost * 2,
      unlocked: false,
    });

    hints.push({
      id: `${challengeId}-hint-3`,
      challengeId,
      hintLevel: 3,
      content: this.generateHintContent(difficulty, 3),
      cost: baseCost * 4,
      unlocked: false,
    });

    return hints;
  }

  private generateHintContent(difficulty: string, level: number): string {
    const hints = {
      1: 'Look for common patterns and red flags in the data.',
      2: 'Focus on the specific indicators mentioned in the challenge description.',
      3: 'The answer involves checking for anomalies in the protocol or behavior.',
    };
    return hints[level as keyof typeof hints];
  }

  // Learning Path Generation
  generateLearningPath(userId: string, completedRooms: string[], skillScores: Record<string, number>): LearningPath {
    const allRooms = [
      'phishing', 'password', 'network', 'malware', 'crypto',
      'websec', 'apisec', 'socialeng', 'redteam', 'wireless', 'forensics'
    ];

    const remaining = allRooms.filter(room => !completedRooms.includes(room));
    
    // Identify skill gaps
    const skillGaps = Object.entries(skillScores)
      .filter(([_, score]) => score < 60)
      .map(([skill]) => skill);

    // Recommend next rooms based on prerequisites and skill gaps
    const recommendedNext = this.recommendNextRooms(remaining, skillGaps, skillScores);

    // Estimate time to mastery
    const avgScore = Object.values(skillScores).reduce((a, b) => a + b, 0) / Object.values(skillScores).length;
    const estimatedTime = Math.round((100 - avgScore) * 5); // 5 minutes per mastery point

    return {
      userId,
      currentNode: completedRooms[completedRooms.length - 1] || 'start',
      completedNodes: completedRooms,
      recommendedNext,
      skillGaps,
      estimatedTimeToMastery: estimatedTime,
    };
  }

  private recommendNextRooms(remaining: string[], skillGaps: string[], skillScores: Record<string, number>): string[] {
    // Prioritize rooms that address skill gaps
    const prioritized = remaining.sort((a, b) => {
      const aGapCount = skillGaps.filter(gap => a.includes(gap)).length;
      const bGapCount = skillGaps.filter(gap => b.includes(gap)).length;
      return bGapCount - aGapCount;
    });

    return prioritized.slice(0, 3);
  }

  // AI Insights Generation
  generateInsights(userId: string, recentActivity: any[]): AIInsight[] {
    const insights: AIInsight[] = [];
    const now = new Date();

    // Analyze recent performance
    if (recentActivity.length > 0) {
      const avgScore = recentActivity.reduce((sum, act) => sum + (act.score || 0), 0) / recentActivity.length;
      
      if (avgScore > 85) {
        insights.push({
          type: 'strength',
          category: 'performance',
          message: 'Excellent work! You\'re mastering these challenges.',
          actionable: true,
          recommendation: 'Try increasing difficulty for more points.',
          timestamp: now,
        });
      } else if (avgScore < 50) {
        insights.push({
          type: 'weakness',
          category: 'performance',
          message: 'These challenges seem tough. Consider reviewing the basics.',
          actionable: true,
          recommendation: 'Try the tutorial mode or easier difficulty.',
          timestamp: now,
        });
      }
    }

    // Check for improvement trends
    if (recentActivity.length >= 5) {
      const recent = recentActivity.slice(-5);
      const older = recentActivity.slice(-10, -5);
      
      if (older.length > 0) {
        const recentAvg = recent.reduce((sum, act) => sum + (act.score || 0), 0) / recent.length;
        const olderAvg = older.reduce((sum, act) => sum + (act.score || 0), 0) / older.length;
        
        if (recentAvg > olderAvg + 10) {
          insights.push({
            type: 'improvement',
            category: 'trend',
            message: 'You\'re improving rapidly! Keep up the momentum.',
            actionable: false,
            timestamp: now,
          });
        }
      }
    }

    return insights;
  }

  // Predictive Analytics
  analyzePredictiveMetrics(userId: string, sessionData: any[]): PredictiveAnalytics {
    const now = new Date();
    const recentSessions = sessionData.filter(s => 
      (now.getTime() - new Date(s.timestamp).getTime()) < 7 * 24 * 60 * 60 * 1000
    );

    // Calculate success rate
    const successRate = recentSessions.filter(s => s.success).length / Math.max(1, recentSessions.length) * 100;

    // Detect burnout risk
    const sessionsToday = recentSessions.filter(s => 
      new Date(s.timestamp).toDateString() === now.toDateString()
    ).length;
    
    let burnoutRisk: 'low' | 'medium' | 'high' = 'low';
    if (sessionsToday > 20) burnoutRisk = 'high';
    else if (sessionsToday > 10) burnoutRisk = 'medium';

    // Suggest break time
    const suggestedBreakTime = burnoutRisk === 'high' ? 30 : burnoutRisk === 'medium' ? 15 : undefined;

    // Calculate engagement score
    const engagementScore = Math.min(100, (recentSessions.length * 5) + (successRate * 0.5));

    // Optimal challenge time (based on performance patterns)
    const hourlyPerformance = this.analyzeHourlyPerformance(sessionData);
    const optimalHour = hourlyPerformance.indexOf(Math.max(...hourlyPerformance));
    const optimalChallengeTime = `${optimalHour}:00 - ${optimalHour + 1}:00`;

    return {
      userId,
      predictedSuccessRate: Math.round(successRate),
      suggestedBreakTime,
      optimalChallengeTime,
      burnoutRisk,
      engagementScore: Math.round(engagementScore),
    };
  }

  private analyzeHourlyPerformance(sessionData: any[]): number[] {
    const hourlyScores = new Array(24).fill(0);
    const hourlyCounts = new Array(24).fill(0);

    sessionData.forEach(session => {
      const hour = new Date(session.timestamp).getHours();
      hourlyScores[hour] += session.score || 0;
      hourlyCounts[hour]++;
    });

    return hourlyScores.map((score, i) => 
      hourlyCounts[i] > 0 ? score / hourlyCounts[i] : 0
    );
  }
}

export const aiEngine = new AIEngine();
