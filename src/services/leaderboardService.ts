// Enhanced Leaderboard Service
// Provides real-time leaderboard updates and caching

import { leaderboardAPI } from './api';
import type { LeaderboardEntry } from '../types';

class LeaderboardService {
  private cache: LeaderboardEntry[] = [];
  private lastFetch: number = 0;
  private cacheDuration: number = 30000; // 30 seconds
  private listeners: Set<(entries: LeaderboardEntry[]) => void> = new Set();

  async getTopPlayers(limit: number = 10, forceRefresh: boolean = false): Promise<LeaderboardEntry[]> {
    const now = Date.now();
    
    // Return cached data if still valid
    if (!forceRefresh && this.cache.length > 0 && now - this.lastFetch < this.cacheDuration) {
      return this.cache.slice(0, limit);
    }

    try {
      const entries = await leaderboardAPI.getTop(limit);
      this.cache = entries;
      this.lastFetch = now;
      this.notifyListeners(entries);
      return entries;
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
      return this.cache.slice(0, limit);
    }
  }

  async getUserRank(userId: string): Promise<number | null> {
    try {
      const allEntries = await this.getTopPlayers(100);
      const userEntry = allEntries.find(entry => entry.userId === userId);
      return userEntry?.rank || null;
    } catch (error) {
      console.error('Failed to get user rank:', error);
      return null;
    }
  }

  async updateUserScore(userId: string, newScore: number): Promise<void> {
    // Update cache optimistically
    const userIndex = this.cache.findIndex(entry => entry.userId === userId);
    if (userIndex !== -1) {
      this.cache[userIndex].score = newScore;
      this.sortAndRankCache();
      this.notifyListeners(this.cache);
    }

    // Force refresh from server
    setTimeout(() => {
      this.getTopPlayers(10, true);
    }, 1000);
  }

  private sortAndRankCache() {
    this.cache.sort((a, b) => b.score - a.score);
    this.cache.forEach((entry, index) => {
      entry.rank = index + 1;
    });
  }

  subscribe(callback: (entries: LeaderboardEntry[]) => void): () => void {
    this.listeners.add(callback);
    
    // Return unsubscribe function
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notifyListeners(entries: LeaderboardEntry[]) {
    this.listeners.forEach(callback => callback(entries));
  }

  clearCache() {
    this.cache = [];
    this.lastFetch = 0;
  }

  // Auto-refresh leaderboard
  startAutoRefresh(intervalMs: number = 60000) {
    return setInterval(() => {
      this.getTopPlayers(10, true);
    }, intervalMs);
  }

  stopAutoRefresh(intervalId: number) {
    clearInterval(intervalId);
  }
}

export const leaderboardService = new LeaderboardService();
